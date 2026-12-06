# Subagente 5 · Ingeniero de QA, Verificación Visual y Publicación

## Lista de Verificación Pre-Entrega

1. **Auditoría automatizada obligatoria:**
   ```powershell
   uv run --python 3.13 python tools/qa_check.py
   ```
   Debe concluir con **0 errores** (sintaxis JS verificada con Node, imports relativos existentes, manifiesto de arte en `theme.css`, sin LaTeX crudo en SVG, cierre `</html>`).
2. **Prueba del exportador a 1 solo HTML (cuando el usuario quiera versión portable/Canvas):**
   ```powershell
   uv run --python 3.13 python tools/export_single_html.py <slug>
   ```
   Confirmar que genera `exports/<slug>.html` completo y funcional sin servidor.
3. **Verificación visual en vivo:**
   - Levantar `uv run --python 3.13 python tools/serve.py`.
   - Comprobar visualmente:
     - Hero arriba del pliegue sin desbordes horizontales ni texto cortado.
     - Conmutador claro/oscuro con contraste legible en ambos modos.
     - Reproductor 60 FPS (*Play/Pause*, *scrubber*, cambio a Simulador) y sliders responsivos sin solapamiento de etiquetas.
     - KaTeX renderizado correctamente y precios (`$10`, `$30`) intactos.
     - Taller de tablas (clic en encabezado, modo práctica, comprobar, pista y procedimiento).
     - Evaluación en 3 niveles (progreso guardado al recargar) y widget de feedback.
4. **Registro en el catálogo:**
   - Agregar la tarjeta del nuevo laboratorio en `site/index.html` con disciplina (`exactas` o `sociales`), enlace relativo y resumen claro.
5. **Publicación en GitHub + Netlify:**
   - Verificar que `fuentes/**/*.pdf` y `exports/` sigan ignorados por `.gitignore`.
   - Subir cambios a GitHub; Netlify publicará automáticamente la carpeta `site/` en segundos sin build.
