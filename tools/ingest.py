#!/usr/bin/env python3
"""
Motor de Ingesta Hibrida para la Fabrica de Laboratorios de Estudio.

Ejecutar con uv (sin instalar librerias globales):
  uv run --python 3.13 --with pymupdf python tools/ingest.py toc libro.pdf
  uv run --python 3.13 --with pymupdf python tools/ingest.py extract libro.pdf --pages 65-98 --out fuentes/economia/cap-04
  uv run --python 3.13 python tools/ingest.py photos C:/ruta/fotos --out fuentes/economia/apuntes
  uv run --python 3.13 python tools/ingest.py links --out fuentes/economia/links.md --title "Microeconomia CIDE"
"""

from __future__ import annotations

import argparse
import json
import shutil
import sys
from datetime import datetime, timezone
from pathlib import Path

IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".bmp", ".tif", ".tiff"}


def _require_fitz():
    try:
        import pymupdf as fitz  # type: ignore
        return fitz
    except ImportError:
        print(
            "Error: falta 'pymupdf'. Ejecuta este comando usando uv:\n"
            "  uv run --python 3.13 --with pymupdf python tools/ingest.py ...",
            file=sys.stderr,
        )
        sys.exit(2)


def parse_page_range(spec: str, total_pages: int) -> list[int]:
    """Convierte rangos 1-based como '10-25' o '1-3,15-20,42' en indices 0-based unicos ordenados."""
    pages: set[int] = set()
    for part in spec.split(","):
        part = part.strip()
        if not part:
            continue
        if "-" in part:
            a_s, b_s = part.split("-", 1)
            a, b = int(a_s.strip()), int(b_s.strip())
            if a > b:
                a, b = b, a
            for p in range(max(1, a), min(total_pages, b) + 1):
                pages.add(p - 1)
        else:
            p = int(part)
            if 1 <= p <= total_pages:
                pages.add(p - 1)
    if not pages:
        raise ValueError(f"Rango de paginas invalido '{spec}' para un PDF de {total_pages} paginas.")
    return sorted(pages)


def cmd_toc(args: argparse.Namespace) -> None:
    fitz = _require_fitz()
    pdf_path = Path(args.pdf).resolve()
    if not pdf_path.exists():
        print(f"Error: no existe el archivo {pdf_path}", file=sys.stderr)
        sys.exit(1)

    doc = fitz.open(pdf_path)
    total = len(doc)
    toc = doc.get_toc()
    print(f"Archivo: {pdf_path.name} ({total} paginas)\n")

    if not toc:
        print("Este PDF no tiene tabla de contenidos (TOC) embebida.")
        chunk = 30
        print(f"Sugerencia: extraer por bloques de {chunk} paginas (ej. --pages 1-{min(chunk, total)}).")
        return

    print(f"{'Nivel':<6} {'Pag':>6}  {'Titulo'}")
    print("-" * 72)
    for level, title, page in toc:
        if args.max_level and level > args.max_level:
            continue
        indent = "  " * (level - 1)
        print(f"L{level:<5} {page:>6}  {indent}{title}")


