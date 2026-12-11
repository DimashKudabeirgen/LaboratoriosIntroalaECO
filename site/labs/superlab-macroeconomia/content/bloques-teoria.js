/**
 * superlab-macroeconomia/content/bloques-teoria.js
 * 100% alineado a Syllabus_Otono_2026 (Bloques G-J, Sesiones 21-30),
 * Mankiw Caps. 23-26, 28-31, 33-35, CORE 2.0 Macro, Apuntes pags. 4-5 y Tarea 7.
 */

export const MACRO_BLOCKS = [
  { id: 'G', short: 'Bloque G · Datos Macro', label: 'Bloque G · PIB, Valor Añadido, INPC y Fisher', color: '#22d3ee', simId: 'oadas' },
  { id: 'H', short: 'Bloque H · Largo Plazo', label: 'Bloque H · Crecimiento, Fondos Prestables y Desempleo', color: '#34d399', simId: 'loanable' },
  { id: 'I', short: 'Bloque I · Dinero y Precios', label: 'Bloque I · Banxico, Multiplicador e Inflación', color: '#fbbf24', simId: 'money' },
  { id: 'J', short: 'Bloque J · Abierta y OA–DA', label: 'Bloque J · Tipo de Cambio, OA–DA y Estabilización', color: '#fb7185', simId: 'oadas' },
];

