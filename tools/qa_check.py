#!/usr/bin/env python3
"""
Auditoria automatizada de QA para la Fabrica Modular de Laboratorios de Estudio.

Ejecutar:
  uv run --python 3.13 python tools/qa_check.py
"""

from __future__ import annotations

import re
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
LABS_DIR = SITE / "labs"

IMPORT_RE = re.compile(r"""(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"]([^'"]+)['"]""")
HTML_REF_RE = re.compile(r"""(?:src|href)=['"]([^'"#]+)['"]""")
MANIFESTO_KEYS = ("VOICE:", "IDEA:", "PICTURE:", "COLOUR", "LAYOUT:")
SINGLE_DOLLAR_MATH_RE = re.compile(r"(?<!\$)\$(?!\$)([A-Za-z\\][^\$\n]{0,40})\$(?!\$)")
RAW_SVG_LATEX_RE = re.compile(r"<text[^>]*>[^<]*(\\frac|\\sum|\\int|\$\$(?!\{))[^<]*</text>")


def find_node() -> str | None:
    found = shutil.which("node")
    if found:
        return found
    candidate = Path(r"C:\Program Files\nodejs\node.exe")
    return str(candidate) if candidate.exists() else None


def check_js_syntax(js_file: Path, node_bin: str | None) -> list[str]:
    errors: list[str] = []
    if node_bin:
        res = subprocess.run([node_bin, "--check", str(js_file)], capture_output=True, text=True)
        if res.returncode != 0:
            errors.append(f"Error de sintaxis JS en {js_file.relative_to(ROOT)}: {res.stderr.strip()}")
    return errors


def check_relative_imports(js_file: Path) -> list[str]:
    errors: list[str] = []
    text = js_file.read_text(encoding="utf-8")
    for match in IMPORT_RE.finditer(text):
        target = match.group(1)
        if target.startswith(("http://", "https://")):
            continue
        resolved = (js_file.parent / target).resolve()
        if not resolved.exists():
            errors.append(f"Import roto en {js_file.relative_to(ROOT)}: '{target}'")
    return errors


def check_katex_delimiters(text: str, rel_label: str) -> list[str]:
    errors: list[str] = []
    # En archivos JS los delimitadores vienen escapados como \\( y \\); en HTML como \( y \)
    open_inline = len(re.findall(r"(?:\\\\\(|(?<!\\)\\\()", text))
    close_inline = len(re.findall(r"(?:\\\\\)|(?<!\\)\\\))", text))
    if open_inline != close_inline:
        errors.append(
            f"Delimitadores KaTeX inline desbalanceados en {rel_label}: {open_inline} aperturas vs {close_inline} cierres"
        )
    display_count = len(re.findall(r"(?<!\\)\$\$(?!\{)", text))
    if display_count % 2 != 0:
        errors.append(f"Delimitadores KaTeX display $$ impares ({display_count}) en {rel_label}")
    return errors


def check_html_refs(html_file: Path, require_katex: bool = False) -> list[str]:
    errors: list[str] = []
    text = html_file.read_text(encoding="utf-8")
    if "</html>" not in text.lower():
        errors.append(f"Falta cierre </html> en {html_file.relative_to(ROOT)}")

    if require_katex:
        for asset in ("katex@0.16.11/dist/katex.min.css", "katex@0.16.11/dist/katex.min.js", "auto-render.min.js"):
            if asset not in text:
                errors.append(f"Falta carga unificada de KaTeX ({asset}) en {html_file.relative_to(ROOT)}")

    errors.extend(check_katex_delimiters(text, str(html_file.relative_to(ROOT))))

    for match in HTML_REF_RE.finditer(text):
        ref = match.group(1).strip()
        if not ref or ref.startswith(("http://", "https://", "mailto:", "data:", "javascript:")):
            continue
        ref_clean = ref.split("?")[0]
        if ref_clean.startswith("/"):
            resolved = (SITE / ref_clean.lstrip("/")).resolve()
        else:
            resolved = (html_file.parent / ref_clean).resolve()
        if resolved.is_dir():
            resolved = resolved / "index.html"
        if not resolved.exists():
            errors.append(f"Referencia rota en {html_file.relative_to(ROOT)}: '{ref}'")
    return errors


