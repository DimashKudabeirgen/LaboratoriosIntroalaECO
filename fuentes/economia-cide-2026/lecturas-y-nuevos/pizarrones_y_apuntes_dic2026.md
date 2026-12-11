# Pizarrones y Apuntes Adicionales (11 fotografías — Dic 2026)

Transcripción verificada y clasificación temática de las 11 imágenes nuevas en `C:\Users\LeoSu\Downloads\Recursos Eco`.

---

## 1. Recursos Comunes: Lago de Acceso Abierto (Costo $8 mil)
**Archivos:** `pizarron1.jpeg`, `pizarron2.jpeg`, `pizarron3.jpeg`, `pizarron4.jpeg`, `pizarron6.jpeg`, `pizarron7.jpeg` *(nota: varias tomas cubren secciones progresivas del mismo pizarrón)*
**Bloques asignados:** Examen `E1` · Microeconomía `D`

- **Planteamiento:**
  - Captura total: \(F(n) = 24n - n^2\) toneladas (\(n\) = número de lanchas), precio por tonelada = **\$1 mil**, costo operativo por lancha = **\$8 mil** (variante de pizarrón respecto a \$4 mil de la Tarea 5).
  - Captura promedio por lancha: \(\frac{F(n)}{n}\). Gráfica cóncava invertida \(\pi(n)\).
- **(a) Acceso abierto ("¿Cuántas lanchas entran mientras ganancia/n sea positiva?"):**
  - \(\pi_{\text{individuo}} = \underbrace{\frac{F(n)}{n} \times 1,000}_{\text{Ingreso}} - \underbrace{8,000}_{\text{Costo}} \ge 0\)
  - \(\frac{24n - n^2}{n}\cdot 1 - 8 = 0 \implies 24 - n - 8 = 0 \implies \mathbf{n = 16}\) lanchas (ganancia neta del lago = \$0).
- **(b) Óptimo social ("¿Cuántas lanchas maximizan los beneficios del lago?"):**
  - \(\pi_{\text{lago}} = F(n) - 8n = 24n - n^2 - 8n\)
  - \(\mathrm{C.P.O.:}\; IMg = CMg \implies 24 - 2n = 8 \implies 2n = 16 \implies \mathbf{n^* = 8}\) lanchas.
  - Beneficio máximo del lago: \(\pi(8) = 24(8) - 8^2 - 8(8) = 192 - 64 - 64 = \mathbf{\$64\text{ mil}}\). Licencia óptima: \(\tau^* = \mathrm{IMe}(8) - 8 = 16 - 8 = \mathbf{\$8\text{ mil}}\) por lancha.
- **Beneficio marginal en acceso libre (\(n = 16\)):**
  - \(\pi Mg(n) = 24 - 2n - 8 = 16 - 2n \implies \mathbf{\pi Mg_{16} = 16 - 2(16) = -16}\) mil pesos.
- **Pregunta #4 literal del pizarrón:**
  - *"Con sus palabras, ¿qué fracción de la renta óptima se disipa con acceso libre, y por qué el resultado no depende de que los pescadores sean egoístas, sino de que ignoran el costo que imponen a los demás?"*
  - Respuesta: se disipa el **100%** de la renta óptima (\$64 mil → \$0). No ocurre por egoísmo moral, sino por la **externalidad de congestión**: cada pescador compara su ingreso *medio* con el costo privado e ignora el daño marginal que impone al reducir la captura de las demás lanchas.

---

## 2. Costos Medios de Largo Plazo (`CTP = CMe`), Economías y Deseconomías de Escala
**Archivo:** `apuntesitos2.jpeg`
**Bloques asignados:** Examen `E2` · Microeconomía `E`

- **Gráfica:** envolvente azul de costo medio de largo plazo tangente por debajo a múltiples curvas rojas de costo medio de corto plazo (`$` en vertical, `Q` en horizontal).
- **Tramo descendente — Economías de escala:** *"una unidad más me cuesta menos en promedio"* (por **aprendizaje** y por **dividir gasto operativo en más unidades**). Ejemplo de clase: **CIDE**.
- **Tramo plano — Economías constantes de escala** (fondo plano de la envolvente).
- **Tramo ascendente — Deseconomías de escala:** *"cada unidad me cuesta más y más"* (por **costos de operación crecientes**: costos **administrativos**, **investigación y desarrollo** y **marketing**). Ejemplo de clase: **UNAM**.
- **Nota de notación e intuición:** `CTP = CMe`.
- **Nota inferior:** *"Monopolio va a operar donde la demanda sea elástica."*

---