export const TEORIA_MACRO = [
  {
    blockId: 'G',
    color: '#22d3ee',
    sessions: 'Sesiones 21–22',
    tags: ['Sesiones 21–22', 'Mankiw Caps. 23–24', 'CORE Macro §3 y §4', 'Apuntes págs. 4–5 · Tarea 7'],
    title: 'Medición del producto (PIB) y del costo de vida (INPC)',
    coreIdea:
      '<strong>Regla de oro del Syllabus:</strong> distingue siempre <em>nominal vs. real</em> (a precios constantes del año base) y <em>stocks vs. flujos</em> (PIB e ingreso son flujos por periodo; capital, riqueza y deuda son stocks en un instante).',
    theoryModules: [
      {
        subtitle: '1. Flujo vs. acervo, PIB vs. PNB y los 3 enfoques equivalentes',
        source: 'Mankiw Cap. 23 · CORE §3.2–3.3 (Ampliación 3.3) · Apuntes pág. 4',
        body:
          '<p>El PIB es una variable de <strong>flujo</strong> (producción territorial durante un periodo), no un acervo; los salarios de mexicanos radicando en el extranjero cuentan en el <strong>PNB</strong>, no en el PIB. Equivale idénticamente por tres caminos: (1) Gasto \\(Y = C + I + G + (X - M)\\), (2) Valor Añadido \\(\\sum(\\text{Ventas}_i - \\text{Insumos}_i)\\) (evitando el doble conteo de insumos) y (3) Ingreso factorial.</p>' +
          '<p>Excluye transferencias públicas (pensiones), compraventa de bienes usados (salvo la comisión inmobiliaria corriente), transacciones financieras y trabajo doméstico no remunerado; sí suma acumulación de inventarios y vivienda nueva.</p>',
        keyTakeaway: 'El PIB real per cápita corrige inflación y población para comparar bienestar histórico, pero omite ocio, ecología y distribución.',
      },
      {
        subtitle: '2. PIB Nominal vs. Real, Deflactor (Paasche) y cociente exacto',
        source: 'Mankiw Cap. 23 · Apuntes pág. 5 · Tarea 7 P2e · Autoeval. 19',
        body:
          '<p>El PIB nominal valora producción a precios corrientes (\\(\\sum P_{it}q_{it}\\)); el PIB real fija precios base (\\(\\sum P_{i0}q_{it}\\)). El <strong>Deflactor del PIB</strong> (\\(100\\cdot\\mathrm{PIB}_N/\\mathrm{PIB}_R\\)) usa cantidades corrientes \\(q_{it}\\), siendo un <strong>Índice de Paasche</strong>.</p>' +
          '<p><strong>Cuidado en examen:</strong> para calcular crecimiento real desde \\(g_{\\text{nom}}\\) y \\(\\pi^{\\text{Def}}\\) divide por cociente exacto \\((1+g_{\\text{nom}})/(1+\\pi)-1\\), nunca restando porcentajes grandes (en Pan y Café daría −8.05% vs. exacto −6.94%).</p>',
        keyTakeaway: 'Si el PIB nominal sube 12% y el deflactor pasa de 100 a 112, el crecimiento real es exactamente 0%.',
      },
      {
        subtitle: '3. INPC (Laspeyres), 3 sesgos, ponderadores e inflación compuesta',
        source: 'Mankiw Cap. 24 · CORE §4.2–4.3 · Apuntes pág. 5 · Tarea 7 P3–P4',
        body:
          '<p>El INPC congela la canasta base \\(q_{i0}\\) (<strong>Índice de Laspeyres</strong>), por lo que sobreestima al costo de vida por tres sesgos: <em>sustitución</em>, <em>bienes nuevos</em> y <em>calidad</em>. Frente al Deflactor: bienes de consumo importados mueven al INPC; bienes de capital nacionales mueven al Deflactor.</p>' +
          '<p>En boletines mensuales del INEGI, la inflación anual es compuesta \\(\\prod(1+m_k)-1\\) (12 meses a 0.42% = 5.16%, no 5.04%) y cada bien aporta \\(w_{j,0}\\cdot\\pi_j\\) puntos porcentuales según su ponderador.</p>',
        keyTakeaway: 'El producto con mayor alza porcentual no siempre es el que más puntos porcentuales aporta si tiene bajo ponderador en el presupuesto.',
      },
      {
        subtitle: '4. Salario real, UMA, Ecuación de Fisher y aversión a la inflación',
        source: 'Apuntes pág. 4 · Mankiw Cap. 24 · Autoeval. 19 P5 · Stantcheva Vídeo U4',
        body:
          '<p>Para limpiar ilusiones nominales divide salario nominal entre \\(\\mathrm{INPC}/100\\). En México, multas, becas y obligaciones fiscales se indexan a la <strong>UMA</strong> (actualizada anualmente con inflación previa).</p>' +
          '<p>En créditos, la tasa real exacta es \\(r = \\frac{1+i}{1+\\pi} - 1\\). Como expone Stefanie Stantcheva (Vídeo U4), las familias sienten fuerte aversión a la inflación porque los salarios se ajustan con rezago frente a precios cotidianos.</p>',
        keyTakeaway: 'Con tasas nominales e inflaciones de dos dígitos usa siempre Fisher exacto, no r ≈ i − π.',
      },
    ],
    points: [
      '<strong>Tres enfoques equivalentes del PIB:</strong> Gasto \\(Y = C + I + G + (X - M)\\), Valor añadido \\(\\sum(\\text{Ventas} - \\text{Insumos})\\) e Ingreso. Pensiones y acciones financieras quedan fuera.',
      '<strong>Deflactor (Paasche) vs. INPC (Laspeyres):</strong> Deflactor usa cantidades corrientes \\(q_{it}\\) de producción interna; INPC fija cantidades base \\(q_{i0}\\) de consumo (incluye importados). Boletines mensuales se acumulan por producto compuesto.',
      '<strong>Cociente exacto, UMA y Fisher:</strong> para tasas de crecimiento real usa siempre \\(\\frac{1+g_{\\text{nom}}}{1+\\pi}-1\\); \\(W_{\\text{real}} = W_{\\text{nom}} / (\\mathrm{INPC}/100)\\); \\(r = \\frac{1 + i}{1 + \\pi} - 1\\).',
    ],
    graphGuide: {
      axes: 'Eje horizontal (\\(X\\)): años/meses. Eje vertical (\\(Y\\)): nivel del PIB nominal vs. real, o trayectoria del INPC/Deflactor (Base = 100).',
      curves: 'En el año base \\(\\mathrm{PIB}_N = \\mathrm{PIB}_R\\) y los índices valen 100. Con inflación positiva posterior, la línea nominal se despega hacia arriba de la línea real.',
      shifts: 'Cambiar el año base reescala verticalmente el PIB real sin alterar la tasa real entre años; un choque de petróleo importado salta solo la curva INPC.',
    },
    classNote:
      '<strong>De tus apuntes de clase (págs. 4–5 y apuntes PIB/INPC):</strong><br>' +
      '• <strong>Flujo y PNB:</strong> PIB = flujo; ingresos de mexicanos en el extranjero van al <strong>PNB</strong>. <strong>UMA</strong> se actualiza anual con inflación acumulada previa.<br>' +
      '• <strong>Pan (Año 1 base vs. Año 2):</strong> \\(\\$3\\times 100=300\\) → \\(\\$3.30\\times 110=363\\), \\(\\mathrm{PIB}_R=330\\) (+10%), \\(D_2=(363/330)\\times 100=110\\).<br>' +
      '• <strong>Alerta canasta INPC y Paasche:</strong> en pág. 5 el denominador de Paasche usa \\(q_{it}\\) (no \\(q_{i0}\\)) y en la canasta Laspeyres el renglón Transporte son <strong>40</strong> viajes ($10→$11 = $400→$440), sumando $1,480 → $1,600.<br>' +
      '• <strong>De los nuevos apuntes (PIB real vs. INPC):</strong> en \\(\\mathrm{PIB}_R = \\sum q_{it}p_{i0}\\), \\(q_{it}\\) mide <em>«producir más, lo único que sirve»</em> y \\(p_{i0}\\) fija el año base (= 0). Tasa de crecimiento equivalente: \\(\\frac{\\mathrm{PIB}_t - \\mathrm{PIB}_{t-1}}{\\mathrm{PIB}_{t-1}}\\times 100 = (\\frac{\\mathrm{PIB}_t}{\\mathrm{PIB}_{t-1}}-1)\\times 100\\%\\). El <strong>Deflactor</strong> cubre toda la economía y vale siempre <strong>100 en el año base</strong> (INEGI <code>Base 2018 = 100</code>); el <strong>INPC</strong> <em>«mide inflación del precio, sin producción»</em>.',
    formulaRole: 'Identidad PIB, Valor Añadido, Paasche/Laspeyres, Cociente y Fisher',
    formulaTex: '$$Y = C + I + G + (X - M) \\qquad D_t = 100\\frac{\\mathrm{PIB}_N}{\\mathrm{PIB}_R} \\qquad 1 + g_{\\text{real}} = \\frac{1 + g_{\\text{nom}}}{1 + \\pi} \\qquad 1 + r = \\frac{1 + i}{1 + \\pi}$$',
    formulas: [
      {
        name: 'Identidad del PIB por gasto y Valor Añadido',
        when: 'Para clasificar gastos nacionales o evitar doble conteo en cadenas productivas',
        tex: '$$Y = C + I + G + (X - M), \\qquad \\mathrm{PIB}_{\\text{VA}} = \\sum_i (\\text{Ventas}_i - \\text{Insumos}_i)$$',
        variables: [
          { sym: '\\(C, I, G\\)', desc: 'Consumo privado, Inversión física bruta, Compras del gobierno ($)' },
          { sym: '\\(X - M\\)', desc: 'Exportaciones menos importaciones ($)' },
          { sym: '\\(\\text{Insumos}_i\\)', desc: 'Bienes intermedios comprados a otras empresas ($)' },
        ],
        mathLang:
          'El producto total equivale tanto a la demanda final de bienes internos como a la suma de valores añadidos de cada etapa.',
        interpretation:
          'Restar \\(M\\) cancela las importaciones contenidas en \\(C, I\\) o \\(G\\); restar insumos intermedios evita contar dos veces materias primas.',
        example:
          'Tarea 7 P1: Agricultura (500−200=300) + Manufactura (800−450=350) + Servicios (300−50=250) = 900. Gasto: \\(680+230+110+(350-370)=1,000\\).',
        watchOut: 'Pensiones públicas NO son \\(G\\); compra de acciones o casas viejas NO son \\(I\\) (solo comisiones e inventarios nuevos).',
      },
      {
        name: 'Deflactor del PIB (Paasche) e inflación interna',
        when: 'Para separar producción real de variación de precios internos',
        tex: '$$D_t = 100 \\cdot \\frac{\\sum P_{it} q_{it}}{\\sum P_{i0} q_{it}} = 100 \\cdot \\frac{\\mathrm{PIB}_{N,t}}{\\mathrm{PIB}_{R,t}}, \\qquad \\pi_t = \\frac{D_t - D_{t-1}}{D_{t-1}} \\times 100$$',
        variables: [
          { sym: '\\(P_{it}, q_{it}\\)', desc: 'Precio y cantidad corrientes del periodo t' },
          { sym: '\\(P_{i0}\\)', desc: 'Precio fijo del año base' },
          { sym: '\\(D_t\\)', desc: 'Deflactor implícito (base = 100)' },
        ],
        mathLang:
          'Pondera los precios relativos con las cantidades producidas hoy \\(q_{it}\\) (canasta variable Paasche).',
        interpretation:
          'Mide el nivel promedio de precios de todo lo fabricado en el país (incluyendo bienes de capital nacional, excluyendo bienes importados).',
        example:
          'Con \\(\\mathrm{PIB}_N = 1,320\\) y \\(\\mathrm{PIB}_R = 1,100\\), \\(D_t = 100 \\times (1320/1100) = 120\\) (+20% frente al año base).',
        watchOut: 'Para medir inflación entre año 2 y año 3, divide entre \\(D_2\\), no entre 100.',
      },
      {
        name: 'Crecimiento real exacto por cociente (nunca por resta)',
        when: 'Para convertir PIB nominal o crecimiento nominal en variación real exacta',
        tex: '$$\\mathrm{PIB}_{R,t} = \\frac{\\mathrm{PIB}_{N,t}}{D_t / 100}, \\qquad g_{\\text{real}} = \\frac{1 + g_{\\text{nom}}}{1 + \\pi^{\\text{Def}}} - 1$$',
        variables: [
          { sym: '\\(g_{\\text{nom}}\\)', desc: 'Crecimiento porcentual del PIB nominal' },
          { sym: '\\(\\pi^{\\text{Def}}\\)', desc: 'Variación porcentual del deflactor' },
        ],
        mathLang:
          'Divide factores brutos de variación nominal entre precios y resta 1 para aislar exactamente el cambio en volumen físico.',
        interpretation:
          'Evita el error de restar tasas cuando inflación y crecimiento son considerables (el término cruzado \\(g_{\\text{real}}\\cdot\\pi\\) importa).',
        example:
          'Tarea 7 Pan/Café: nominal +7.81%, deflactor +15.86% → cociente \\(1.0781/1.1586 - 1 = -6.94\\%\\) (la resta simple daba −8.05%).',
        watchOut: 'Autoeval. 19: \\(\\mathrm{PIB}_N\\) 2000→2240 con deflactor 112 arroja \\(2240/1.12 = 2000 \\Rightarrow 0\\%\\) crecimiento real.',
      },
      {
        name: 'INPC (Laspeyres) y ponderadores de contribución',
        when: 'Para calcular el costo de vida con canasta fija y descomponer la inflación por bien',
        tex: '$$\\mathrm{INPC}_t = 100\\frac{\\sum q_{i0} P_{it}}{\\sum q_{i0} P_{i0}}, \\qquad w_{j,0} = \\frac{q_{j,0} P_{j,0}}{C_0}, \\qquad \\pi_{\\text{total}} = \\sum_j w_{j,0}\\pi_j$$',
        variables: [
          { sym: '\\(q_{i0}\\)', desc: 'Cantidades fijas de la canasta del periodo base' },
          { sym: '\\(w_{j,0}\\)', desc: 'Ponderador o peso en el gasto del año base' },
          { sym: '\\(\\pi_j\\)', desc: 'Inflación individual del bien j' },
        ],
        mathLang:
          'Fija \\(q_{i0}\\); la inflación total equivale al promedio ponderado de las variaciones de precio según el peso de cada bien en el gasto base.',
        interpretation:
          'Un bien de alto gasto (ej. tortillas) domina la inflación aunque otro bien de menor peso suba porcentualmente más.',
        example:
          'Apuntes pág. 5: Tortillas $600→$660, Gasolina $480→$500, Transporte 40 viajes $400→$440: Total $1,480→$1,600 (INPC = 108.11).',
        watchOut: 'Laspeyres sobreestima el alza en el costo de vida por sesgo de sustitución, nuevos bienes y calidad.',
      },
      {
        name: 'Inflación mensual compuesta, Deflactación y Salario Real',
        when: 'Para anualizar boletines mensuales INEGI o traer salarios/precios a pesos constantes',
        tex: '$$\\pi_{\\text{anual}} = \\prod_{k=1}^{12}(1 + m_k) - 1, \\qquad W_{\\text{real}} = \\frac{W_{\\text{nom}}}{\\mathrm{INPC}/100}, \\qquad \\mathrm{UMA}_t = \\mathrm{UMA}_{t-1}(1+\\pi)$$',
        variables: [
          { sym: '\\(m_k\\)', desc: 'Inflación mensual en decimal del mes k' },
          { sym: '\\(W_{\\text{nom}}, W_{\\text{real}}\\)', desc: 'Salario corriente vs. salario a precios del año base' },
        ],
        mathLang:
          'Las inflaciones mensuales se componen geométricamente; los ingresos nominales se dividen entre el nivel de precios base 1.',
        interpretation:
          'La composición anual supera la suma simple \\(\\sum m_k\\). Si el salario nominal sube menos que el INPC, el salario real cae.',
        example:
          '12 meses a +0.42% mensual dan \\((1.0042)^{12}-1 = 5.16\\%\\) (no 5.04%). Ingreso +10% con INPC 103 sube +6.8% en poder de compra.',
        watchOut: 'En Autoevaluación 19 P5 el ingreso real pasa de 30.00 a 32.04 (+6.8%), NO +7% exacto.',
      },
      {
        name: 'Ecuación exacta de Fisher (tasa real vs. nominal)',
        when: 'Para calcular el rendimiento real de CETES, créditos o crecimiento salarial',
        tex: '$$r = \\frac{1 + i}{1 + \\pi} - 1 \\approx i - \\pi$$',
        variables: [
          { sym: '\\(i\\)', desc: 'Tasa de interés nominal pactada' },
          { sym: '\\(\\pi\\)', desc: 'Tasa de inflación efectiva o esperada' },
          { sym: '\\(r\\)', desc: 'Tasa de interés real exacta en bienes' },
        ],
        mathLang:
          'Descuenta exactamente el crecimiento porcentual de precios del retorno nominal bruto.',
        interpretation:
          'La aproximación lineal \\(i - \\pi\\) funciona bien con inflación baja, pero yerra con tasas de dos dígitos.',
        example:
          'CETES al \\(i = 10\\%\\) con inflación \\(\\pi = 4.5\\%\\): \\(r = (1.10 / 1.045) - 1 = 5.26\\%\\). Con \\(i = 20\\%, \\pi = 25\\%\\): \\(r = -4.0\\%\\).',
        watchOut: 'Con inflación mayor a la esperada \\(\\pi > i\\), \\(r < 0\\): pierden los acreedores y ganan los deudores.',
      },
    ],
    combinationNote:
      '<strong>Cadena de examen (Tarea 7 + Autoevaluación 19):</strong> (1) Calcula \\(\\mathrm{PIB}_{\\text{nom}}\\) y \\(\\mathrm{PIB}_{\\text{real}}\\) (Paasche) y pasa de nominal a real <strong>dividiendo por el deflactor/100</strong>; (2) calcula el INPC (Laspeyres), su inflación compuesta mensual y aportes por ponderador; (3) introduce \\(\\pi_t\\) en Fisher para hallar \\(r\\) o deflacta ingresos.',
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
    tags: ['Sesiones 23–25', 'Mankiw Caps. 25, 26, 28', 'CORE §1, §6 y §9', 'Esquivel & Ros · ENOE'],
    title: 'Crecimiento, ahorro e inversión, y desempleo/informalidad en México',
    coreIdea:
      'El nivel de vida de largo plazo depende de la <strong>productividad</strong>. Un mayor ahorro eleva el nivel de ingreso pero solo acelera el crecimiento temporalmente (rendimientos decrecientes del capital). Un déficit fiscal contrae el ahorro nacional y desplaza inversión privada (<em>crowding out</em>).',
    theoryModules: [
      {
        subtitle: '1. Productividad agregada, rendimientos decrecientes y convergencia',
        source: 'Mankiw Cap. 25 · CORE §9.2–9.4, §9.7 · S. Johnson Vídeo U9 · Regla del 70',
        body:
          '<p>El ingreso de un país depende de cuánto produce por hora/trabajador: \\(Y/L = A \\cdot f(K/L, H/L, N/L)\\), impulsado por capital físico \\(K/L\\), capital humano \\(H/L\\), recursos naturales \\(N/L\\) y conocimiento tecnológico/institucional \\(A\\).</p>' +
          '<p>Debido a <strong>rendimientos decrecientes del capital</strong>, subir la tasa de ahorro genera mayor crecimiento temporal y un nivel más alto de estado estacionario, pero no acelera el crecimiento para siempre sin progreso tecnológico. Además, países pobres con instituciones estables crecen inicialmente más rápido (<em>efecto convergencia</em>).</p>',
        keyTakeaway: 'El estancamiento mexicano se debate entre baja inversión pública y estrechez crediticia (Esquivel 2010; Ros Bosch 2013).',
      },
      {
        subtitle: '2. Ahorro nacional e inversión en el mercado de fondos prestables',
        source: 'Mankiw Cap. 26 · CORE §6.2–6.4, §9.9 · Hernández Trillo & Villagómez',
        body:
          '<p>En economía cerrada todo el ahorro nacional financia la inversión: \\(S = (Y - T - C) + (T - G) = S_{\\text{priv}} + S_{\\text{pub}} = I\\). La oferta de fondos prestables proviene del ahorro (pendiente positiva en tasa real \\(r\\)) y la demanda de quienes invierten en planta y equipo (pendiente negativa en \\(r\\)).</p>' +
          '<p>Un <strong>déficit público (\\(G > T\\))</strong> vuelve negativo el ahorro público y contrae la oferta de ahorro hacia la izquierda: sube \\(r\\) y cae la inversión privada (<em>efecto desplazamiento / crowding out</em>). Incentivos fiscales al ahorro desplazan la oferta a la derecha (baja \\(r\\), sube \\(I\\)); incentivos a la inversión desplazan la demanda a la derecha (suben \\(r\\) e \\(I\\)).</p>',
        keyTakeaway: 'Distingue si la política estimula ahorrar (mueve oferta → baja r) o invertir (mueve demanda → sube r); en ambas crece I.',
      },
      {
        subtitle: '3. Medición laboral ENOE: PEA, tasa de desocupación y trabajadores desalentados',
        source: 'Mankiw Cap. 28 · INEGI ENOE · CORE §1.3',
        body:
          '<p>INEGI divide la población de 15+ años en <strong>PEA</strong> (Ocupados + Desocupados que buscaron trabajo activamente) y <strong>PNEA</strong> (estudiantes, jubilados, labores domésticas o desalentados). La tasa de desocupación divide desocupados entre la PEA (¡no entre población total!).</p>' +
          '<p><strong>Trampa clásica:</strong> cuando desempleados de largo plazo se desalientan y dejan de buscar empleo salen del numerador y de la PEA, haciendo que la tasa oficial <em>baje</em> aun cuando el mercado empeore.</p>',
        keyTakeaway: 'Vigila siempre simultáneamente la tasa de desempleo y la tasa de participación laboral para no malinterpretar salidas de la PEA.',
      },
      {
        subtitle: '4. Desempleo friccional vs. estructural, salarios de eficiencia e informalidad',
        source: 'Mankiw Cap. 28 · Kalecki §2.3 · La Porta & Shleifer 2014',
        body:
          '<p>Existe una <strong>tasa natural de desempleo</strong> compuesta por: <em>desempleo friccional</em> (tiempo inevitable de emparejamiento; ampliado por seguros de desempleo si no se acompañan de capacitación) y <em>desempleo estructural</em> cuando el salario real supera el nivel de equilibrio por salario mínimo, sindicatos o <strong>salarios de eficiencia</strong> (pagar arriba del equilibrio eleva esfuerzo y reduce rotación, Kalecki §2.3).</p>' +
          '<p>En México, sin seguro de desempleo amplio, la baja tasa abierta (~3%) coexiste con ~55% de <strong>informalidad laboral</strong> y profunda brecha de productividad entre microempresas informales y firmas formales (La Porta &amp; Shleifer 2014).</p>',
        keyTakeaway: 'El seguro de desempleo y cambios sectoriales afectan al desempleo friccional; rigideces salariales por encima del equilibrio generan desempleo estructural.',
      },
    ],
    points: [
      '<strong>Productividad y convergencia:</strong> \\(Y/L = A\\,f(K/L, H/L, N/L)\\). Rendimientos decrecientes explican por qué ahorro mayor eleva el nivel pero no la tasa perpetua, y por qué países pobres convergen.',
      '<strong>Mercado de fondos prestables:</strong> \\(S = S_{\\text{priv}} + S_{\\text{pub}} = I\\). Déficit fiscal (\\(G > T\\)) desplaza la oferta de fondos a la izquierda → sube \\(r\\) → cae \\(I\\) (<em>crowding out</em>).',
      '<strong>Desempleo e informalidad (ENOE · INEGI):</strong> \\(u = \\frac{\\text{Desocupados}}{\\text{PEA}}\\). Desalentados salen de la PEA y hacen bajar \\(u\\). En México ~3% abierto coexiste con ~55% de informalidad.',
    ],
    graphGuide: {
      axes: 'Fondos prestables: ahorro/inversión (\\(S, I\\)) en eje horizontal \\(X\\); tasa de interés real \\(r\\) en eje vertical \\(Y\\).',
      curves: 'Oferta de ahorro nacional \\(S\\) con pendiente positiva; Demanda de inversión \\(I\\) con pendiente negativa. El cruce fija \\((I^*, r^*)\\).',
      shifts: 'Déficit fiscal (\\(G > T\\)) desplaza \\(S\\) a la izquierda (↑\\(r\\), ↓\\(I\\)). Crédito fiscal a inversión desplaza \\(I\\) a la derecha (↑\\(r\\), ↑\\(I\\)). Fomento al ahorro privado desplaza \\(S\\) a la derecha (↓\\(r\\), ↑\\(I\\)).',
    },
    formulaRole: 'Ahorro nacional, tasas ENOE, productividad y Regla del 70',
    formulaTex: '$$S = (Y - T - C) + (T - G) = I \\qquad u = \\frac{U}{E + U} \\qquad \\frac{Y}{L} = A f\\!\\left(\\frac{K}{L},\\frac{H}{L},\\frac{N}{L}\\right) \\qquad t_{\\text{dup}} \\approx \\frac{70}{g\\%}$$',
    formulas: [
      {
        name: 'Ahorro nacional e identidad ahorro–inversión (economía cerrada)',
        when: 'Para analizar déficit fiscal y efecto desplazamiento (crowding out)',
        tex: '$$S = \\underbrace{(Y - T - C)}_{S_{\\text{priv}}} + \\underbrace{(T - G)}_{S_{\\text{pub}}} = I$$',
        variables: [
          { sym: '\\(S_{\\text{priv}}\\)' , desc: 'Ahorro de hogares y empresas tras impuestos y consumo ($)' },
          { sym: '\\(S_{\\text{pub}}\\)' , desc: 'Balance fiscal (superávit si > 0; déficit si < 0, $)' },
          { sym: '\\(I\\)', desc: 'Inversión física agregada financiable en economía cerrada ($)' },
        ],
        mathLang:
          'Despejando \\(I = Y - C - G\\) y sumando/restando impuestos \\(T\\), el ahorro total es la suma del ahorro privado más el ahorro público.',
        interpretation:
          'Un mayor déficit público reduce \\(S\\) disponible; para restablecer \\(S=I\\) sube la tasa real \\(r\\) desplazando inversión privada.',
        example:
          'Con \\(Y = 1,000\\), \\(C = 680\\), \\(T = 180\\) y \\(G = 210\\): \\(S_{\\text{priv}} = 140\\), \\(S_{\\text{pub}} = -30\\) (déficit), por lo que \\(S = I = 110\\).',
        watchOut: 'Un déficit presupuestario (\\(T - G < 0\\)) representa ahorro público negativo que resta a \\(S_{\\text{priv}}\\).',
      },
      {
        name: 'Tasa de desocupación y tasa de participación laboral (ENOE)',
        when: 'Para calcular indicadores de empleo sin confundir PEA con población total',
        tex: '$$u = \\frac{U}{E + U} \\times 100, \\qquad \\mathrm{TPL} = \\frac{E + U}{\\text{Pob. 15+}} \\times 100$$',
        variables: [
          { sym: '\\(E\\)', desc: 'Población ocupada' },
          { sym: '\\(U\\)', desc: 'Población desocupada buscando empleo activamente' },
          { sym: '\\(\\mathrm{PEA} = E + U\\)', desc: 'Fuerza laboral total' },
        ],
        mathLang:
          'El denominador de \\(u\\) es únicamente la Población Económicamente Activa (\\(\\mathrm{PEA} = E + U\\)), <em>no</em> toda la población adulta.',
        interpretation:
          'Si un trabajador desalentado deja de buscar, cae \\(U\\) y cae \\(\\mathrm{PEA}\\) en el mismo monto: como \\(U < \\mathrm{PEA}\\), el cociente \\(u\\) desciende.',
        example:
          'Con \\(E = 58.4\\) M y \\(U = 1.6\\) M: \\(\\mathrm{PEA} = 60\\) M y \\(u = 2.67\\%\\). Si 0.5 M se desalientan, \\(u\\) cae a \\(1.1/59.5 = 1.85\\%\\).',
        watchOut: 'La tasa de desempleo abierta baja (~3%) en México oculta la alta proporción en ocupación informal (~55%).',
      },
      {
        name: 'Función de productividad agregada por trabajador',
        when: 'Para explicar crecimiento de largo plazo y rendimientos decrecientes del capital',
        tex: '$$\\frac{Y}{L} = A \\cdot f\\!\\left(\\frac{K}{L},\\; \\frac{H}{L},\\; \\frac{N}{L}\\right)$$',
        variables: [
          { sym: '\\(Y/L\\)', desc: 'Producto medio por trabajador (productividad)' },
          { sym: '\\(A\\)', desc: 'Tecnología, conocimiento e instituciones' },
          { sym: '\\(K/L, H/L, N/L\\)', desc: 'Capital físico, capital humano y recursos naturales por trabajador' },
        ],
        mathLang:
          'Combina factores acumulados por trabajador escalados por la productividad total \\(A\\), con derivada segunda negativa respecto a \\(K/L\\).',
        interpretation:
          'Por rendimientos decrecientes del capital, invertir más maquinaria en países con poco capital inicial (convergencia) rinde altos saltos productivos iniciales.',
        example:
          'Duplicar únicamente máquinas \\(K/L\\) sin mejorar educación \\(H/L\\) ni progreso técnico \\(A\\) rinde menos que el doble de producto.',
        watchOut: 'Un alza en la tasa de ahorro no eleva la tasa de crecimiento para siempre en el estado estacionario (solo sube el nivel).',
      },
      {
        name: 'Regla del 70 y efecto convergencia',
        when: 'Para estimar años de duplicación del ingreso real per cápita (CORE Ej. 9.9)',
        tex: '$$t_{\\text{duplicación}} \\approx \\frac{70}{g\\%}$$',
        variables: [
          { sym: '\\(g\\%\\)', desc: 'Tasa porcentual anual de crecimiento del PIB real per cápita' },
        ],
        mathLang:
          'Aproximación de \\(\\ln(2)/\\ln(1+g) \\approx 70 / g\\%\\).',
        interpretation:
          'Ilustra el poder del crecimiento sostenido: crecer al 7% duplica el ingreso en una década, mientras crecer al 1% tarda 70 años.',
        example:
          'Con crecimiento per cápita de 2% anual se tarda 35 años en duplicar ingresos; con 5% se tarda 14 años.',
        watchOut: 'Usa el crecimiento del PIB real PER CÁPITA (restando crecimiento poblacional al del PIB real) cuando evalúes nivel de vida.',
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
    tags: ['Sesiones 26–27', 'Mankiw Caps. 29–30', 'CORE §4 y §6', 'Banxico Educa · Weber'],
    title: 'Sistema monetario, Banco de México e inflación en el largo plazo',
    coreIdea:
      'Los bancos multiplican depósitos mediante reservas fraccionarias (\\(m = 1/R\\)), mientras el banco central controla la base monetaria y la tasa objetivo. En el largo plazo, imprimir dinero más rápido que la producción genera inflación sin elevar el PIB real (<strong>neutralidad monetaria</strong>).',
    theoryModules: [
      {
        subtitle: '1. Funciones del dinero, M1/M2 y reservas fraccionarias (m = 1/R)',
        source: 'Mankiw Cap. 29 · CORE §6.5–6.6 · Huelga bancaria irlandesa Ej. 6.7',
        body:
          '<p>El dinero cumple tres funciones: <em>medio de cambio</em> (evita doble coincidencia del trueque), <em>unidad de cuenta</em> y <em>depósito de valor</em>. M1 agrupa billetes/monedas + depósitos a la vista; M2 añade instrumentos de ahorro líquidos.</p>' +
          '<p>En un sistema de <strong>reservas fraccionarias</strong>, si los bancos guardan fracción \\(R\\) de depósitos y prestan \\((1-R)\\), una inyección inicial de base monetaria se multiplica en rondas sucesivas hasta \\(\\Delta M_{\\max} = (1/R)\\Delta B\\) (límite teórico si el público no retiene efectivo y bancos no guardan excedentes).</p>',
        keyTakeaway: 'Los bancos comerciales crean dinero secundario al otorgar créditos; si el público acapara efectivo o bancos guardan reservas extras, el multiplicador real cae.',
      },
      {
        subtitle: '2. Banco de México, autonomía, OMA y tasa objetivo',
        source: 'Mankiw Cap. 29 · Banxico Educa (2024a) · CORE §6.7',
        body:
          '<p>El <strong>Banco de México (Banxico)</strong> goza de autonomía constitucional (ninguna autoridad puede ordenarle otorgar financiamiento al gobierno) con mandato prioritario de estabilidad del poder adquisitivo (meta de inflación <strong>3% ± 1 pp</strong>).</p>' +
          '<p>Ejecuta política monetaria ajustando la <strong>tasa objetivo interbancaria a un día</strong> mediante <em>Operaciones de Mercado Abierto (OMA)</em>: <strong>comprar</strong> bonos inyecta liquidez (↑\\(M\\), ↓\\(i\\)); <strong>vender</strong> bonos retira liquidez (↓\\(M\\), ↑\\(i\\)) para frenar la inflación.</p>',
        keyTakeaway: 'Comprar bonos = inyección expansiva de dinero; vender bonos = retiro contractivo de liquidez.',
      },
      {
        subtitle: '3. Teoría Cuantitativa (MV = PY), dicotomía clásica y neutralidad',
        source: 'Mankiw Cap. 30 · CORE §4',
        body:
          '<p>La identidad de intercambio \\(M \\cdot V = P \\cdot Y\\) liga la cantidad de dinero y su velocidad de rotación \\(V\\) con el PIB nominal. En variaciones porcentuales: \\(\\%\\Delta M + \\%\\Delta V \\approx \\%\\Delta P + \\%\\Delta Y\\).</p>' +
          '<p>Bajo la <strong>dicotomía clásica</strong> de largo plazo, las variables reales (\\(Y, W_{\\text{real}}\\)) dependen de productividad y factores reales, mientras \\(M\\) solo escala precios y salarios nominales (<strong>neutralidad monetaria</strong>). El ajuste de la tasa nominal 1-a-1 con la inflación esperada constituye el <strong>Efecto Fisher</strong> (\\(i = r + \\pi^e\\)).</p>',
        keyTakeaway: 'La inflación de largo plazo es fundamentalmente un fenómeno monetario cuando el crecimiento del dinero excede al del producto real.',
      },
      {
        subtitle: '4. Costos de la inflación e "inflación de vendedores"',
        source: 'Mankiw Cap. 30 · Banxico (2024b) · I. Weber Vídeo U4',
        body:
          '<p>Si la inflación fuera neutral ¿por qué importa? Incluso esperada impone <em>costos de suela de zapatos</em> (mantener menos efectivo), <em>costos de menú</em>, variabilidad de precios relativos, distorsiones tributarias sobre ganancias nominales y confusión en unidades de cuenta. Cuando es <em>inesperada</em> redistribuye arbitrariamente riqueza de acreedores a deudores.</p>' +
          '<p>En el debate reciente, Isabella Weber (Vídeo U4) añade el papel de cuellos de botella sectoriales y márgenes de empresas con poder de mercado ("inflación de vendedores").</p>',
        keyTakeaway: 'Con déficit público financiado emitiendo dinero (impuesto inflacionario), el poder de compra del efectivo del público se transfiere al emisor.',
      },
    ],
    points: [
      '<strong>Operaciones de mercado abierto (OMA):</strong> cuando Banxico <em>compra</em> bonos inyecta liquidez (↑ oferta monetaria, ↓ tasa); cuando <em>vende</em> bonos retira liquidez (↓ oferta monetaria, ↑ tasa).',
      '<strong>Teoría cuantitativa del dinero:</strong> \\(M \\cdot V = P \\cdot Y \\Rightarrow \\%\\Delta M + \\%\\Delta V \\approx \\%\\Delta P + \\%\\Delta Y\\). Con \\(V\\) estable, en largo plazo vale neutralidad monetaria y Efecto Fisher.',
      '<strong>Inflación esperada vs. inesperada:</strong> inflación <em>mayor a la esperada</em> reduce \\(r_{\\text{ex post}}\\) y redistribuye riqueza de acreedores a deudores.',
    ],
    graphGuide: {
      axes: 'Mercado monetario LP (Mankiw Cap. 30): dinero \\(M\\) en eje \\(X\\); valor del dinero \\((1/P)\\) en eje izquierdo y nivel de precios \\(P\\) (hacia abajo) en eje derecho. En CP (Keynes): cantidad de dinero en \\(X\\), tasa nominal \\(i\\) en \\(Y\\).',
      curves: 'La oferta monetaria controlada por el banco central es vertical; la demanda de dinero crece si suben precios \\(P\\) (LP) o cae si sube la tasa nominal \\(i\\) (CP).',
      shifts: 'Compra de bonos OMA desplaza \\(OM\\) a la derecha → en corto plazo baja \\(i\\), y en largo plazo eleva \\(P\\) proporcionalmente dejando \\(Y\\) intacto.',
    },
    formulaRole: 'Multiplicador monetario, Teoría Cuantitativa, Efecto Fisher y Tasa ex post',
    formulaTex: '$$m = \\frac{1}{R} \\qquad M \\cdot V = P \\cdot Y \\qquad \\pi \\approx \\%\\Delta M - \\%\\Delta Y \\qquad i = r + \\pi^e$$',
    formulas: [
      {
        name: 'Multiplicador monetario simple (reservas fraccionarias)',
        when: 'Para calcular la expansión máxima de depósitos tras una OMA de Banxico',
        tex: '$$m = \\frac{1}{R}, \\qquad \\Delta M_{\\max} = \\frac{1}{R} \\cdot \\Delta B$$',
        variables: [
          { sym: '\\(R\\)', desc: 'Coeficiente de reservas bancarias (en decimal)' },
          { sym: '\\(m\\)', desc: 'Multiplicador monetario simple' },
          { sym: '\\(\\Delta B\\)', desc: 'Inyección o retiro inicial de base monetaria ($)' },
        ],
        mathLang:
          'Si los bancos guardan fracción \\(R\\) y prestan \\(1 - R\\), la serie geométrica infinita de redescuentos converge a \\(1/R\\).',
        interpretation:
          'Es un límite máximo: si las familias retienen billetes fuera de los bancos o si los bancos mantienen reservas excedentes por cautela, la expansión real será menor.',
        example:
          'Con \\(R = 10\\% = 0.10\\), \\(m = 10\\). Si Banxico compra $20 M en bonos, la oferta monetaria puede expandirse hasta $200 M.',
        watchOut: 'Convierte porcentajes (12.5% → 0.125) antes de calcular \\(1/R\\).',
      },
      {
        name: 'Ecuación cuantitativa del dinero (en niveles y tasas)',
        when: 'Para conectar crecimiento monetario con inflación de largo plazo',
        tex: '$$M \\cdot V = P \\cdot Y, \\qquad \\pi \\approx \\%\\Delta M + \\%\\Delta V - \\%\\Delta Y$$',
        variables: [
          { sym: '\\(M\\)', desc: 'Cantidad u oferta de dinero ($)' },
          { sym: '\\(V\\)', desc: 'Velocidad de circulación del dinero' },
          { sym: '\\(P\\cdot Y\\)', desc: 'Nivel de precios por PIB real (PIB nominal)' },
        ],
        mathLang:
          'El gasto total nominal es idéntico al producto de la oferta monetaria por sus rotaciones anuales; al tomar tasas el producto se vuelve suma.',
        interpretation:
          'Con \\(V\\) estable y \\(Y\\) fijado por productividad, toda aceleración permanente de \\(\\%\\Delta M\\) se traduce en inflación.',
        example:
          'Si \\(V\\) es constante (\\(\\%\\Delta V = 0\\)), PIB real crece 2.5% y dinero crece 8.5%, la inflación tendencial converge a \\(8.5 - 2.5 = 6.0\\%\\).',
        watchOut: 'Un déficit público financiado con emisión monetaria continua desata inflación elevada (impuesto inflacionario).',
      },
      {
        name: 'Efecto Fisher (ajuste de tasa nominal en el largo plazo)',
        when: 'Para explicar por qué mayor crecimiento monetario eleva las tasas nominales de equilibrio',
        tex: '$$i = r + \\pi^e$$',
        variables: [
          { sym: '\\(i\\)', desc: 'Tasa de interés nominal de mercado' },
          { sym: '\\(r\\)', desc: 'Tasa de interés real de equilibrio (fondos prestables)' },
          { sym: '\\(\\pi^e\\)', desc: 'Inflación esperada de largo plazo' },
        ],
        mathLang:
          'En el largo plazo \\(r\\) responde al ahorro e inversión reales; cada punto de inflación esperada se suma uno-a-uno a la tasa nominal \\(i\\).',
        interpretation:
          'Explica la aparente paradoja de por qué economías con alta expansión monetaria terminan teniendo tasas nominales altísimas sin reducir el costo real del crédito.',
        example:
          'Si \\(r = 3\\%\\) y la meta creíble de inflación sube de 3% a 7%, la tasa nominal de equilibrio ajusta de 6% a 10%.',
        watchOut: 'Distingue el efecto liquidez de corto plazo (expansión monetaria baja \\(i\\)) del Efecto Fisher de largo plazo (mayor inflación esperada sube \\(i\\)).',
      },
      {
        name: 'Redistribución entre acreedores y deudores (Tasa real ex post)',
        when: 'Para determinar quién gana o pierde cuando la inflación sorprende al alza o baja',
        tex: '$$r_{\\text{ex post}} = \\frac{1 + i_{\\text{pacto}}}{1 + \\pi_{\\text{efectiva}}} - 1 \\approx i_{\\text{pacto}} - \\pi_{\\text{efectiva}}$$',
        variables: [
          { sym: '\\(i_{\\text{pacto}}\\)', desc: 'Tasa nominal fija firmada al inicio del contrato' },
          { sym: '\\(\\pi_{\\text{efectiva}}\\)', desc: 'Inflación observada realmente durante la vigencia' },
        ],
        mathLang:
          'Compara el rendimiento real realmente obtenido respecto a la inflación efectiva del contrato.',
        interpretation:
          'Si \\(\\pi_{\\text{efectiva}} > \\pi^e\\), el deudor paga en pesos de menor poder adquisitivo y gana a costa del acreedor; si la inflación cae imprevistamente, gana el acreedor.',
        example:
          'Crédito al 9% fijo esperando 4% de inflación (\\(r^e = 5\\%\\)): si la inflación resulta 8%, \\(r_{\\text{ex post}}\\) cae a \\(\\approx 1\\%\\) → gana el deudor.',
        watchOut: 'La inflación <em>completamente anticipada</em> no redistribuye riqueza porque ya se incorporó en la tasa nominal pactada.',
      },
    ],
    combinationNote:
      '<strong>Doble puente (Corto Plazo → Largo Plazo):</strong> usa primero \\(\\Delta M = (1/R)\\Delta B\\) para ver cuánto se desplaza la oferta monetaria y cómo cambia la tasa objetivo \\(i\\); después inserta \\(\\%\\Delta M\\) en la ecuación cuantitativa para proyectar el efecto sobre \\(\\pi\\), y con Fisher revisa el impacto sobre \\(i\\) y \\(r\\).',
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
    tags: ['Sesiones 28–30', 'Mankiw Caps. 31, 33–35', 'CORE §3, §5 y §7'],
    title: 'Macroeconomía abierta, modelo OA–DA y política de estabilización',
    coreIdea:
      'En el corto plazo los precios y salarios son rígidos, por lo que choques de demanda o de oferta desplazan el PIB lejos de su nivel natural. Las políticas fiscal y monetaria pueden estabilizar el ciclo, pero enfrentan el <strong>efecto desplazamiento</strong> y el dilema de la <strong>estanflación</strong>.',
    theoryModules: [
      {
        subtitle: '1. Economía abierta: balanza comercial, S = I + XN y tipo de cambio real',
        source: 'Mankiw Cap. 31 · CORE §7.2–7.8 (Ej. 7.3 Regímenes y PID)',
        body:
          '<p>En economía abierta el ahorro nacional se destina a inversión doméstica o a salida neta de capitales: \\(S = I + \\mathrm{SNC}\\), cumpliéndose contablemente \\(\\mathrm{SNC} = \\mathrm{XN}\\). Un país con déficit comercial (\\(\\mathrm{XN} < 0\\)) importa capital extranjero neto (\\(I > S\\)).</p>' +
          '<p>El <strong>tipo de cambio real</strong> \\(\\varepsilon = e \\cdot P / P^*\\) compara precios de canastas internas y externas en moneda común. Si \\(\\varepsilon\\) sube (apreciación real), nuestros bienes se encarecen frente al mundo y caen \\(\\mathrm{XN}\\). Bajo <em>Paridad del Poder Adquisitivo (PPA)</em>, \\(\\varepsilon \\approx 1\\) en el largo plazo y el tipo de cambio nominal sigue diferenciales de inflación.</p>',
        keyTakeaway: 'El tipo de cambio real determina flujos comerciales mucho más directamente que la cotización nominal por sí sola.',
      },
      {
        subtitle: '2. Modelo OA–DA: pendiente negativa de DA, OALP vertical y OACP positiva',
        source: 'Mankiw Cap. 33 · CORE §3.5–3.8 ("Mañana me pongo a dieta")',
        body:
          '<p>La <strong>Demanda Agregada (DA)</strong> tiene pendiente negativa respecto al nivel de precios \\(P\\) por tres canales agregados: (1) <em>efecto riqueza</em> (subir \\(P\\) reduce valor real del dinero y consumo), (2) <em>efecto tasa de interés</em> (mayor demanda de dinero sube \\(i\\) y reduce \\(I\\)) y (3) <em>efecto tipo de cambio</em> (mayor \\(i\\) aprecia moneda y baja \\(\\mathrm{XN}\\)). ¡Nunca se explica por sustitución micro entre dos bienes!</p>' +
          '<p>La <strong>OALP</strong> es vertical en \\(Y_{\\text{nat}}\\). En cambio la <strong>OACP</strong> tiene pendiente positiva en el corto plazo por <em>salarios rígidos</em>, <em>precios rígidos</em> y <em>percepciones erróneas</em>: si \\(P > P^e\\), las firmas expanden producción por encima de \\(Y_{\\text{nat}}\\).</p>',
        keyTakeaway: 'En el largo plazo las expectativas de precios P^e se ajustan y la OACP se desplaza hasta devolver la economía sobre la OALP vertical.',
      },
      {
        subtitle: '3. Choques de demanda vs. choques adversos de oferta (estanflación)',
        source: 'Mankiw Cap. 33 · CORE §3.5 · Ciclo Económico',
        body:
          '<p>Un choque negativo de demanda (caída de confianza) desplaza \\(DA\\) a la izquierda: caen \\(Y\\) y \\(P\\). Sin intervención, salarios y precios esperados caen con el tiempo desplazando \\(OACP\\) a la derecha hasta recuperar \\(Y_{\\text{nat}}\\) a precios menores.</p>' +
          '<p>En contraste, un choque adverso de oferta (alza en petróleo o fletes) desplaza \\(OACP\\) a la izquierda, provocando <strong>estanflación</strong> (↓\\(Y\\) y ↑\\(P\\)): el banco central enfrenta el dilema entre acomodar la demanda (agravando la inflación) o enfriar los precios (profundizando la recesión).</p>',
        keyTakeaway: 'Choques de demanda mueven Y y P en la misma dirección; choques de oferta generan disyuntiva inversa entre inflación y desempleo.',
      },
      {
        subtitle: '4. Política fiscal, monetaria, estabilizadores automáticos y Curva de Phillips',
        source: 'Mankiw Caps. 34–35 · CORE Ej. 3.5 Multiplicador',
        body:
          '<p>La <strong>política monetaria</strong> opera vía preferencia por la liquidez (↑\\(M \\Rightarrow\\) ↓\\(i \\Rightarrow\\) ↑\\(I \\Rightarrow DA\\to\\)). La <strong>política fiscal</strong> amplifica el gasto con el <strong>multiplicador keynesiano</strong> \\(k = 1/(1-\\mathrm{PMgC})\\), aunque se amortigua parcialmente por el <em>efecto desplazamiento</em> (↑\\(Y \\Rightarrow\\) ↑\\(M^d \\Rightarrow\\) ↑\\(i \\Rightarrow\\) ↓\\(I\\)).</p>' +
          '<p>Impuestos progresivos y seguros de desempleo actúan como <strong>estabilizadores automáticos</strong> sin rezago legislativo. En el corto plazo la <strong>Curva de Phillips</strong> muestra intercambio inverso entre desempleo e inflación, desapareciendo en el largo plazo en \\(u_{\\text{nat}}\\) vertical.</p>',
        keyTakeaway: 'Multiplicador fiscal domina en recesiones con tasas bajas (CORE §5.7); en pleno empleo predomina el crowding out.',
      },
    ],
    points: [
      '<strong>Economía abierta y tipo de cambio real:</strong> \\(\\mathrm{XN} = S - I = \\mathrm{SNC}\\). Con \\(\\varepsilon = e \\cdot P / P^*\\), una apreciación real encarece los bienes mexicanos y reduce \\(\\mathrm{XN}\\).',
      '<strong>Por qué DA baja y OACP sube:</strong> DA decrece por efecto riqueza, tasa de interés y tipo de cambio. OACP sube por salarios rígidos, precios rígidos y percepciones erróneas; OALP es vertical en \\(Y_{\\text{nat}}\\).',
      '<strong>Estanflación vs. estabilización:</strong> choque adverso de oferta contrae OACP (↓\\(Y\\), ↑\\(P\\)). En política fiscal, \\(k = 1/(1 - \\mathrm{PMgC})\\) amplifica \\(\\Delta G\\), amortiguado por crowding out.',
    ],
    graphGuide: {
      axes: 'OA–DA: PIB real \\(Y\\) en eje horizontal \\(X\\), nivel general de precios \\(P\\) en eje vertical \\(Y\\). Phillips: tasa de desempleo \\(u\\) en \\(X\\), inflación \\(\\pi\\) en \\(Y\\).',
      curves: '\\(OALP\\) vertical en \\(Y_{\\text{nat}}\\); \\(OACP\\) creciente; \\(DA\\) decreciente. En Phillips, la curva LP es vertical en \\(u_{\\text{nat}}\\).',
      shifts: 'Política fiscal/monetaria expansiva mueve \\(DA\\) a la derecha. Choque de costos mueve \\(OACP\\) a la izquierda (estanflación) y mueve Phillips CP hacia arriba-derecha.',
    },
    formulaRole: 'Tipo de cambio real, Identidad abierta, Multiplicador y Phillips',
    formulaTex: '$$\\varepsilon = \\frac{e \\cdot P}{P^*} \\qquad \\mathrm{XN} = S - I \\qquad k = \\frac{1}{1 - \\mathrm{PMgC}} \\qquad u = u_n - a(\\pi - \\pi^e)$$',
    formulas: [
      {
        name: 'Tipo de cambio real (competitividad externa)',
        when: 'Para saber si los bienes mexicanos se encarecen o abaratan frente al exterior',
        tex: '$$\\varepsilon = \\frac{e \\cdot P}{P^*}$$',
        variables: [
          { sym: '\\(e\\)', desc: 'Tipo de cambio nominal (moneda extranjera por 1 MXN)' },
          { sym: '\\(P, P^*\\)', desc: 'Índices de precios local (MXN) y extranjero (USD)' },
          { sym: '\\(\\varepsilon\\)', desc: 'Canastas extranjeras por 1 canasta nacional' },
        ],
        mathLang:
          'Multiplica la cotización externa del peso por la razón de precios internos frente a externos.',
        interpretation:
          'Cuando \\(\\varepsilon\\) sube (apreciación real), los productos locales pierden competitividad precio en el extranjero y bajan las exportaciones netas.',
        example:
          'Café en CDMX $90 MXN, en EE. UU. $5 USD y 18 MXN/USD (\\(e = 1/18\\)): \\(\\varepsilon = \\frac{(1/18)\\cdot 90}{5} = 1.0\\) (Paridad PPA). Si \\(P\\) sube a $99, \\(\\varepsilon = 1.10\\).',
        watchOut: 'Revisa siempre si \\(e\\) está expresado como USD/MXN o como MXN/USD antes de sustituir en \\(e \\cdot P / P^*\\).',
      },
      {
        name: 'Identidad ahorro–inversión en economía abierta',
        when: 'Para vincular déficit comercial con flujos internacionales de capital',
        tex: '$$S = I + \\mathrm{SNC}, \\qquad \\mathrm{SNC} = \\mathrm{XN}$$',
        variables: [
          { sym: '\\(\\mathrm{SNC}\\)', desc: 'Salida neta de capitales hacia el exterior ($)' },
          { sym: '\\(\\mathrm{XN}\\)', desc: 'Exportaciones netas (superávit si > 0; déficit si < 0, $)' },
        ],
        mathLang:
          'El ahorro nacional financia inversión física interna más compras netas de activos externos.',
        interpretation:
          'Un país que invierte más de lo que ahorra (\\(I > S\\)) necesariamente presenta déficit comercial (\\(\\mathrm{XN} < 0\\)) financiado con ahorro externo.',
        example:
          'Si \\(S = 210\\) e \\(I = 230\\), entonces \\(\\mathrm{XN} = S - I = -20\\): la brecha se financia con entrada neta de capital externo por 20.',
        watchOut: 'El déficit comercial NO indica necesariamente debilidad si financia inversión productiva rentable (\\(I\\) alto).',
      },
      {
        name: 'Multiplicador keynesiano del gasto público vs. impuestos',
        when: 'Para medir cuánto desplaza la Demanda Agregada un impulso fiscal ΔG o ΔT',
        tex: '$$k_G = \\frac{1}{1 - \\mathrm{PMgC}}, \\qquad \\Delta Y_{\\text{DA}} = k_G \\cdot \\Delta G, \\qquad k_T = \\frac{-\\mathrm{PMgC}}{1 - \\mathrm{PMgC}}$$',
        variables: [
          { sym: '\\(\\mathrm{PMgC}\\)', desc: 'Propensión marginal a consumir de cada peso extra (0 a 1)' },
          { sym: '\\(k_G\\)', desc: 'Multiplicador puro del gasto público' },
        ],
        mathLang:
          'Cada peso gastado genera ingreso privado que se gasta parcialmente en rondas sucesivas según \\(\\mathrm{PMgC}\\); el recorte fiscal es ligeramente menor porque la primera ronda se ahorra en parte.',
        interpretation:
          'La cifra teórica \\(k_G \\cdot \\Delta G\\) marca el desplazamiento máximo de DA antes de restar la caída en inversión privada por mayor tasa de interés (crowding out).',
        example:
          'Con \\(\\mathrm{PMgC} = 0.75\\), \\(k_G = 1/0.25 = 4\\): gastar \\(\\Delta G = 10\\) amplifica DA hasta \\(40\\) antes del efecto desplazamiento.',
        watchOut: 'Una misma cantidad de gasto público tiene multiplicador mayor en magnitud que un recorte de impuestos equivalente (\\(|k_G| > |k_T|\\)).',
      },
      {
        name: 'Curva de Phillips (corto plazo con expectativas vs. largo plazo)',
        when: 'Para explicar el costo desinflacionario y la neutralidad de largo plazo',
        tex: '$$u = u_n - a(\\pi - \\pi^e)$$',
        variables: [
          { sym: '\\(u, u_n\\)', desc: 'Desempleo observado vs. tasa natural estructural' },
          { sym: '\\(\\pi, \\pi^e\\)', desc: 'Inflación efectiva vs. inflación esperada' },
          { sym: '\\(a > 0\\)', desc: 'Sensibilidad del empleo ante sorpresas inflacionarias' },
        ],
        mathLang:
          'Solo cuando la inflación efectiva difiere de las expectativas (\\(\\pi \\ne \\pi^e\\)) el desempleo se aparta temporalmente de su tasa natural.',
        interpretation:
          'Al ajustarse las expectativas al nuevo ritmo inflacionario (\\(\\pi^e = \\pi\\)), el desempleo regresa a \\(u_n\\) con mayor inflación: la Curva de Phillips de largo plazo es vertical.',
        example:
          'Reducir la inflación sin credibilidad conlleva un periodo transitorio de mayor desempleo (tasa de sacrificio) hasta que baje \\(\\pi^e\\).',
        watchOut: 'Un choque adverso de oferta (ej. petróleo) desplaza la Curva de Phillips de corto plazo hacia ARRIBA: suben inflación y desempleo simultáneamente.',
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
