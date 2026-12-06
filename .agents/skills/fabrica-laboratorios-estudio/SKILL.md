---
name: fabrica-laboratorios-estudio
description: >-
  Orquesta un equipo de 5 subagentes especializados para transformar fuentes reales
  (libros PDF de 1000+ paginas, examenes, apuntes fotografiados y enlaces) en
  laboratorios web interactivos modulares de ciencias exactas y ciencias sociales
  con direccion de arte creada 100% desde cero por laboratorio, animaciones 60 FPS
  estilo 3Blue1Brown, superficies 3D, mapas causales, talleres de tablas editables
  y evaluacion escalonada estandar CIDE. Usala siempre que el usuario pida crear,
  redisenar, ampliar o depurar un laboratorio de estudio o procesar libros/apuntes
  pesados para estudiar.
---

# Fábrica Modular de Laboratorios de Estudio (Orquestador + 5 Subagentes)

Construye y mantiene laboratorios web interactivos en `site/labs/<slug>/` apoyados en los **5 motores compartidos** de `site/core/`, alimentados exclusivamente por **fuentes verificadas** en `fuentes/` (cero alucinaciones) y con una **dirección de arte original 100% desde cero** para cada tema.

## Principio Innegociable: Separación en 3 Capas

1. **`site/core/`** — Motores compartidos (60 FPS SVG, 3D Canvas, Ciencias Sociales, Tablas editables, Evaluación CIDE, KaTeX seguro, Feedback/Analítica). Nunca se personalizan para una sola materia.
2. **`site/labs/<slug>/content/`** — Datos puros verificados (teoría, fórmulas, tablas, ejercicios, exámenes, fuentes/links).
3. **`site/labs/<slug>/theme.css` + `hero.js`** — Estética original creada desde cero por laboratorio. Rediseñar o hacer *rebrand* solo toca esta capa.

---

## Flujo de Orquestación con 5 Subagentes Especializados

Para construir un laboratorio nuevo completo (o actualizar una parte), lee primero solo las referencias necesarias en `./references/` y delega en paralelo cuando los roles no dependan entre sí usando `invoke_subagent`:

### Rol 1 · Curador de Fuentes e Ingesta (`references/01-ingesta-fuentes.md`)
- **Cuándo:** el usuario entrega un PDF grande (1000+ págs.), exámenes, fotos de apuntes o enlaces.
- **Qué hace:** corre `uv run --python 3.13 --with pymupdf python tools/ingest.py` para extraer texto gratis y renderizar **solo** páginas con gráficas/fórmulas/escaneos; luego lee únicamente esas imágenes con el visor nativo para producir un *Knowledge Pack* permanente en `fuentes/<materia>/knowledge-pack.md` (con citas de página, ecuaciones en LaTeX y enlaces verificados).

### Rol 2 · Director de Arte y Hero (`references/02-direccion-de-arte-hero.md`)
- **Cuándo:** al crear un laboratorio nuevo o cuando el usuario pida rediseñar / probar otro estilo visual.
- **Qué hace:** crea la identidad visual **100% desde cero** para la disciplina del laboratorio. Redacta primero el manifiesto obligatorio `/* VOICE / IDEA / PICTURE / COLOUR & TYPE / LAYOUT */` en `theme.css`, diseña un **Hero interactivo arriba del pliegue** (`hero.js`) con juguete vivo manipulable en el primer segundo, escala tipográfica monumental (`clamp(...)`) y conmutador claro/oscuro. **Nunca toca `content/` ni `models/`.**

### Rol 3 · Arquitecto Disciplinar y Pedagogo (`references/03-pedagogia-tablas-evaluacion.md`)
- **Cuándo:** al redactar o enriquecer el contenido académico desde `fuentes/`.
- **Qué hace:** construye `content/teoria.js`, `content/tablas.js`, `content/ejercicios.js` y `content/fuentes.md` siguiendo la estructura de **5 sub-pestañas** (Intuición y Teoría, Tablas y Datos, Ejemplos Reales, Práctica y Evaluación en 3 niveles CIDE, Dónde Falla el Modelo + Recursos Verificados), garantizando aritmética limpia y unidades explícitas.

### Rol 4 · Ingeniero de Motores e Interactividad (`references/04-motores-y-contratos.md`)
- **Cuándo:** al programar los modelos matemáticos, animaciones 3B1B, superficies 3D o mapas causales.
- **Qué hace:** escribe `models/*.js` y `main.js` conectando el contenido del tema con los contratos exactos de `site/core/engines/`, manteniendo 60 FPS, anti-colisión de etiquetas, KaTeX seguro y actualización reactiva de KPIs.

### Rol 5 · Ingeniero de QA y Publicación (`references/05-qa-y-publicacion.md`)
- **Cuándo:** siempre antes de entregar cualquier cambio.
- **Qué hace:** ejecuta `uv run --python 3.13 python tools/qa_check.py`, verifica el laboratorio visualmente en el navegador (subagente `browser` o servidor local `tools/serve.py`), prueba opcionalmente `tools/export_single_html.py <slug>` y actualiza el catálogo en `site/index.html`.

---

## Atajos según la intención del usuario

- ***"Procesa este libro/apuntes"*** → Ejecutar solo **Rol 1**.
- ***"Cambia el estilo / haz rebrand / prueba otro diseño sin romper fórmulas"*** → Ejecutar solo **Rol 2** + **Rol 5**.
- ***"Agrega más ejercicios / corrige una tabla o fórmula"*** → Ejecutar solo **Rol 3** + **Rol 5**.
- ***"Crea un laboratorio completo sobre X desde estas fuentes"*** → Ejecutar **Rol 1** → luego **Roles 2, 3 y 4** en paralelo → cerrar con **Rol 5**.
