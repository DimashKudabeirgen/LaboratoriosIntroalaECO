# Fábrica Modular de Laboratorios de Estudio

Sistema modular para transformar **libros pesados (1,000+ páginas), PDFs de exámenes, fotos de apuntes y enlaces** en **laboratorios web interactivos de nivel editorial** para ciencias exactas y ciencias sociales, con:
- **Ingesta híbrida anti-alucinación** (`tools/ingest.py` + visor nativo de Antigravity).
- **Arquitectura desacoplada en 3 capas** (`site/core/` + `site/labs/<slug>/content/` + `site/labs/<slug>/theme.css` creado 100% desde cero por tema).
- **Cero `node_modules` y cero paso de build** — listo para conectar con **GitHub + Netlify** gratis y publicar links sin registro.
- **Exportador opcional a un solo archivo `.html` portable** (`tools/export_single_html.py`).

## Comandos rápidos

> Si acabas de instalar `uv`, abre una nueva ventana de PowerShell para que reconozca `uv` directamente.

```powershell
# 1. Ver el sitio en vivo en tu navegador (http://localhost:8000)
uv run --python 3.13 python tools/serve.py

# 2. Correr auditoría automática de QA (sintaxis, imports, KaTeX, manifiesto de arte)
uv run --python 3.13 python tools/qa_check.py

# 3. Exportar un laboratorio a 1 solo archivo .html portable (en exports/)
uv run --python 3.13 python tools/export_single_html.py economia-equilibrio-impuestos

# 4. Ver índice (TOC) de un libro PDF de 1,000+ páginas (0 tokens)
uv run --python 3.13 --with pymupdf python tools/ingest.py toc "C:\ruta\a\tu\libro.pdf"

# 5. Extraer un capítulo limpio (texto + solo páginas visuales + PDF ligero para NotebookLM)
uv run --python 3.13 --with pymupdf python tools/ingest.py extract "C:\ruta\a\tu\libro.pdf" --pages 65-98 --out fuentes/economia/cap-04
```

## Estructura del proyecto

- `site/` — **Carpeta pública** que Netlify publica directo (contiene `index.html`, `core/`, `labs/` y `demos/`).
- `tools/` — Scripts locales en Python (ingesta de PDFs/fotos, QA automatizado, servidor local y exportador a 1 HTML).
- `fuentes/` — Tus *Knowledge Packs* permanentes en Markdown + LaTeX (los PDFs y fotos pesadas están ignorados en `.gitignore`).
- `.agents/skills/fabrica-laboratorios-estudio/` — Skill multi-agente (orquestador + 5 subagentes especializados) lista para Antigravity.
- `docs/MANUAL-DIRECTOR-CREATIVO-IA.md` — Guía práctica para dirigir agentes de diseño y código sin romper nada.