def cmd_extract(args: argparse.Namespace) -> None:
    fitz = _require_fitz()
    pdf_path = Path(args.pdf).resolve()
    if not pdf_path.exists():
        print(f"Error: no existe el archivo {pdf_path}", file=sys.stderr)
        sys.exit(1)

    out_dir = Path(args.out).resolve()
    visual_dir = out_dir / "visual-pages"
    out_dir.mkdir(parents=True, exist_ok=True)
    visual_dir.mkdir(parents=True, exist_ok=True)

    doc = fitz.open(pdf_path)
    total = len(doc)
    indices = parse_page_range(args.pages, total)

    # 1. PDF recortado ligero para NotebookLM
    nlm_pdf_path = out_dir / "cap-notebooklm.pdf"
    if not args.no_notebooklm:
        sub = fitz.open()
        for idx in indices:
            sub.insert_pdf(doc, from_page=idx, to_page=idx)
        sub.save(nlm_pdf_path, garbage=4, deflate=True)
        sub.close()

    # 2. Extraccion hibrida: texto gratis + deteccion de paginas visuales/escaneadas
    raw_lines: list[str] = [
        f"# Extraccion base: {pdf_path.name}",
        f"- Paginas extraidas (1-based): `{args.pages}` ({len(indices)} paginas de {total})",
        f"- Fecha UTC: {datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M')}",
        "",
    ]
    visual_pages: list[dict] = []
    text_only_pages: list[int] = []

    zoom = args.dpi / 72.0
    mat = fitz.Matrix(zoom, zoom)

    for idx in indices:
        page_num = idx + 1
        page = doc[idx]
        text = page.get_text("text") or ""
        clean_text = text.strip()
        images = page.get_images(full=False)
        drawings = page.get_drawings()

        reasons: list[str] = []
        if len(clean_text) < args.min_text_chars:
            reasons.append("poco_texto_o_escaneo")
        if len(images) > 0:
            reasons.append(f"imagenes({len(images)})")
        if len(drawings) >= args.min_drawings:
            reasons.append(f"graficas_vectoriales({len(drawings)})")

        raw_lines.append(f"<!-- page:{page_num} -->")
        raw_lines.append(f"## Pagina {page_num}")
        if reasons:
            img_name = f"page-{page_num:04d}.png"
            img_path = visual_dir / img_name
            pix = page.get_pixmap(matrix=mat, alpha=False)
            pix.save(img_path)
            visual_pages.append(
                {
                    "page": page_num,
                    "file": f"visual-pages/{img_name}",
                    "abs_path": str(img_path),
                    "reasons": reasons,
                    "text_chars": len(clean_text),
                }
            )
            raw_lines.append(
                f"> **[PAGINA VISUAL DETECTADA: {', '.join(reasons)}]** -> Revisar con visor nativo: `visual-pages/{img_name}`"
            )
        else:
            text_only_pages.append(page_num)

        raw_lines.append("")
        raw_lines.append(clean_text if clean_text else "_[Pagina sin texto seleccionable; leer desde imagen]_")
        raw_lines.append("\n---\n")

    raw_md_path = out_dir / "raw-text.md"
    raw_md_path.write_text("\n".join(raw_lines), encoding="utf-8")

    savings_pct = round((len(text_only_pages) / max(1, len(indices))) * 100, 1)
    manifest = {
        "source_pdf": str(pdf_path),
        "pages_spec": args.pages,
        "total_extracted_pages": len(indices),
        "text_only_pages": text_only_pages,
        "visual_pages_count": len(visual_pages),
        "vision_token_savings_est_pct": savings_pct,
        "raw_text_md": str(raw_md_path),
        "notebooklm_pdf": None if args.no_notebooklm else str(nlm_pdf_path),
        "visual_pages": visual_pages,
        "next_step_prompt": (
            f"Lee {raw_md_path} y usa el visor nativo solo en las {len(visual_pages)} imagenes de "
            f"visual-pages/ para consolidar un Knowledge Pack verificado en {out_dir / 'knowledge-pack.md'}."
        ),
    }
    manifest_path = out_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    print(f"Extraccion completada en: {out_dir}")
    print(f"  - Paginas procesadas:     {len(indices)}")
    print(f"  - Solo texto (0 vision):  {len(text_only_pages)} ({savings_pct}% ahorro estimado de vision)")
    print(f"  - Paginas visuales PNG:   {len(visual_pages)}")
    if not args.no_notebooklm:
        print(f"  - PDF para NotebookLM:    {nlm_pdf_path.name}")
    print(f"  - Manifiesto para agente: {manifest_path.name}")


