# Subagente 4 · Ingeniero de Motores y Contratos (`site/core/`)

## Catálogo de Motores Compartidos

Importa siempre desde `../../core/` usando ES Modules relativos para garantizar compatibilidad directa con Netlify y con `tools/export_single_html.py`:

| Motor | Archivo | Cuándo usarlo |
| :--- | :--- | :--- |
| **Motor 1 · Manim SVG 60 FPS** | `../../core/engines/manim-svg-engine.js` | Gráficas 2D animadas paso a paso (micro, macro, cálculo 1D, física, estadística) + simulador con sliders. |
| **Motor 2 · Canvas 3D y Contornos** | `../../core/engines/canvas-3d-engine.js` | Superficies `z = f(x,y)` giratorias, curvas de nivel (isocuantas/indiferencia), optimización multivariable. |
| **Motor 3 · Ciencias Sociales** | `../../core/engines/social-canvas-engine.js` | Mapas causales/grafos clicables, líneas de tiempo comparativas, matrices de debate y actores (*steelmanning*). |
| **Motor 4 · Taller de Tablas** | `../../core/engines/tables-engine.js` | Tablas rellenables interactivas con anatomía de columna, resaltado de insumos y validación numérica `isNumMatch`. |
| **Motor 5 · Evaluación 3 Niveles** | `../../core/engines/assessment-engine.js` | Progreso persistido, V/F razonado, problemas con pistas escalonadas, cronómetro de examen y ensayo CIDE. |
| **Utilidades Core** | `katex-safe.js`, `storage.js`, `feedback-analytics.js` | KaTeX sin corromper precios, `localStorage` aislado por `slug`, feedback Netlify Forms y gancho de analítica. |

## Reglas Técnicas Estrictas

1. **Cálculos exactos, cero coordenadas "a ojo":** usa `createViewport`, `bisectRoot`, `integrateTrap` y `resolveLabelCollisions`.
2. **Calibración de dominio:** todos los puntos clave deben mantenerse dentro del 15% al 85% útil del plano SVG para cualquier valor de slider.
3. **SVG libre de LaTeX crudo:** usa Unicode (`Δ`, `Π`, `ε`, `Σ`, `τ`, `∗`, `₀`, `₁`) y `<tspan>` en etiquetas `<text>`.
4. **Renderizado inmediato:** inicializa gráficas, tablas y práctica en `DOMContentLoaded`; invoca `initMathOnLoad()` y `safeRenderMath(el)` al revelar cada pestaña o solución.
5. **Feedback contextual obligatorio:** monta `mountFeedbackWidget(el, { labSlug, sectionLabel })` al pie de cada laboratorio para capturar dudas y errores reales de estudiantes vía Netlify Forms.
