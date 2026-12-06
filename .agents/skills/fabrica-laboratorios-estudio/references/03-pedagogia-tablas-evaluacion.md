# Subagente 3 · Arquitecto Disciplinar, Tablas y Evaluación (Estándar CIDE)

## Estructura Pedagógica de 5 Sub-pestañas

Todo laboratorio organiza el aprendizaje profundo debajo del escenario principal en 5 pestañas claras (adaptables a ciencias exactas o sociales):

1. **`Intuición y Teoría`**
   - Tarjeta de intuición central (2 líneas sin jerga).
   - Prosa estructurada (`max-width: 66ch`) con resaltado semántico vinculado a colores de la gráfica.
   - Escenarios de ecuación (`.eq-stage`) en KaTeX (`\(...\)` y `$$...$$`, jamás `$` simple) + anatomía de símbolos y unidades.
   - Contraste bibliográfico en 2 columnas (ej. Mankiw vs. CORE Econ, o Escuela A vs. Escuela B en ciencias sociales).
2. **`Tablas y Datos`** *(cuando aplica a la materia; esquema para `tables-engine.js`)*
   - Responde explícitamente: *¿cómo se llenan?*, *¿con qué datos (exógenos vs. calculados)?* y *¿qué significa cada dato?*
   - Cada columna define `label`, `definition`, `formula`, `units`, `interpretation`.
   - Cada celda calculada define `expected`, `display`, `inputs` (claves `r-c` que se resaltan), `recipe` (sustitución aritmética exacta) y `hint`.
3. **`Ejemplos Reales y Recursos`**
   - Grid balanceado (2–3 columnas) de casos empíricos verificables (INEGI, Banxico, SHCP, COFECE, FRED, archivo histórico) mapeados a presets del simulador.
   - Sección de **Enlaces Verificados de Apoyo** importada de `fuentes/.../links.md`.
4. **`Práctica y Evaluación` (3 Niveles + Examen Cronometrado)** *(esquema para `assessment-engine.js`)*
   - **Nivel 1 · Fundamentos:** 3–4 preguntas diagnóstico + 2–3 reactivos de **Verdadero o Falso Razonado** ("Sin justificación vale cero; máximo 5 líneas").
   - **Nivel 2 · Tarea Estructurada:** 2 problemas multi-inciso con aritmética limpia, pistas escalonadas y verificación por dos caminos.
   - **Nivel 3 · Examen Parcial y Juicio Crítico:** reloj configurable + 1 problema integrador + 1 caso de argumentación (200–350 palabras) con el checklist de los **4 criterios CIDE** (ganadores/perdedores, *steelmanning*, distinción conceptual fina y evidencia empírica decisiva).
5. **`Dónde Falla el Modelo / Límites`**
   - Grid de 2–3 columnas con supuestos violados, límites empíricos y frontera positivo vs. normativo.