def cmd_photos(args: argparse.Namespace) -> None:
    src = Path(args.source).resolve()
    if not src.exists():
        print(f"Error: no existe {src}", file=sys.stderr)
        sys.exit(1)

    out_dir = Path(args.out).resolve()
    photos_dir = out_dir / "photos"
    photos_dir.mkdir(parents=True, exist_ok=True)

    if src.is_file():
        files = [src]
    else:
        files = sorted(p for p in src.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTS)

    if not files:
        print(f"No se encontraron imagenes validas en {src}", file=sys.stderr)
        sys.exit(1)

    entries = []
    for i, f in enumerate(files, start=1):
        dest_name = f"apunte-{i:03d}{f.suffix.lower()}"
        dest = photos_dir / dest_name
        shutil.copy2(f, dest)
        entries.append({"index": i, "original": f.name, "file": f"photos/{dest_name}", "abs_path": str(dest)})

    manifest = {
        "type": "handwritten_notes_or_photos",
        "count": len(entries),
        "photos": entries,
        "next_step_prompt": (
            f"Transcribe estas {len(entries)} fotos de apuntes con el visor nativo a Markdown + LaTeX "
            f"en {out_dir / 'apuntes-transcritos.md'}, señalando cualquier duda de lectura con [VERIFICAR]."
        ),
    }
    manifest_path = out_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Se prepararon {len(entries)} fotos en {photos_dir} (manifiesto: {manifest_path.name}).")


def cmd_links(args: argparse.Namespace) -> None:
    out_path = Path(args.out).resolve()
    out_path.parent.mkdir(parents=True, exist_ok=True)
    template = f"""# Recursos y Enlaces Verificados — {args.title}

Agrega aqui los videos, articulos, bases de datos o simuladores que quieres recomendar al estudiante dentro del laboratorio.

## Lecturas y Documentos Base
- **[Titulo del capitulo o paper](https://ejemplo.org)** — *Para que sirve:* explicacion clara de la intuicion y ejemplos numericos.

## Videos y Visualizaciones Recomendadas
- **[3Blue1Brown / Khan Academy / Clase](https://youtube.com/...)** — *Para que sirve:* refuerzo visual del concepto central.

## Datos Empiricos Reales (Mexico / Global)
- **[INEGI / Banxico / FRED / Banco Mundial](https://...)** — *Para que sirve:* verificar los casos reales del modulo.
"""
    out_path.write_text(template, encoding="utf-8")
    print(f"Plantilla de enlaces creada en: {out_path}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Motor de ingesta hibrida para laboratorios de estudio.")
    sub = parser.add_subparsers(dest="cmd", required=True)

    p_toc = sub.add_parser("toc", help="Muestra tabla de contenidos y paginas de un libro PDF.")
    p_toc.add_argument("pdf", help="Ruta al archivo PDF.")
    p_toc.add_argument("--max-level", type=int, default=2, help="Profundidad maxima de indice (default: 2).")
    p_toc.set_defaults(func=cmd_toc)

    p_ext = sub.add_parser("extract", help="Extrae texto limpio y solo paginas visuales de un rango.")
    p_ext.add_argument("pdf", help="Ruta al archivo PDF.")
    p_ext.add_argument("--pages", required=True, help="Rango 1-based, ej. 65-98 o 10-12,40-55.")
    p_ext.add_argument("--out", required=True, help="Carpeta de salida dentro de fuentes/.")
    p_ext.add_argument("--dpi", type=int, default=180, help="Resolucion PNG de paginas visuales (default: 180).")
    p_ext.add_argument("--min-text-chars", type=int, default=120, help="Umbral de texto para detectar escaneo.")
    p_ext.add_argument("--min-drawings", type=int, default=18, help="Umbral de trazos vectoriales para detectar graficas.")
    p_ext.add_argument("--no-notebooklm", action="store_true", help="No generar PDF recortado para NotebookLM.")
    p_ext.set_defaults(func=cmd_extract)

    p_ph = sub.add_parser("photos", help="Prepara fotos de apuntes o examenes para transcripcion con visor.")
    p_ph.add_argument("source", help="Archivo de imagen o carpeta con fotos.")
    p_ph.add_argument("--out", required=True, help="Carpeta de salida dentro de fuentes/.")
    p_ph.set_defaults(func=cmd_photos)

    p_lk = sub.add_parser("links", help="Crea plantilla de enlaces de apoyo verificados.")
    p_lk.add_argument("--out", required=True, help="Ruta de salida .md.")
    p_lk.add_argument("--title", default="Nuevo Laboratorio", help="Titulo de la materia o tema.")
    p_lk.set_defaults(func=cmd_links)

    args = parser.parse_args()
    args.func(args)


if __name__ == "__main__":
    main()
