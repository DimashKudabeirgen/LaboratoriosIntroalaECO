# Manual del Director Creativo con IA

Guía práctica (sin jerga innecesaria) para que puedas **dirigir agentes de IA como un director de producto y diseño**: pedir sitios con impacto visual superior a lo común, iterar estilos en segundos sin romper fórmulas ni exámenes y decidir cuándo usar **NotebookLM** vs. tu **Fábrica**.

---

## 1. Los 7 conceptos de diseño visual para dar instrucciones quirúrgicas

Cuando le dices a una IA *"hazlo más bonito"* o *"que se vea más trabajado"*, la IA adivina y produce diseños genéricos. Si usas estos **7 términos precisos**, el resultado cambia de inmediato:

1. **Manifiesto de Dirección de Arte (*VOICE / IDEA / PICTURE / COLOUR & TYPE / LAYOUT*):**
   - Es el secreto por el que los mejores artifacts de Claude impactan en 2 segundos. Antes de escribir CSS, obliga al agente a definir:
     - **VOICE:** ¿quién habla? (*un diario financiero sobrio*, *un pizarrón de cálculo*, *una revista de ensayos políticos*).
     - **IDEA:** ¿cuál es la metáfora física? (*papel milimétrico*, *tablero de laboratorio oscuro*, *archivo histórico de prensa*).
     - **PICTURE:** ¿qué juguete interactivo domina la primera pantalla?
     - **COLOUR & TYPE:** paleta con propósito + par tipográfico (Display expresiva + Lectura limpia + Números tabulares).
2. ***Above the fold* (Hero interactivo arriba del pliegue):**
   - Los primeros 700 píxeles de pantalla deciden si alguien siente "calidad y dedicación". Pide siempre un **Hero de 2 columnas**: izquierda con titular audaz y 2 botones claros; derecha con un **mini-simulador manipulable en el primer segundo** (sin esperar a hacer scroll).
3. **Escala tipográfica con contraste dramático (`clamp()`):**
   - Un sitio plano tiene títulos de `24px` y texto de `16px`. Un sitio editorial tiene títulos `clamp(2.2rem, 5vw, 3.6rem)` con interlineado apretado (`1.05`) y prosa cómoda de `15.5px–16.5px` limitada a `64–68ch` (caracteres por línea) para no cansar la vista.
4. **Cifras tabulares (`tabular-nums`):**
   - Cuando mueves un slider y los números "brincan" de ancho, se ve amateur. Pedir `font-variant-numeric: tabular-nums` en KPIs, tablas y ejes SVG hace que los números se sientan de nivel Bloomberg / Linear.
5. **Ritmo visual y adiós a las cajas anidadas (*card-in-a-card*):**
   - El error más común de las IAs es meter un recuadro dentro de otro recuadro dentro de otro recuadro. Pide: *"superficies limpias con bordes finos (`1px`) y separadores horizontales; prohibido cajas anidadas rígidas ni tarjetas al 100% con espacio vacío a la derecha."*
6. **Contraste semántico (no decorativo):**
   - Cada color significa algo fijo (ej. azul = demanda/bienestar, rojo = oferta/impuesto/alerta). Si el agente inventa colores arcoíris sin significado, el estudiante pierde lectura instantánea.
7. **Micro-interacciones con propósito:**
   - Animación progresiva paso a paso (60 FPS tipo 3Blue1Brown) + respuesta inmediata al arrastrar sliders + modo claro/oscuro con contraste legible.

---

## 2. Los 4 conceptos de ingeniería para modificar sin romper nada

No necesitas saber programar todo a mano; solo necesitas cuidar estas **4 fronteras** cuando des instrucciones a Antigravity:

1. **Separación en 3 Capas (tu seguro anti-desastres):**
   - `site/core/` = **Motores** (gráficas 60 FPS, 3D, tablas, exámenes).
   - `site/labs/<slug>/content/` = **Conocimiento** (teoría, fórmulas, tablas, exámenes, links).
   - `site/labs/<slug>/theme.css` + `hero.js` = **Piel y Dirección de Arte**.
   - **Regla de oro al pedir cambios:** nombra siempre **qué capa** quieres tocar (ej. *"Solo modifica `theme.css` y `hero.js`; NO toques `content/` ni `models/`"*).
2. **Fuentes Verificadas antes de Código (*Knowledge Packs*):**
   - Nunca pidas código directamente sobre un PDF de 1,000 páginas. Usa primero `tools/ingest.py` para sacar solo el capítulo y convertir las páginas visuales en `fuentes/<materia>/knowledge-pack.md`. Una vez guardado ese `.md`, **puedes rediseñar el sitio 10 veces sin volver a leer el PDF ni gastar cuota**.
3. **QA Automatizado (`tools/qa_check.py`):**
   - Antes de dar por bueno cualquier cambio de un agente, pide que corra `uv run --python 3.13 python tools/qa_check.py`. Detecta al instante errores de sintaxis JS, imports rotos, `$` mal escapados en KaTeX o LaTeX roto en SVGs.
4. **Control de Versiones (Git = Máquina del Tiempo):**
   - Antes de probar un rediseño arriesgado, haz un *commit* o pide al agente: *"Crea una rama `experimento-estilo-editorial` y prueba ahí el nuevo diseño"*. Si te gusta, la fusionas; si no, regresas en 1 segundo sin perder nada.

---

## 3. Recetario de Prompts Exactos para Antigravity