def check_lab(lab_dir: Path, node_bin: str | None) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []

    for req in ("index.html", "theme.css", "main.js"):
        if not (lab_dir / req).exists():
            errors.append(f"[{lab_dir.name}] Falta archivo obligatorio: {req}")

    theme_path = lab_dir / "theme.css"
    if theme_path.exists():
        css = theme_path.read_text(encoding="utf-8")
        missing = [k for k in MANIFESTO_KEYS if k not in css.upper()]
        if missing:
            errors.append(
                f"[{lab_dir.name}] theme.css debe incluir el manifiesto de direccion de arte ({', '.join(missing)})"
            )

    html_path = lab_dir / "index.html"
    if html_path.exists():
        errors.extend(check_html_refs(html_path, require_katex=True))

    for js_file in sorted(lab_dir.rglob("*.js")):
        errors.extend(check_js_syntax(js_file, node_bin))
        errors.extend(check_relative_imports(js_file))
        txt = js_file.read_text(encoding="utf-8")
        if RAW_SVG_LATEX_RE.search(txt):
            errors.append(f"[{lab_dir.name}] LaTeX crudo detectado dentro de <text> SVG en {js_file.name}")
        if "content" in js_file.parts or "models" in js_file.parts:
            errors.extend(check_katex_delimiters(txt, str(js_file.relative_to(ROOT))))
        if "content" in js_file.parts and SINGLE_DOLLAR_MATH_RE.search(txt):
            warnings.append(
                f"[{lab_dir.name}] Posible delimitador $ simple en {js_file.relative_to(ROOT)} (usa \\\\(...\\\\) o $$...$$)"
            )

    return errors, warnings


def main() -> None:
    node_bin = find_node()
    all_errors: list[str] = []
    all_warnings: list[str] = []

    print("=== Auditoria QA · Fabrica Modular de Laboratorios ===")
    print(f"Validador JS: {'Node.js (' + node_bin + ')' if node_bin else 'Basico (sin Node)'}\n")

    # 1. Core engines
    core_dir = SITE / "core"
    core_js = sorted(core_dir.rglob("*.js")) if core_dir.exists() else []
    for f in core_js:
        all_errors.extend(check_js_syntax(f, node_bin))
        all_errors.extend(check_relative_imports(f))
    print(f"[OK] Core inspeccionado: {len(core_js)} modulos JS.")

    # 2. Portal & Demos HTML
    if (SITE / "index.html").exists():
        all_errors.extend(check_html_refs(SITE / "index.html", require_katex=False))
    if (SITE / "demos" / "index.html").exists():
        all_errors.extend(check_html_refs(SITE / "demos" / "index.html", require_katex=True))
    for f in sorted((SITE / "demos").rglob("*.js")) if (SITE / "demos").exists() else []:
        all_errors.extend(check_js_syntax(f, node_bin))
        all_errors.extend(check_relative_imports(f))

    # 3. Labs
    labs = sorted(d for d in LABS_DIR.iterdir() if d.is_dir()) if LABS_DIR.exists() else []
    for lab in labs:
        errs, warns = check_lab(lab, node_bin)
        all_errors.extend(errs)
        all_warnings.extend(warns)
        status = "PASS" if not errs else "FAIL"
        print(f"[{status}] Lab '{lab.name}' — {len(errs)} errores, {len(warns)} avisos")

    if all_warnings:
        print("\nAvisos:")
        for w in all_warnings:
            print(f"  ! {w}")

    if all_errors:
        print("\nErrores encontrados:")
        for e in all_errors:
            print(f"  x {e}")
        sys.exit(1)

    print("\nQA superado: 0 errores encontrados.")


if __name__ == "__main__":
    main()
