/**
 * superlab-macroeconomia/content/bloques-teoria.js
 * 100% alineado a Syllabus_Otono_2026 (Bloques G-J, Sesiones 21-30), Mankiw Caps. 23-34 y CORE 2.0 Macro.
 */

export const MACRO_BLOCKS = [
  { id: 'G', short: 'Bloque G · Datos Macro', label: 'Bloque G · PIB, Valor Añadido, INPC y Fisher', color: '#22d3ee' },
  { id: 'H', short: 'Bloque H · Largo Plazo', label: 'Bloque H · Crecimiento, Fondos Prestables y Desempleo', color: '#34d399' },
  { id: 'I', short: 'Bloque I · Dinero y Precios', label: 'Bloque I · Banxico, Multiplicador e Inflación', color: '#fbbf24' },
  { id: 'J', short: 'Bloque J · Abierta y OA–DA', label: 'Bloque J · Tipo de Cambio, OA–DA y Estabilización', color: '#fb7185' },
];

export const TEORIA_MACRO = [
  {
    blockId: 'G',
    color: '#22d3ee',
    sessions: 'Sesiones 21–22',
    tags: ['Sesiones 21–22', 'Mankiw Caps. 23–24', 'CORE Macro §3 y §4'],
    title: 'Medición del producto (PIB) y del costo de vida (INPC)',
    coreIdea:
      '<strong>Regla de oro del Syllabus:</strong> distingue siempre <em>nominal vs. real</em> (a precios constantes del año base) y <em>stocks vs. flujos</em> (PIB e ingreso son flujos por periodo; capital, riqueza y deuda son stocks en un instante).',
    points: [
      '<strong>Tres formas equivalentes de medir el PIB:</strong> (1) Gasto \\(Y = C + I + G + (X - M)\\), (2) Valor añadido \\(\\sum(\\text{Ventas} - \\text{Insumos intermedios})\\) y (3) Ingreso. <em>Cuidado:</em> transferencias (pensiones) NO son \\(G\\); acciones o casas usadas NO son \\(I\\).',
      '<strong>Deflactor (Paasche) vs. INPC (Laspeyres):</strong> el deflactor usa cantidades corrientes \\(q_{it}\\) de <em>todo lo producido internamente</em>; el INPC fija cantidades base \\(q_{i0}\\) de consumo (incluye importados) y se descompone por ponderadores de gasto. En boletines mensuales, la inflación anual es <em>compuesta</em> (\\(\\prod(1+m_k)-1\\)), nunca suma simple.',
      '<strong>Cociente exacto, Salario real, UMA y Fisher:</strong> para pasar de crecimiento nominal y deflactor a crecimiento real divide siempre por cociente (\\(\\frac{1+g_{\\text{nom}}}{1+\\pi}-1\\)), nunca restes tasas grandes. \\(W_{\\text{real}} = W_{\\text{nom}} / (\\mathrm{INPC}/100)\\); \\(r = \\frac{1 + i}{1 + \\pi} - 1 \\approx i - \\pi\\).',
    ],
    formulaRole: 'Identidad del PIB, Deflactor del PIB, inflación y Ecuación de Fisher',
    formulaTex: '$$Y = C + I + G + (X - M) \\qquad D_t = 100\\frac{\\mathrm{PIB}_N}{\\mathrm{PIB}_R} \\qquad 1 + r = \\frac{1 + i}{1 + \\pi}$$',
    formulas: [
      {
        name: 'Identidad contable del PIB por gasto',
        when: 'Para clasificar cualquier gasto nacional o descomponer el crecimiento del producto',
        tex: '$$Y = C + I + G + (X - M)$$',
        mathLang:
          'El producto total \\(Y\\) equivale a consumo privado (\\(C\\)) más inversión física en bienes nuevos e inventarios (\\(I\\)) más compras de bienes/servicios del gobierno (\\(G\\)) más exportaciones netas (\\(X - M\\)).',
        example:
          'Si \\(C = 680\\), \\(I = 230\\), \\(G = 110\\), \\(X = 350\\) y \\(M = 370\\), entonces \\(XN = -20\\) y \\(Y = 680 + 230 + 110 - 20 = 1,000\\).',
      },
      {
        name: 'Deflactor del PIB e inflación anual',
        when: 'Para separar cuánto del crecimiento nominal fue producción real y cuánto fueron precios',
        tex: '$$\\begin{gathered} D_t = 100 \\cdot \\frac{\\mathrm{PIB}_{\\text{nom}, t}}{\\mathrm{PIB}_{\\text{real}, t}} \\\\[6pt] \\pi_t = \\frac{D_t - D_{t-1}}{D_{t-1}} \\times 100 \\end{gathered}$$',
        mathLang:
          'El deflactor \\(D_t\\) compara el valor de la producción actual a precios corrientes contra la misma producción valuada a precios del año base (\\(D_{\\text{base}} = 100\\)).',
        example:
          'Si \\(\\mathrm{PIB}_N = 1,320\\) y \\(\\mathrm{PIB}_R = 1,100\\), entonces \\(D_t = 100 \\times (1320/1100) = 120\\). Frente al año base (100), la inflación acumulada de precios internos fue de \\(20\\%\\).',
      },
      {
        name: 'Ecuación exacta de Fisher (tasa real vs. nominal)',
        when: 'Para calcular el rendimiento real de CETES, créditos o crecimiento real salarial',
        tex: '$$r = \\frac{1 + i}{1 + \\pi} - 1 \\approx i - \\pi$$',
        mathLang:
          'Descuenta el crecimiento porcentual del nivel de precios (\\(\\pi\\)) de la tasa nominal observada (\\(i\\)). La aproximación \\(i - \\pi\\) funciona bien con inflación baja, pero con inflación alta usa siempre la exacta.',
        example:
          'Si un CETE paga \\(i = 10\\%\\) y la inflación anual es \\(\\pi = 4.5\\%\\), el rendimiento real exacto es \\((1.10 / 1.045) - 1 = 5.26\\%\\) (aprox. \\(5.5\\%\\)).',
      },
    ],
    combinationNote:
      '<strong>Cadena de examen (Tarea 7 + Autoevaluación 19):</strong> (1) Calcula \\(\\mathrm{PIB}_{\\text{nom}}\\) y \\(\\mathrm{PIB}_{\\text{real}}\\) (Paasche) y pasa de nominal a real <strong>dividiendo por el deflactor/100</strong> (nunca restando porcentajes grandes); (2) calcula el INPC (Laspeyres), su inflación compuesta mensual si aplica y la contribución por ponderador; (3) introduce \\(\\pi_t\\) en Fisher para hallar \\(r\\) o deflacta ingresos (y recuerda la UMA anual).',
    pluralNote:
      '<strong>CORE Macro §3.3 &amp; Stantcheva (Vídeo U4):</strong> el PIB mide producción de mercado, no trabajo doméstico no remunerado, deterioro ambiental ni distribución. Además, los hogares experimentan aversión a la inflación cuando sus salarios nominales se ajustan más lento que los precios.',
    coreLink: { label: 'CORE 2.0 Macro · Unidades 3 y 4', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'oadas',
    visual: {
      image: './assets/fig-macro-pib.jpg',
      photoBadge: 'INEGI — Valor añadido',
      photoTitle: 'Productividad, capital físico y PIB real',
      photoCaption: 'La manufactura avanzada eleva el valor añadido por hora trabajada y sostiene el crecimiento real.',
      chart: 'inegi-pib-comp',
    },
  },
  {
    blockId: 'H',
    color: '#34d399',
    sessions: 'Sesiones 23–25',
    tags: ['Sesiones 23–25', 'Mankiw Caps. 25, 26, 28', 'CORE §1, §6 y §9', 'Esquivel & Ros'],
    title: 'Crecimiento, ahorro e inversión, y desempleo/informalidad en México',
    coreIdea:
      'El nivel de vida de largo plazo depende de la <strong>productividad</strong>. Un mayor ahorro eleva el nivel de ingreso pero solo acelera el crecimiento temporalmente (rendimientos decrecientes del capital). Un déficit fiscal contrae el ahorro nacional y desplaza inversión privada (<em>crowding out</em>).',
    points: [
      '<strong>Productividad y convergencia:</strong> \\(Y/L = A\\,f(K/L, H/L, N/L)\\). Por rendimientos decrecientes del capital, países pobres con buenas instituciones pueden crecer más rápido al acumular capital (efecto convergencia). Regla del 70: \\(t_{\\text{dup}} \\approx 70/g\\).',
      '<strong>Mercado de fondos prestables (economía cerrada):</strong> \\(S = S_{\\text{priv}} + S_{\\text{pub}} = I\\). Un déficit público (\\(G > T\\)) desplaza la oferta de fondos a la izquierda → sube \\(r\\) → cae \\(I\\).',
      '<strong>Desempleo e informalidad (ENOE · INEGI):</strong> \\(u = \\frac{\\text{Desocupados}}{\\text{PEA}}\\). Los trabajadores <em>desalentados</em> salen de la PEA y hacen bajar la tasa de desempleo aunque el mercado empeore. En México, la baja tasa abierta (~3%) coexiste con ~55% de informalidad laboral.',
    ],
    formulaRole: 'Productividad por trabajador, ahorro nacional y tasas laborales ENOE',
    formulaTex: '$$S = (Y - T - C) + (T - G) = I \\qquad u = \\frac{\\text{Desocupados}}{\\text{Ocupados} + \\text{Desocupados}}$$',
    formulas: [
      {
        name: 'Ahorro nacional e identidad ahorro–inversión (economía cerrada)',
        when: 'Para analizar déficit fiscal y efecto desplazamiento (crowding out)',
        tex: '$$S = \\underbrace{(Y - T - C)}_{S_{\\text{priv}}} + \\underbrace{(T - G)}_{S_{\\text{pub}}} = I$$',
        mathLang:
          'Despejando \\(I = Y - C - G\\) y sumando/restando impuestos \\(T\\), el ahorro total es la suma del ahorro de hogares/empresas más el balance fiscal del gobierno.',
        example:
          'Con \\(Y = 1,000\\), \\(C = 680\\), \\(T = 180\\) y \\(G = 210\\): \\(S_{\\text{priv}} = 140\\), \\(S_{\\text{pub}} = -30\\) (déficit), por lo que \\(S = I = 110\\).',
      },
      {
        name: 'Tasa de desocupación y tasa de participación laboral (ENOE)',
        when: 'Para calcular indicadores de empleo sin confundir PEA con población total',
        tex: '$$\\begin{gathered} u = \\frac{U}{E + U} \\times 100 \\\\[6pt] \\mathrm{TPL} = \\frac{E + U}{\\text{Pob. 15+}} \\times 100 \\end{gathered}$$',
        mathLang:
          'El denominador de la tasa de desempleo \\(u\\) es únicamente la Población Económicamente Activa (\\(\\mathrm{PEA} = E + U\\)), <em>no</em> toda la población en edad de trabajar.',
        example:
          'Con \\(E = 58.4\\) millones ocupados y \\(U = 1.6\\) millones buscando empleo, \\(\\mathrm{PEA} = 60\\) millones y \\(u = (1.6 / 60)\\times 100 = 2.67\\%\\). Si 0.5 millones se desalientan y dejan de buscar, \\(u\\) cae a \\(1.85\\%\\) aunque no se creó ni un empleo.',
      },
      {
        name: 'Función de productividad agregada por trabajador',
        when: 'Para explicar por qué divergen los ingresos per cápita en el largo plazo',
        tex: '$$\\frac{Y}{L} = A \\cdot f\\!\\left(\\frac{K}{L},\\; \\frac{H}{L},\\; \\frac{N}{L}\\right)$$',
        mathLang:
          'El producto por trabajador depende de tecnología/instituciones (\\(A\\)), capital físico por trabajador (\\(K/L\\)), capital humano (\\(H/L\\)) y recursos naturales (\\(N/L\\)), con rendimientos decrecientes en \\(K/L\\).',
        example:
          'Duplicar únicamente maquinaria \\(K/L\\) sin mejorar \\(H/L\\) ni \\(A\\) rinde menos que el doble de producto; el crecimiento sostenido exige progreso tecnológico \\(A\\).',
      },
    ],
    combinationNote:
      '<strong>Conexión clave de largo plazo:</strong> un déficit público persistente reduce \\(S_{\\text{pub}} = T - G\\) → cae el ahorro nacional \\(S\\) → sube \\(r\\) en fondos prestables → cae la inversión \\(I\\) → se frena la acumulación futura de capital \\(K/L\\) y el crecimiento de \\(Y/L\\).',
    pluralNote:
      '<strong>Esquivel (2010), Ros Bosch (2013) &amp; La Porta-Shleifer (2014):</strong> el lento crecimiento mexicano ("estancamiento estabilizador") se debate entre baja inversión pública/crédito bancario estrecho (Hernández Trillo y Villagómez) y dualidad productiva entre empresas formales e informales.',
    coreLink: { label: 'CORE 2.0 Macro · Unidades 1, 6 y 9', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'loanable',
    visual: { chart: 'inegi-enoe-informal' },
  },
  {
    blockId: 'I',
    color: '#fbbf24',
    sessions: 'Sesiones 26–27',
    tags: ['Sesiones 26–27', 'Mankiw Caps. 29–30', 'CORE §4 y §6', 'Banxico'],
    title: 'Sistema monetario, Banco de México e inflación en el largo plazo',
    coreIdea:
      'Los bancos multiplican depósitos mediante reservas fraccionarias (\\(m = 1/R\\)), mientras el banco central controla la base monetaria y la tasa objetivo. En el largo plazo, imprimir dinero más rápido que la producción genera inflación sin elevar el PIB real (<strong>neutralidad monetaria</strong>).',
    points: [
      '<strong>Operaciones de mercado abierto (OMA):</strong> cuando Banxico <em>compra</em> bonos inyecta liquidez (↑ oferta monetaria, ↓ tasa); cuando <em>vende</em> bonos retira liquidez (↓ oferta monetaria, ↑ tasa).',
      '<strong>Teoría cuantitativa del dinero:</strong> \\(M \\cdot V = P \\cdot Y \\Rightarrow \\%\\Delta M + \\%\\Delta V \\approx \\%\\Delta P + \\%\\Delta Y\\). Con \\(V\\) estable y \\(Y\\) determinado por factores reales, la inflación de largo plazo sigue al crecimiento de \\(M\\).',
      '<strong>Inflación esperada vs. inesperada:</strong> una inflación <em>mayor a la esperada</em> reduce la tasa real ex post (\\(i - \\pi\\)) y redistribuye riqueza de acreedores a deudores.',
    ],
    formulaRole: 'Multiplicador monetario simple, ecuación cuantitativa e inflación LP',
    formulaTex: '$$m = \\frac{1}{R} \\qquad M \\cdot V = P \\cdot Y \\qquad \\pi \\approx \\%\\Delta M - \\%\\Delta Y$$',
    formulas: [
      {
        name: 'Multiplicador monetario simple (reservas fraccionarias)',
        when: 'Para calcular la expansión máxima de depósitos tras una OMA de Banxico',
        tex: '$$\\begin{gathered} m = \\frac{1}{R} \\\\[6pt] \\Delta M_{\\max} = \\frac{1}{R} \\cdot \\Delta B \\end{gathered}$$',
        mathLang:
          'Si los bancos guardan una fracción \\(R\\) de cada depósito como reserva y prestan \\(1 - R\\), la serie geométrica \\(1 + (1-R) + (1-R)^2 + \\dots\\) converge exactamente a \\(1/R\\).',
        example:
          'Si \\(R = 10\\% = 0.10\\), el multiplicador es \\(m = 10\\). Cuando Banxico compra \\(\\$20\\) millones en bonos, la oferta monetaria puede expandirse hasta \\(10 \\times 20 = \\$200\\) millones.',
      },
      {
        name: 'Ecuación cuantitativa del dinero (en niveles y tasas)',
        when: 'Para conectar crecimiento monetario con inflación de largo plazo',
        tex: '$$\\begin{gathered} M \\cdot V = P \\cdot Y \\\\[6pt] \\pi \\approx \\%\\Delta M + \\%\\Delta V - \\%\\Delta Y \\end{gathered}$$',
        mathLang:
          'El dinero circulante (\\(M\\)) por su velocidad de rotación (\\(V\\)) equivale al PIB nominal (\\(P \\cdot Y\\)). En tasas de crecimiento, el producto se convierte en suma.',
        example:
          'Si \\(V\\) es constante (\\(\\%\\Delta V = 0\\)), el PIB real crece \\(2.5\\%\\) y la oferta monetaria crece \\(8.5\\%\\), la inflación tendencial de largo plazo converge a \\(\\pi \\approx 8.5\\% - 2.5\\% = 6.0\\%\\).',
      },
    ],
    combinationNote:
      '<strong>Doble puente (Corto Plazo → Largo Plazo):</strong> usa primero \\(\\Delta M = (1/R)\\Delta B\\) para ver cuánto se desplaza la oferta monetaria y cómo cambia la tasa objetivo \\(i\\); después inserta \\(\\%\\Delta M\\) en la ecuación cuantitativa para proyectar el efecto sobre \\(\\pi\\), y con Fisher revisa el impacto sobre la tasa real \\(r\\).',
    pluralNote:
      '<strong>CORE §4.4–4.10 (Isabella Weber) &amp; Banxico Educa:</strong> en el corto plazo los choques de oferta, los márgenes empresariales ("inflación de vendedores") y el anclaje de expectativas son clave; por eso Banxico opera con meta explícita de inflación (\\(3\\% \\pm 1\\) pp).',
    coreLink: { label: 'CORE 2.0 Macro · Unidades 4 y 6', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'money',
    visual: {
      image: './assets/fig-macro-banxico.jpg',
      photoBadge: 'Banxico — Ancla monetaria',
      photoTitle: 'Autonomía institucional y meta de inflación',
      photoCaption: 'La credibilidad del banco central ancla expectativas y reduce el costo real de desinflar la economía.',
      chart: 'banxico-inflacion-tasa',
    },
  },
  {
    blockId: 'J',
    color: '#fb7185',
    sessions: 'Sesiones 28–30',
    tags: ['Sesiones 28–30', 'Mankiw Caps. 31, 33–34', 'CORE §3, §5 y §7'],
    title: 'Macroeconomía abierta, modelo OA–DA y política de estabilización',
    coreIdea:
      'En el corto plazo los precios y salarios son rígidos, por lo que choques de demanda o de oferta desplazan el PIB lejos de su nivel natural. Las políticas fiscal y monetaria pueden estabilizar el ciclo, pero enfrentan el <strong>efecto desplazamiento</strong> y el dilema de la <strong>estanflación</strong>.',
    points: [
      '<strong>Economía abierta y tipo de cambio real:</strong> \\(XN = S - I = \\mathrm{SNC}\\). Tipo de cambio real \\(\\varepsilon = e \\cdot P / P^*\\): una apreciación real encarece los bienes mexicanos y reduce \\(XN\\).',
      '<strong>Por qué la DA tiene pendiente negativa:</strong> por efecto riqueza, efecto tasa de interés y efecto tipo de cambio (¡nunca por sustitución micro entre dos bienes!). La \\(OALP\\) es vertical en \\(Y_{\\text{nat}}\\).',
      '<strong>Choque adverso de oferta (estanflación) vs. estabilización:</strong> \\(OACP\\) ← sube \\(P\\) y baja \\(Y\\). En política fiscal, el multiplicador keynesiano \\(k = 1/(1 - PMgC)\\) amplifica \\(\\Delta G\\), mientras el <em>crowding out</em> lo amortigua.',
    ],
    formulaRole: 'Tipo de cambio real, identidad abierta y multiplicador keynesiano',
    formulaTex: '$$\\varepsilon = \\frac{e \\cdot P}{P^*} \\qquad \\mathrm{XN} = S - I \\qquad k = \\frac{1}{1 - \\mathrm{PMgC}}$$',
    formulas: [
      {
        name: 'Tipo de cambio real (competitividad externa)',
        when: 'Para saber si los bienes mexicanos se encarecen o abaratan frente al exterior',
        tex: '$$\\varepsilon = \\frac{e \\cdot P}{P^*}$$',
        mathLang:
          'Multiplica el tipo de cambio nominal \\(e\\) (moneda extranjera por 1 peso) por la razón entre precios locales \\(P\\) y precios externos \\(P^*\\). Si \\(\\varepsilon\\) sube, hay apreciación real y caen las exportaciones netas.',
        example:
          'Si un café cuesta \\(P = \\$90\\) MXN en CDMX, \\(P^* = \\$5\\) USD en EE. UU. y el tipo es 18 MXN/USD (\\(e = 1/18\\)), entonces \\(\\varepsilon = \\frac{(1/18)\\cdot 90}{5} = 1.0\\) (Paridad PPA exacta).',
      },
      {
        name: 'Identidad ahorro–inversión en economía abierta',
        when: 'Para vincular déficit comercial con flujos internacionales de capital',
        tex: '$$\\begin{gathered} S = I + \\mathrm{SNC} \\\\[6pt] \\mathrm{SNC} = \\mathrm{XN} \\end{gathered}$$',
        mathLang:
          'El ahorro nacional financia inversión doméstica (\\(I\\)) más la salida neta de capitales (\\(\\mathrm{SNC}\\)). Si un país importa más de lo que exporta (\\(\\mathrm{XN} < 0\\)), recibe entrada neta de capital extranjero.',
        example:
          'Si \\(S = 210\\) e \\(I = 230\\), entonces \\(\\mathrm{XN} = S - I = -20\\): la inversión excede al ahorro interno y se financia con entrada neta de capital externo por 20.',
      },
      {
        name: 'Multiplicador keynesiano del gasto público',
        when: 'Para medir cuánto desplaza la Demanda Agregada un aumento fiscal ΔG',
        tex: '$$\\begin{gathered} k = \\frac{1}{1 - \\mathrm{PMgC}} \\\\[6pt] \\Delta Y_{\\text{DA}} = k \\cdot \\Delta G \\end{gathered}$$',
        mathLang:
          'Cada peso adicional de gasto público se convierte en ingreso privado, del cual se consume una fracción \\(\\mathrm{PMgC}\\) en rondas sucesivas, amplificando el impulso inicial sobre la DA.',
        example:
          'Con \\(\\mathrm{PMgC} = 0.75\\), el multiplicador es \\(k = 1 / (1 - 0.75) = 4\\): un gasto \\(\\Delta G = \\$10\\)B desplaza la DA hasta en \\(\\$40\\)B antes de descontar el crowding out.',
      },
    ],
    combinationNote:
      '<strong>Análisis integral de política económica:</strong> ante un choque recesivo en OA–DA, cuantifica primero el impulso fiscal teórico con \\(k \\cdot \\Delta G\\); luego evalúa si el financiamiento eleva \\(r\\) (crowding out) y aprecia \\(\\varepsilon\\) (reduciendo \\(\\mathrm{XN}\\)), lo que atenúa el desplazamiento neto final de la DA.',
    pluralNote:
      '<strong>CORE Macro §5.7–5.8 (Keynes y el multiplicador):</strong> cuando las tasas de interés están cerca de cero o hay amplia capacidad ociosa en una recesión profunda, el efecto desplazamiento es pequeño y el multiplicador fiscal resulta mucho más potente.',
    coreLink: { label: 'CORE 2.0 Macro · Unidades 5 y 7', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'oadas',
    visual: {
      image: './assets/fig-macro-abierta.jpg',
      photoBadge: 'T-MEC — Economía abierta',
      photoTitle: 'Corredores exportadores y flujos de capital',
      photoCaption: 'En economía abierta, el tipo de cambio real conecta competitividad comercial con el balance ahorro–inversión.',
      chart: 'banxico-superpeso',
    },
  },
];