### A. Crear un laboratorio nuevo desde un libro pesado + fotos de apuntes
> *"Usa la skill `fabrica-laboratorios-estudio`. Primero corre `tools/ingest.py toc` sobre `C:\ruta\mi-libro.pdf` y dime qué páginas corresponden al capítulo de [TEMA]. Luego extrae esas páginas y las fotos en `C:\ruta\mis-apuntes\` a `fuentes/[materia]/[cap]`, consolida el Knowledge Pack sin inventar nada y, al terminar, orquesta los subagentes para crear el laboratorio `site/labs/[slug]/` con dirección de arte 100% desde cero y pasa `qa_check.py`."*

### B. Cambiar radicalmente el diseño o hacer *rebrand* sin romper fórmulas ni exámenes
> *"Actúa solo como **Rol 2 (Director de Arte y Hero)** sobre `site/labs/economia-equilibrio-impuestos/`. NO modifiques ningún archivo en `content/`, `models/` ni `site/core/`. Reescribe `theme.css` (con nuevo manifiesto VOICE/IDEA/PICTURE) para que tenga estética de [ej. revista editorial The Economist en papel crema cálido con acentos terracota y tinta carbón / laboratorio científico minimalista]. Al terminar ejecuta `qa_check.py`."*

### C. Probar 2 estilos visuales distintos en paralelo
> *"Duplica únicamente `theme.css` en dos propuestas temporales (`theme-a.css` estilo editorial de prensa y `theme-b.css` estilo laboratorio oscuro futurista) para `site/labs/[slug]/` sin tocar `content/` ni `models/`. Muéstrame ambas opciones en vista previa para elegir una."*

### D. Corregir un bug matemático, de tabla o visual con precisión
> *"En `site/labs/[slug]/`, la celda [X] de la tabla o la etiqueta [Y] de la gráfica [describe qué ves vs. qué debería mostrar]. Corrige únicamente el módulo correspondiente, explica por qué ocurría y verifica con `qa_check.py`."*

---

## 4. NotebookLM vs. tu Fábrica: cuándo usar cada uno

No compiten: **se potencian mutuamente**. ¿Vale la pena un curso avanzado de NotebookLM? Solo una guía corta de 1 hora para dominar prompts de audio/guías; **no** sustituye un laboratorio interactivo propio por esta razón:

| Necesidad de estudio | NotebookLM | Tu Fábrica de Laboratorios |
| :--- | :--- | :--- |
| Escuchar un resumen en audio en el transporte | **Excelente** (usa el `cap-notebooklm.pdf` ligero que genera `ingest.py` para que NO pierda precisión con libros de 1,000 págs.) | No es su foco |
| Explorar rápido qué dice un texto o hacer mapas mentales preliminares | **Muy bueno** (si subes capítulos recortados, no el libro completo) | Complementario |
| Mover curvas, ver animaciones 60 FPS, rotar superficies 3D o explorar cadenas causales | No puede | **Insustituible** |
| Practicar llenado de tablas celda por celda con pistas y aritmética exacta | No puede | **Insustituible** |
| Exámenes cronometrados formato CIDE + rúbrica de 4 criterios + compartir link limpio con compañeros | Limitado / requiere cuenta Google | **Insustituible (URL pública sin registro)** |

**Flujo ganador:** corre `tools/ingest.py extract` → sube `cap-notebooklm.pdf` a NotebookLM si quieres escuchar el audio mientras te trasladas → usa `raw-text.md` + `visual-pages/` en Antigravity para fabricar tu laboratorio interactivo definitivo.

---

## 5. Publicación gratis en GitHub + Netlify (y cómo borrar tu carpeta local sin basura)

### Subir a GitHub y publicar en Netlify (5 minutos, gratis)
1. Crea un repositorio nuevo en tu cuenta de **GitHub** (ej. `laboratorios-estudio`).
2. Sube el contenido de `C:\Users\LeoSu\Documents\fabrica-laboratorios-estudio` (vía `git push`, GitHub Desktop o arrastrando la carpeta en GitHub; `.gitignore` ya protege que no se suban PDFs pesados ni `exports/`).
3. En **Netlify** → *Add new site* → *Import an existing project* → elige tu repo de GitHub.
   - Como incluimos `netlify.toml`, Netlify detectará automáticamente **`Publish directory: site`** y **`Build command: (vacío)`**.
   - En ~10 segundos tendrás tu URL pública (ej. `https://tus-laboratorios.netlify.app`) sin registro ni contraseñas para tus usuarios.
4. **Ver los reportes de tus usuarios (Netlify Forms):** entra a tu sitio en Netlify → pestaña **Forms** → `lab-feedback`. Ahí aparecerán los errores o dudas que envíen quienes usen tus laboratorios, indicando el laboratorio y sección exacta. Puedes activar notificaciones a tu correo en *Form notifications*.
5. **Analítica sin cookies (opcional, 1 línea):** si quieres ver cuántas personas usan cada gráfica o quiz, crea una cuenta gratuita en [Umami Cloud](https://cloud.umami.is) y agrega una línea `initAnalytics({ provider: 'umami', siteId: 'TU-ID', scriptUrl: 'https://cloud.umami.is/script.js' })` en el `main.js` del laboratorio.

### Limpieza total cuando decidas liberar espacio en tu PC
- Cuando ya esté todo en GitHub y Netlify, puedes **borrar directamente la carpeta `C:\Users\LeoSu\Documents\fabrica-laboratorios-estudio`** (pesa menos de 2 MB porque no tiene `node_modules`).
- Tu **Skill multi-agente** seguirá guardada en `C:\Users\LeoSu\.gemini\config\skills\fabrica-laboratorios-estudio\` para futuras sesiones.
- Si algún día quieres limpiar la caché temporal de Python en `uv`:
  ```powershell
  uv cache clean
  ```
