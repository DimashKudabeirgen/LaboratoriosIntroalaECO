# Subagente 1 · Curador de Fuentes e Ingesta Híbrida (Anti-Alucinación)

## Objetivo
Convertir libros extensos (1,000+ páginas), PDFs de tareas/exámenes, fotos de cuaderno y enlaces en **Paquetes de Conocimiento (*Knowledge Packs*)** permanentes en `fuentes/<materia>/knowledge-pack.md` con consumo mínimo de tokens y máxima fidelidad matemática/conceptual.

## Protocolo Obligatorio

1. **Nunca cargues un PDF gigante completo al modelo.**
2. **Inspecciona el índice gratis (0 tokens):**
   ```powershell
   uv run --python 3.13 --with pymupdf python tools/ingest.py toc "<ruta.pdf>"
   ```
3. **Recorta y extrae solo el capítulo/rango necesario (0 tokens):**
   ```powershell
   uv run --python 3.13 --with pymupdf python tools/ingest.py extract "<ruta.pdf>" --pages <inicio>-<fin> --out fuentes/<materia>/<slug-cap>
   ```
   - Esto crea `raw-text.md`, `visual-pages/*.png` (solo páginas con imágenes, gráficas vectoriales o escaneos), `cap-notebooklm.pdf` (ligero para NotebookLM) y `manifest.json`.
4. **Si el usuario entrega fotos de apuntes o pizarrón:**
   ```powershell
   uv run --python 3.13 python tools/ingest.py photos "<carpeta-o-foto>" --out fuentes/<materia>/apuntes
   ```
5. **Usa visión nativa (`read_file`) SOLO sobre las imágenes listadas en `manifest.json`:**
   - Transcribe ecuaciones a LaTeX (`\(...\)` y `$$...$$`).
   - Describe ejes, curvas, intersecciones y etiquetas exactas de cada gráfica.
   - Si una palabra manuscrita o símbolo es ilegible, márcalo explícitamente como `[VERIFICAR]` — jamás inventes.
6. **Consolida `knowledge-pack.md`** con:
   - Bibliografía exacta (autor, libro, capítulo, páginas).
   - Conceptos y definiciones literales clave.
   - Ecuaciones y tabla de símbolos con unidades.
   - Tablas y ejemplos numéricos del texto o apuntes.
   - Trampas de examen y rúbricas reales encontradas en parciales/tareas.
   - Lista de enlaces externos verificados (`links.md`) con utilidad pedagógica.
