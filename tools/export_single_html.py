#!/usr/bin/env python3
"""
Empaquetador portable: convierte cualquier laboratorio modular en un unico archivo HTML autocontenido
(funciona con doble clic local file:// sin servidor o pegado en Gemini Canvas).

Uso:
  uv run --python 3.13 python tools/export_single_html.py economia-equilibrio-impuestos
"""

from __future__ import annotations

import base64
import json
import mimetypes
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SITE = ROOT / "site"
EXPORTS = ROOT / "exports"

LINK_CSS_RE = re.compile(r"""<link\s+[^>]*rel=['"]stylesheet['"][^>]*href=['"]([^'"]+)['"][^>]*>""", re.I)
SCRIPT_MOD_RE = re.compile(r"""<script\s+[^>]*type=['"]module['"][^>]*src=['"]([^'"]+)['"][^>]*>\s*</script>""", re.I)

IMPORT_NAMED_RE = re.compile(r"""^import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"];?\s*$""", re.M)
IMPORT_NS_RE = re.compile(r"""^import\s*\*\s*as\s+(\w+)\s+from\s*['"]([^'"]+)['"];?\s*$""", re.M)
IMPORT_DEF_RE = re.compile(r"""^import\s+(\w+)\s+from\s*['"]([^'"]+)['"];?\s*$""", re.M)
ASSET_REF_RE = re.compile(r"""(['"])(\./assets/[^'"]+\.(?:jpg|jpeg|png|webp|svg|gif))\1""", re.I)


def inline_local_assets(text: str, lab_dir: Path) -> str:
    def repl(m: re.Match) -> str:
        quote, rel = m.group(1), m.group(2)
        asset_path = (lab_dir / rel).resolve()
        if not asset_path.exists():
            return m.group(0)
        mime, _ = mimetypes.guess_type(str(asset_path))
        if not mime:
            mime = "application/octet-stream"
        b64 = base64.b64encode(asset_path.read_bytes()).decode("ascii")
        return f"{quote}data:{mime};base64,{b64}{quote}"

    return ASSET_REF_RE.sub(repl, text)


IMPORT_SIDE_RE = re.compile(r"""^import\s+['"]([^'"]+)['"];?\s*$""", re.M)


def collect_modules(entry: Path) -> list[Path]:
    visited: set[Path] = set()
    order: list[Path] = []

    def dfs(path: Path) -> None:
        rp = path.resolve()
        if rp in visited:
            return
        visited.add(rp)
        code = rp.read_text(encoding="utf-8")
        for pat in (IMPORT_NAMED_RE, IMPORT_NS_RE, IMPORT_DEF_RE):
            for m in pat.finditer(code):
                spec = m.group(2)
                if not spec.startswith(("http://", "https://")):
                    dfs((rp.parent / spec).resolve())
        for m in IMPORT_SIDE_RE.finditer(code):
            spec = m.group(1)
            if not spec.startswith(("http://", "https://")):
                dfs((rp.parent / spec).resolve())
        order.append(rp)

    dfs(entry)
    return order


