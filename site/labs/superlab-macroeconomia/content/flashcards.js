/**
 * superlab-macroeconomia/content/flashcards.js
 * 16 Flashcards de recuperacion activa para Macroeconomia (4 por bloque G-J).
 */

export const FLASHCARDS_MACRO = [
  // Bloque G
  {
    id: 'mfc-g1', blockId: 'G', tag: 'PIB y Transferencias',
    front: '¿Las pensiones del gobierno y la compra de una casa construida en 1998 forman parte del PIB de este año?',
    back: '<strong>No.</strong> Las pensiones son <strong>transferencias</strong> (no hay producción a cambio; cuentan cuando el pensionado consume en \\(C\\)). Una casa usada ya se contabilizó en 1998; solo cuenta la comisión del corredor inmobiliario.',
    trap: 'Confundir gasto presupuestal con el componente \\(G\\) del PIB, o inversión financiera (acciones) con inversión productiva \\(I\\).',
  },
  {
    id: 'mfc-g2', blockId: 'G', tag: 'Stocks vs. Flujos',
    front: 'Clasifica en <strong>stock</strong> o <strong>flujo</strong>: (a) PIB, (b) deuda pública, (c) déficit fiscal anual, (d) riqueza de una familia.',
    back: '<strong>Flujos</strong> (por unidad de tiempo): PIB y déficit fiscal anual. <strong>Stocks</strong> (en un punto del tiempo): deuda pública acumulada y riqueza familiar.',
    trap: 'Trampa explícita de la p. 9 de tu Syllabus: el déficit es el flujo que hace crecer el stock de deuda.',
  },
  {
    id: 'mfc-g3', blockId: 'G', tag: 'INPC vs. Deflactor',
    front: '¿Por qué el INPC tiende a <strong>sobreestimar</strong> el aumento del costo de vida, y qué ocurre si sube el precio del petróleo importado?',
    back: 'Por tres sesgos de canasta fija: <strong>sustitución</strong>, <strong>nuevos bienes</strong> y <strong>mejoras de calidad no medidas</strong>. Si sube petróleo importado, sube más el <strong>INPC</strong> (incluye consumo importado) que el deflactor (solo producción nacional).',
    trap: 'Nunca digas que el sesgo de sustitución <em>subestima</em> la inflación: la sobreestima.',
  },
  {
    id: 'mfc-g4', blockId: 'G', tag: 'Ecuación de Fisher',
    front: 'Si un bono paga \\(i = 9\\%\\) nominal y la inflación resulta \\(\\pi = 4\\%\\), ¿cuál es la tasa real aproximada y cuál la exacta?',
    back: 'Aproximada: \\(r \\approx i - \\pi = 5\\%\\). Exacta: \\(r = \\frac{1.09}{1.04} - 1 \\approx 4.81\\%\\).',
    trap: 'Con inflación alta (ej. 30%), la aproximación \\(i - \\pi\\) pierde precisión; usa siempre la fórmula exacta.',
  },
  // Bloque H
  {
    id: 'mfc-h1', blockId: 'H', tag: 'Crecimiento y Convergencia',
    front: '¿Un aumento permanente en la tasa de ahorro acelera la <strong>tasa de crecimiento</strong> del PIB para siempre?',
    back: '<strong>No.</strong> Por los <strong>rendimientos decrecientes del capital</strong>, más ahorro eleva el crecimiento solo <em>temporalmente</em>, pero deja un <strong>nivel</strong> de productividad e ingreso permanentemente más alto.',
    trap: 'Ese mismo mecanismo explica el <em>efecto convergencia</em> entre países pobres y ricos.',
  },
  {
    id: 'mfc-h2', blockId: 'H', tag: 'Fondos Prestables',
    front: '¿Cómo afecta un <strong>déficit público</strong> al mercado de fondos prestables en economía cerrada?',
    back: 'Reduce el ahorro público y desplaza la <strong>oferta de fondos prestables a la izquierda</strong> → sube la tasa de interés real \\(r\\) → cae la inversión privada \\(I\\) (<strong>efecto desplazamiento / <em>crowding out</em></strong>).',
    trap: 'Un déficit NO reduce la tasa de interés; la eleva.',
  },
  {
    id: 'mfc-h3', blockId: 'H', tag: 'Trabajadores Desalentados',
    front: 'Si miles de personas sin empleo dejan de buscar trabajo por desaliento, ¿sube o baja la tasa oficial de desempleo?',
    back: '<strong>Baja.</strong> Al dejar de buscar, salen de la fuerza laboral (PEA) — tanto del numerador como del denominador — haciendo caer la tasa aunque nadie haya conseguido trabajo.',
    trap: 'Por eso hay que mirar también la <em>tasa de participación</em> y la <em>subocupación/informalidad</em> en la ENOE.',
  },
  {
    id: 'mfc-h4', blockId: 'H', tag: 'Tipos de Desempleo',
    front: 'Distingue desempleo <strong>friccional</strong>, <strong>estructural</strong> y <strong>cíclico</strong>.',
    back: '<strong>Friccional:</strong> tiempo de búsqueda y emparejamiento. <strong>Estructural:</strong> salario por encima del equilibrio (salario mínimo, sindicatos, salarios de eficiencia). <strong>Cíclico:</strong> desviación de corto plazo por recesiones.',
    trap: 'Los salarios de eficiencia generan desempleo estructural porque las firmas pagan arriba del equilibrio para elevar productividad y reducir rotación.',
  },
  // Bloque I
  {
    id: 'mfc-i1', blockId: 'I', tag: 'Multiplicador Bancario',
    front: 'Con un coeficiente de reservas \\(R = 10\\%\\), Banxico compra bonos por $100 millones. ¿Cuánto puede crecer como máximo la oferta monetaria?',
    back: 'Multiplicador \\(m = 1/0.10 = 10 \\Rightarrow \\Delta M_{\\max} = 10 \\times 100 = \\$1,000\\) millones (suponiendo que el público no retiene efectivo y los bancos no guardan reservas excedentes).',
    trap: 'Si Banxico <em>vende</em> bonos, el efecto es exactamente el inverso: contrae la oferta monetaria.',
  },
  {
    id: 'mfc-i2', blockId: 'I', tag: 'Teoría Cuantitativa',
    front: 'Según \\(M \\cdot V = P \\cdot Y\\), si \\(M\\) crece 10%, \\(V\\) es constante y el PIB real \\(Y\\) crece 3%, ¿cuál es la inflación aproximada?',
    back: '\\(\\%\\Delta P \\approx \\%\\Delta M + \\%\\Delta V - \\%\\Delta Y = 10 + 0 - 3 = 7\\%\\).',
    trap: 'Neutralidad monetaria: en el largo plazo, cambiar \\(M\\) afecta variables nominales (\\(P\\)), no el PIB real \\(Y\\).',
  },
  {
    id: 'mfc-i3', blockId: 'I', tag: 'Inflación Inesperada',
    front: '¿A quién beneficia una inflación <strong>mayor a la esperada</strong> en un préstamo a tasa nominal fija: al deudor o al acreedor?',
    back: 'Beneficia al <strong>deudor</strong> y perjudica al acreedor: la tasa real efectivamente pagada (\\(i - \\pi\\)) resulta menor a la pactada porque el deudor devuelve pesos con menor poder adquisitivo.',
    trap: 'Ojo: si la inflación era <em>esperada</em>, ya se habría incorporado en una tasa nominal \\(i\\) más alta (Efecto Fisher).',
  },
  {
    id: 'mfc-i4', blockId: 'I', tag: 'Mandato Banxico',
    front: '¿Cuál es el mandato constitucional prioritario del Banco de México y su meta puntual de inflación?',
    back: 'Preservar el poder adquisitivo de la moneda nacional (estabilidad de precios) con autonomía operativa; su meta permanente es una inflación anual de <strong>3% ± 1 punto porcentual</strong>.',
    trap: 'A diferencia de la Fed (mandato dual empleo + precios), Banxico tiene mandato prioritario de estabilidad de precios.',
  },
  // Bloque J
  {
    id: 'mfc-j1', blockId: 'J', tag: 'Economía Abierta',
    front: 'Si se <strong>aprecia</strong> el tipo de cambio real del peso (\\(\\varepsilon = e \\cdot P / P^*\\) sube), ¿qué pasa con las exportaciones netas de México?',
    back: 'Los bienes mexicanos se vuelven relativamente más caros frente a los extranjeros → caen las exportaciones, suben las importaciones y <strong>disminuye \\(XN\\)</strong>.',
    trap: 'Recuerda la identidad contable fundamental: \\(XN = S - I = \\text{Salida Neta de Capitales}\\).',
  },
  {
    id: 'mfc-j2', blockId: 'J', tag: 'Pendiente de la DA',
    front: '¿Por qué la curva de <strong>Demanda Agregada (DA)</strong> tiene pendiente negativa?',
    back: 'Por tres mecanismos macro al bajar \\(P\\): <strong>efecto riqueza</strong> (sube valor real del dinero → ↑\\(C\\)), <strong>efecto tasa de interés</strong> (↓\\(i\\) → ↑\\(I\\)) y <strong>efecto tipo de cambio</strong> (depreciación → ↑\\(XN\\)).',
    trap: 'NUNCA digas "porque la gente sustituye un bien caro por otro barato": eso es microeconomía, no DA.',
  },
  {
    id: 'mfc-j3', blockId: 'J', tag: 'Estanflación y Ajuste LP',
    front: '¿Qué choque provoca <strong>estanflación</strong> en OA–DA y cómo se corrige la economía en el largo plazo sin intervención?',
    back: 'Un <strong>choque adverso de oferta</strong> (\\(OACP\\) ← izquierda: ↑\\(P\\), ↓\\(Y\\)). Sin intervención, el alto desempleo presiona a la baja salarios y expectativas de precios hasta que la \\(OACP\\) regresa a \\(Y_{\\text{nat}}\\).',
    trap: 'En un choque adverso de oferta, el banco central enfrenta un dilema real entre inflación y recesión.',
  },
  {
    id: 'mfc-j4', blockId: 'J', tag: 'Multiplicador vs. Crowding Out',
    front: 'Si \\(\\mathrm{PMgC} = 0.75\\) y el gobierno sube \\(G\\) en 50, ¿cuánto se desplaza la DA por el multiplicador puro? ¿Por qué el desplazamiento final suele ser menor?',
    back: 'Multiplicador \\(k = \\frac{1}{1 - 0.75} = 4 \\Rightarrow \\Delta DA = 200\\). El desplazamiento real suele ser menor por el <strong>efecto desplazamiento</strong>: ↑\\(Y\\) → ↑demanda de dinero → ↑\\(i\\) → ↓\\(I\\).',
    trap: 'El <em>crowding out</em> reduce el tamaño del desplazamiento de la DA respecto al multiplicador puro.',
  },
  // Refuerzo de apuntes PIB / Deflactor Base 2018 = 100 / INPC
  {
    id: 'mfc-g5', blockId: 'G', tag: 'Apuntes · PIB Real vs. Crecimiento',
    front: '¿Por qué el apunte dice que en \\(\\mathrm{PIB}_R = \\sum q_{it}p_{i0}\\) el componente \\(q_{it}\\) es «lo único que sirve» y cuáles son las dos formas equivalentes de calcular la tasa de crecimiento?',
    back: 'Porque congelar precios en el año base (\\(p_{i0}\\)) aísla el cambio en <strong>cantidades físicas producidas</strong> (bienestar/producción real), evitando ilusión por inflación. Las dos formas equivalentes son \\(\\frac{\\mathrm{PIB}_t - \\mathrm{PIB}_{t-1}}{\\mathrm{PIB}_{t-1}}\\times 100\\) y \\((\\frac{\\mathrm{PIB}_t}{\\mathrm{PIB}_{t-1}} - 1)\\times 100\\%\\).',
    trap: 'Si \\(\\mathrm{PIB}_R\\) pasó de 1,000 a 1,050, ambos métodos dan 5%: \\((1,050/1,000 - 1)\\times 100 = 5\\%\\).',
  },
  {
    id: 'mfc-g6', blockId: 'G', tag: 'Apuntes · Deflactor 2018=100 vs. INPC',
    front: '¿Cuánto vale el Deflactor del PIB en el año base (<code>Base, 2018 = 100</code>) y qué significa la nota «INPC: mides inflación del precio, sin producción»?',
    back: 'El Deflactor del PIB es el índice de precios de <strong>toda la economía</strong> y en el año base siempre vale <strong>100</strong>; su inflación se mide con \\(\\frac{D_t - D_{t-1}}{D_{t-1}}\\times 100\\%\\). En cambio, el <strong>INPC</strong> evalúa solo precios de una canasta fija de consumo sin cambios en cantidades producidas.',
    trap: 'Un bien que subió de precio pero no fue producido en México este trimestre aparece en el INPC si está en la canasta familiar, pero no en el Deflactor.',
  },
];