## 3. Monopolio: Mark-up / Margen de Ganancia y Derivación de Elasticidad Punto (+ Nota Deflactor)
**Archivos:** `pizarron5.jpeg`, `apuntesitos3.jpeg`
**Bloques asignados:** Examen `E3` · Microeconomía `E` *(y nota lateral roja en Examen `E5` · Macro `G`)*

- **Diagrama de monopolio:** eje `P` vs `Q`, curva de demanda \(Q_d\), ingreso marginal \(IMg\) (doble pendiente) y costo marginal \(CMg\); cruce `Max π monopolio` donde \(IMg = CMg\).
- **Regla de Mark-up / Margen de ganancia:**
  - \(\text{Margen de ganancia} = \frac{P^{\text{monop}} - CMg}{P^{\text{monop}}} = \frac{1}{|\varepsilon_d|}\) (con \(\varepsilon_d\) evaluada como elasticidad punto).
- **Derivación paso a paso de Elasticidad Punto:**
  - \(\varepsilon_d = \left|\frac{\Delta\% Q}{\Delta\% P}\right| = \left|\frac{\frac{Q_1 - Q_0}{Q_0}}{\frac{P_1 - P_0}{P_0}}\right| = \left|\underbrace{\frac{Q_1 - Q_0}{P_1 - P_0}}_{\substack{\text{con demanda lineal es constante}\\\text{e igual a la pendiente } dQ_d/dP}} \cdot \frac{P_0}{Q_0}\right| = \left|\frac{dQ^d}{dP} \cdot \frac{P^{\text{monop}}}{Q^{\text{monop}}}\right|\).
  - *Nota de verificación:* en `apuntesitos3.jpeg` se escribió `P_0/Q_1` en el penúltimo paso por lapsus de transcripción manual; el pizarrón original (`pizarron5.jpeg`) muestra correctamente `P_0/Q_0`.
- **Nota lateral roja (`pizarron5.jpeg`):**
  - **Deflactor:** *"índice de precios de toda la economía"*; en el año base siempre es `= 100` (**Base, 2018 = 100** INEGI); \(\text{Inflación} = \frac{D_t - D_{t-1}}{D_{t-1}} \times 100\%\).

---

## 4. Desigualdad y Pobreza: Descomposición Geométrica de la Curva de Lorenz
**Archivo:** `apuntesitos.jpeg`
**Bloques asignados:** Examen `E4` · Microeconomía `F`

- **Tabla base:** `% pob. acum.` (`x_1, x_2, 100`) vs. `% riqueza acum.` (`y_1, y_2, 100`).
- **Diagrama:** eje `X = Prop. pob. acum.` (`0` a `1`), eje `Y = Prop. riqueza acum.` (`0` a `1`), diagonal de `45°` en azul y zona rayada `A` entre la diagonal y la curva de Lorenz.
- **Método geométrico equivalente a trapecios:** dividir el área roja bajo la curva de Lorenz en triángulos y rectángulos elementales (`A, B, C, D, E, F`) y restar esa suma al triángulo completo (`1/2`):
  - \(\mathrm{Gini} = 2A = 2\left(\frac{1}{2} - (A + B + C + D + E + F)\right) = 2(\text{Área total} - \text{Rojo})\).

---

## 5. PIB Nominal, PIB Real, Tasas de Crecimiento, Deflactor vs. INPC
**Archivo:** `apuntesitos1.jpeg`
**Bloques asignados:** Examen `E5`–`E6` · Macroeconomía `G`

- **Definiciones y fórmulas:**
  - \(\mathrm{PIB\ nominal}_t\): valor de la producción a precios de mercado de los bienes y servicios producidos en un territorio en un periodo determinado \(\implies \sum_i q_{it} \times p_{it}\).
  - \(\mathrm{PIB\ real}_t\): valor de la producción a precios de mercado en el año base \(\implies \sum_i q_{it} \times p_{i0}\), destacando que \(q_{it}\) refleja *"producir más, lo único que sirve"* y \(p_{i0}\) congela el precio en el año base (`año base = 0`).
- **Dos expresiones equivalentes de la tasa de crecimiento:**
  - \(\text{Tasa de crecimiento} = \frac{\mathrm{PIB}_t - \mathrm{PIB}_{t-1}}{\mathrm{PIB}_{t-1}} \times 100 = \left(\frac{\mathrm{PIB}_t}{\mathrm{PIB}_{t-1}} - 1\right) \times 100\%\).
- **Deflactor vs. INPC:**
  - Deflactor = índice de precios de toda la economía (`Base, 2018 = 100` en México; \(D_t = 100\) en año base); inflación = \(\frac{D_t - D_{t-1}}{D_{t-1}} \times 100\%\).
  - **INPC:** *"mides inflación del precio, sin producción"* (mide variación de precios al consumidor sobre canasta fija, sin variar cantidades producidas).