def transform_module(path: Path) -> str:
    code = path.read_text(encoding="utf-8")
    mod_exports: list[str] = []

    def mod_id(spec: str) -> str:
        return str((path.parent / spec).resolve().relative_to(SITE)).replace("\\", "/")

    def repl_named(m: re.Match) -> str:
        items = [x.strip() for x in m.group(1).split(",") if x.strip()]
        bindings = []
        for item in items:
            if " as " in item:
                orig, alias = [p.strip() for p in item.split(" as ", 1)]
                bindings.append(f"{orig}: {alias}")
            else:
                bindings.append(item)
        return f"const {{ {', '.join(bindings)} }} = __req({json.dumps(mod_id(m.group(2)))});"

    def repl_ns(m: re.Match) -> str:
        return f"const {m.group(1)} = __req({json.dumps(mod_id(m.group(2)))});"

    def repl_def(m: re.Match) -> str:
        return f"const {m.group(1)} = __req({json.dumps(mod_id(m.group(2)))}).default;"

    def repl_side(m: re.Match) -> str:
        return f"__req({json.dumps(mod_id(m.group(1)))});"

    code = IMPORT_NAMED_RE.sub(repl_named, code)
    code = IMPORT_NS_RE.sub(repl_ns, code)
    code = IMPORT_DEF_RE.sub(repl_def, code)
    code = IMPORT_SIDE_RE.sub(repl_side, code)

    # export default ...
    code = re.sub(r"^export\s+default\s+", "exports.default = ", code, flags=re.M)

    # export function / class / const / let / var
    def repl_decl(m: re.Match) -> str:
        kind, name = m.group(1), m.group(2)
        mod_exports.append(name)
        return f"{kind} {name}"

    code = re.sub(r"^export\s+(async\s+function|function|class|const|let|var)\s+(\w+)", repl_decl, code, flags=re.M)

    # export { a, b as c };
    def repl_brace(m: re.Match) -> str:
        lines = []
        for item in [x.strip() for x in m.group(1).split(",") if x.strip()]:
            if " as " in item:
                orig, alias = [p.strip() for p in item.split(" as ", 1)]
                lines.append(f"exports.{alias} = {orig};")
            else:
                lines.append(f"exports.{item} = {item};")
        return "\n".join(lines)

    code = re.sub(r"^export\s*\{([^}]+)\};?\s*$", repl_brace, code, flags=re.M)

    if mod_exports:
        tail = "\n" + "\n".join(f"exports.{name} = {name};" for name in dict.fromkeys(mod_exports))
        code += tail

    return code


def bundle_lab(slug: str) -> Path:
    lab_dir = SITE / "labs" / slug
    html_path = lab_dir / "index.html"
    if not html_path.exists():
        print(f"Error: no existe el laboratorio '{slug}' en {lab_dir}", file=sys.stderr)
        sys.exit(1)

    html = html_path.read_text(encoding="utf-8")

    # 1. Incrustar CSS locales
    def inline_css(m: re.Match) -> str:
        href = m.group(1)
        if href.startswith(("http://", "https://")):
            return m.group(0)
        css_path = (lab_dir / href).resolve()
        css_text = css_path.read_text(encoding="utf-8")
        return f"<style data-source=\"{href}\">\n{css_text}\n</style>"

    html = LINK_CSS_RE.sub(inline_css, html)

    # 2. Incrustar bundle JS de ES Modules en orden topologico
    def inline_script(m: re.Match) -> str:
        src = m.group(1)
        if src.startswith(("http://", "https://")):
            return m.group(0)
        entry = (lab_dir / src).resolve()
        modules = collect_modules(entry)
        entry_id = str(entry.relative_to(SITE)).replace("\\", "/")

        chunks = [
            "<script>",
            "(function(){",
            "const __defs = {};",
            "const __cache = {};",
            "function __req(id){",
            "  if(__cache[id]) return __cache[id];",
            "  const exports = {};",
            "  __cache[id] = exports;",
            "  __defs[id](exports, __req);",
            "  return exports;",
            "}",
        ]
        for mod in modules:
            mid = str(mod.relative_to(SITE)).replace("\\", "/")
            body = transform_module(mod).replace("</script>", "<\\/script>")
            body = inline_local_assets(body, lab_dir)
            chunks.append(f"__defs[{json.dumps(mid)}] = function(exports, __req){{\n{body}\n}};")
        chunks.append(f"__req({json.dumps(entry_id)});")
        chunks.append("})();")
        chunks.append("</script>")
        return "\n".join(chunks)

    html = SCRIPT_MOD_RE.sub(inline_script, html)
    html = inline_local_assets(html, lab_dir)

    EXPORTS.mkdir(parents=True, exist_ok=True)
    out_file = EXPORTS / f"{slug}.html"
    out_file.write_text(html, encoding="utf-8")
    return out_file


def main() -> None:
    if len(sys.argv) < 2:
        labs = sorted(d.name for d in (SITE / "labs").iterdir() if d.is_dir())
        print("Uso: uv run --python 3.13 python tools/export_single_html.py <slug>")
        print("Laboratorios disponibles:", ", ".join(labs))
        sys.exit(1)

    out = bundle_lab(sys.argv[1])
    size_kb = out.stat().st_size / 1024
    print(f"Exportacion lista: {out} ({size_kb:.1f} KB, autocontenido)")


if __name__ == "__main__":
    main()
