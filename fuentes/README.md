# Carpeta de Fuentes Verificadas (`fuentes/`)

Aquí viven tus **Paquetes de Conocimiento (*Knowledge Packs*)** en Markdown + LaTeX generados a partir de libros grandes, exámenes, apuntes fotografiados y enlaces.

> **Privacidad y peso ligero en GitHub:** `.gitignore` ignora automáticamente archivos `.pdf` e imágenes pesadas dentro de `fuentes/`. Solo los archivos `.md` y `.json` ligeros se conservan si los subes, y **nada dentro de `fuentes/` se publica en Netlify** (Netlify solo publica `site/`).

## Flujo recomendado en 3 pasos

1. **Inspecciona el índice de tu libro (0 tokens):**
   ```powershell
   uv run --python 3.13 --with pymupdf python tools/ingest.py toc "C:\ruta\al\libro.pdf"
   ```
2. **Extrae solo el capítulo que vas a estudiar (0 tokens):**
   ```powershell
   uv run --python 3.13 --with pymupdf python tools/ingest.py extract "C:\ruta\al\libro.pdf" --pages 65-98 --out fuentes/economia/cap-04
   ```
   Esto crea:
   - `raw-text.md` (texto limpio extraído gratis),
   - `visual-pages/` (solo las páginas con gráficas, tablas complejas o escaneos),
   - `cap-notebooklm.pdf` (PDF recortado ligero por si quieres subirlo limpio a NotebookLM),
   - `manifest.json` (lista exacta para el subagente lector de Antigravity).
3. **Pide a Antigravity que destile el capítulo y construya el laboratorio:**
   > *"Usa la skill `fabrica-laboratorios-estudio` sobre `fuentes/economia/cap-04` (y mis enlaces en `links.md`) para consolidar el Knowledge Pack en Markdown + LaTeX y construir el laboratorio completo."*
