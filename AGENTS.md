# Reglas Permanentes del Repositorio — Fábrica Modular de Laboratorios de Estudio

Estas reglas aplican a cualquier agente o subagente que trabaje dentro de este proyecto.

## 1. Contrato de Separación en 3 Capas (Obligatorio)

1. **`site/core/` (Motores compartidos — agnósticos al estilo):**
   - Contiene los 5 motores interactivos (`manim-svg-engine.js`, `canvas-3d-engine.js`, `social-canvas-engine.js`, `tables-engine.js`, `assessment-engine.js`), KaTeX seguro (`katex-safe.js`), persistencia (`storage.js`) y feedback/analítica (`feedback-analytics.js`).
   - **Prohibido** escribir paletas de color fijas, fuentes decorativas o textos de una materia específica dentro de `site/core/`. Los motores solo usan variables CSS semánticas (`--lab-accent`, `--lab-danger`, `--lab-surface`, etc.) con valores de respaldo neutros.
2. **`site/labs/<slug>/content/` (Datos pedagógicos verificados):**
   - Contiene teoría, fórmulas KaTeX, esquemas de tablas editables, ejercicios en 3 niveles, exámenes cronometrados, fuentes y enlaces de apoyo.
   - **Cero alucinación:** toda afirmación teórica, definición, tabla o rúbrica debe sustentarse en un *Knowledge Pack* en `fuentes/` o en bibliografía explícita verificada y citada en `content/fuentes.md`.
3. **`site/labs/<slug>/theme.css` + `hero.js` (Dirección de Arte 100% desde cero):**
   - Cada laboratorio recibe una identidad visual original diseñada específicamente para su disciplina.
   - `theme.css` **debe abrir** con un bloque de manifiesto `/* VOICE: ... IDEA: ... PICTURE: ... COLOUR & TYPE: ... LAYOUT: ... */`.
   - Cuando el usuario pida rediseñar, rebrandear o probar otro estilo visual, modifica **exclusivamente** `theme.css` (y opcionalmente `hero.js`) sin alterar `content/` ni `models/`.

## 2. Reglas Técnicas y de Calidad

- **Cero `node_modules` en la fábrica:** el sitio en `site/` usa HTML + CSS + ES Modules JS nativos (`<script type="module">`) para publicarse directo en Netlify sin compilación.
- **KaTeX seguro:** habilita únicamente `$$...$$` y `\(...\)`. Nunca habilites `$` simple (corrompe precios como `$10` o `$1,500`). En `<text>` SVG usa Unicode y `<tspan>`, nunca LaTeX crudo (`\frac`, `$$`).
- **Aritmética limpia y unidades explícitas:** todos los modelos, tablas y problemas deben tener cálculos exactos (nunca aproximaciones "a ojo") y declarar unidades en ejes, columnas e inputs.
- **Verificación obligatoria antes de entregar:** ejecuta siempre `uv run --python 3.13 python tools/qa_check.py` y corrige cualquier error antes de reportar el trabajo como completado.
