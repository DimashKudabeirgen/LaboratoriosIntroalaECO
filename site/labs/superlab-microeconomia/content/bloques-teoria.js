/**
 * superlab-microeconomia/content/bloques-teoria.js
 * Capa de contenido profundo (100% alineado a Syllabus_Otono_2026, Mankiw Caps. 1-11, 13-15, 19-20,
 * CORE 2.0 Micro, Ha-Joon Chang, Tim Harford, Apuntes de Clase y Lectura Desigualdad 2026).
 */

export const MICRO_BLOCKS = [
  { id: 'A', short: 'Bloque A · Herramientas', label: 'Bloque A · Palo de Hockey, FPP y Ventaja Comparativa', color: '#38bdf8', simId: 'fpp' },
  { id: 'B', short: 'Bloque B · Mercados', label: 'Bloque B · Oferta, Demanda, Elasticidad y Controles', color: '#34d399', simId: 'market' },
  { id: 'C', short: 'Bloque C · Bienestar', label: 'Bloque C · Excedentes, Impuestos y Comercio', color: '#fbbf24', simId: 'trade' },
  { id: 'D', short: 'Bloque D · Sector Público', label: 'Bloque D · Externalidades, Bienes Públicos y Ostrom', color: '#fb7185', simId: 'externality' },
  { id: 'E', short: 'Bloque E · Empresa', label: 'Bloque E · Costos, Competencia, Monopolio y Monopsonio', color: '#a78bfa', simId: 'firm' },
  { id: 'F', short: 'Bloque F · Distribución', label: 'Bloque F · Desigualdad, Pobreza y Movilidad en México', color: '#f472b6', simId: 'market' },
];

export const TEORIA_BLOQUES = [
  {
    blockId: 'A',
    color: '#38bdf8',
    sessions: 'Sesiones 1–4',
    tags: ['Sesiones 1–4', 'Mankiw Caps. 1–3', 'CORE Micro §1–2', 'Chang Caps. 1–4'],
    title: 'La gran pregunta, modelos, FPP y ventaja comparativa',
    coreIdea:
      'La economía estudia cómo elegimos bajo escasez: toda decisión tiene un <strong>costo de oportunidad</strong> y el comercio beneficia a ambos lados cuando cada agente se especializa según su <strong>ventaja comparativa</strong>, no absoluta.',
    theoryModules: [
      {
        subtitle: '1. Palo de hockey, escala logarítmica e instituciones capitalistas',
        source: 'CORE Micro §1.1–1.2, §1.8, §1.10 · Adam Smith',
        body:
          '<p>Durante siglos el PIB per cápita mundial permaneció plano hasta que la revolución tecnológica permanente e instituciones capitalistas —<strong>propiedad privada</strong> segura, <strong>mercados</strong> competitivos y <strong>empresas</strong> coordinadas— dispararon el despegue en forma de <em>palo de hockey</em>.</p>' +
          '<p>Elegir la escala visual ya interpreta la historia: en <strong>escala lineal</strong> el crecimiento reciente luce explosivo y aplasta el pasado; en <strong>escala logarítmica</strong> una tasa constante de crecimiento forma una línea recta cuya pendiente mide directamente la rapidez del crecimiento (y la <em>Regla del 70</em> estima cuántos años toma duplicar el ingreso).</p>',
        keyTakeaway: 'Una recta con pendiente positiva constante en escala logarítmica significa crecimiento porcentual estable, no estancamiento ni aceleración infinita.',
      },
      {
        subtitle: '2. Los diez principios de Mankiw y pensar como economista',
        source: 'Mankiw Caps. 1–2 · CORE §2.2, §2.8',
        body:
          '<p>Las decisiones individuales enfrentan disyuntivas evaluadas mediante el <strong>costo de oportunidad</strong> (la mejor alternativa sacrificada) y ajustes <strong>en el margen</strong> (comparando \\(BMg\\) contra \\(CMg\\)), respondiendo a incentivos. Al interactuar, los mercados coordinan eficientemente salvo cuando hay fallas (poder de mercado o externalidades).</p>' +
          '<p>El método científico usa modelos simplificados bajo <em>ceteris paribus</em> (manteniendo constante todo lo demás) y separa afirmaciones <strong>positivas</strong> (hechos refutables con datos) de enunciados <strong>normativos</strong> (juicios de valor sobre lo que "debería" ser).</p>',
        keyTakeaway: 'El flujo circular separa mercados de bienes y de factores; nunca confundas análisis positivo (descriptivo) con prescripción normativa.',
      },
      {
        subtitle: '3. Frontera de Posibilidades de Producción (FPP): recta vs. cóncava',
        source: 'Mankiw Cap. 2 · Tarea 2 P8',
        body:
          '<p>La FPP muestra las combinaciones máximas producibles de dos bienes dados recursos y tecnología. Puntos <em>sobre</em> la frontera son productivamente eficientes; puntos <em>dentro</em> muestran desempleo o ineficiencia; puntos <em>fuera</em> son inalcanzables sin crecimiento o comercio.</p>' +
          '<p>Una FPP <strong>recta</strong> asume que todos los recursos son igualmente aptos (costo de oportunidad constante), mientras una FPP <strong>cóncava</strong> refleja recursos especializados y <strong>costo de oportunidad creciente</strong> conforme reasignamos factores hacia un solo bien.</p>',
        keyTakeaway: 'Una mejora tecnológica en un solo sector pivotea la FPP hacia ese eje; crecimiento general o apertura comercial desplaza la capacidad de consumo hacia afuera.',
      },
      {
        subtitle: '4. Ventaja comparativa vs. absoluta y visión plural de Ha-Joon Chang',
        source: 'Mankiw Cap. 3 · CORE §2.3 · Chang Caps. 1–4',
        body:
          '<p>La <strong>ventaja absoluta</strong> compara productividad total por unidad de insumo; en cambio, la <strong>ventaja comparativa</strong> compara el <em>costo de oportunidad</em> interno. Aunque un país sea mejor en todo en términos absolutos, nunca puede tener menor costo de oportunidad en ambos bienes a la vez.</p>' +
          '<p>Especializarse en el bien donde el costo de oportunidad es menor e intercambiar a un precio relativo entre ambos costos permite a los dos socios consumir <em>fuera</em> de sus FPP individuales. <strong>Ha-Joon Chang (2015)</strong> matiza que las escuelas económicas interpretan estos marcos con supuestos políticos e históricos distintos.</p>',
        keyTakeaway: 'El comercio voluntario beneficia a ambas partes siempre que el precio relativo se ubique estrictamente entre los dos costos de oportunidad.',
      },
    ],
    points: [
      '<strong>Palo de hockey y escala logarítmica:</strong> en escala lineal el crecimiento reciente parece explosivo; en <em>escala logarítmica</em>, una tasa de crecimiento constante es una recta. Regla del 70: años para duplicar \\(\\approx 70 / g\\).',
      '<strong>FPP recta vs. cóncava:</strong> lineal implica costo de oportunidad constante; cóncava hacia el origen implica <em>costo de oportunidad creciente</em> por especialización de insumos.',
      '<strong>Positivo vs. normativo:</strong> positivo contrasta hechos empíricos; normativo incluye juicios de valor ("debería").',
    ],
    graphGuide: {
      axes: 'FPP: cantidad del bien \\(X\\) en el eje horizontal y del bien \\(Y\\) en el eje vertical. Palo de hockey: años en \\(X\\) y PIB per cápita (lineal o log) en \\(Y\\).',
      curves: 'En la FPP, la magnitud de la pendiente \\(|\\Delta Y / \\Delta X|\\) mide el costo de oportunidad de producir una unidad más de \\(X\\). Si es cóncava, la pendiente se vuelve cada vez más empinada hacia la derecha.',
      shifts: 'Crecimiento tecnológico o mayor dotación desplazan toda la FPP hacia afuera; ineficiencia o desempleo mueven la economía a un punto <em>interior</em> sin desplazar la frontera.',
    },
    formulaRole: 'Costo de oportunidad, términos de intercambio y crecimiento compuesto',
    formulaTex: '$$\\mathrm{CO}_A(X) = \\frac{Y_{\\max, A}}{X_{\\max, A}} \\qquad \\mathrm{CO}_A(X) < P_X < \\mathrm{CO}_B(X)$$',
    formulas: [
      {
        name: 'Costo de oportunidad en FPP lineal',
        when: 'Para identificar quién tiene ventaja comparativa en el bien X',
        tex: '$$\\mathrm{CO}_A(X) = \\left|\\frac{\\Delta Y}{\\Delta X}\\right| = \\frac{Y_{\\max, A}}{X_{\\max, A}}$$',
        variables: [
          { sym: '\\(X_{\\max, A}, Y_{\\max, A}\\)', desc: 'Producción máxima del agente A dedicando 100% de recursos a X o Y' },
          { sym: '\\(\\mathrm{CO}_A(X)\\)', desc: 'Unidades de Y sacrificadas por 1 unidad extra de X' },
        ],
        mathLang:
          'Es el valor absoluto de la pendiente de la FPP: cuántas unidades del bien \\(Y\\) sacrifica el agente \\(A\\) para liberar recursos y producir 1 unidad adicional del bien \\(X\\).',
        interpretation:
          'Cuanto más plana es la FPP respecto al eje \\(X\\), menor es el sacrificio en \\(Y\\) para producir \\(X\\) y mayor la ventaja comparativa en \\(X\\). El costo de oportunidad de \\(Y\\) es exactamente el recíproco \\(1/\\mathrm{CO}_A(X)\\).',
        example:
          'Norte produce máx. 300 t de maíz o 60 t de café (\\(\\mathrm{CO}=5\\) t maíz/café). Sur produce máx. 200 t maíz o 100 t café (\\(\\mathrm{CO}=2\\) t maíz/café): Sur tiene ventaja comparativa en café y Norte en maíz.',
        watchOut: 'Un truco común en exámenes es confundir horas por unidad con producción máxima: si te dan horas necesarias para 1 unidad, el costo de oportunidad es \\(h_X / h_Y\\) (lo contrario a \\(Y_{\\max}/X_{\\max}\\)).',
      },
      {
        name: 'Rango de precios mutuamente beneficiosos',
        when: 'Para demostrar que el comercio permite consumir fuera de la FPP',
        tex: '$$\\mathrm{CO}_{\\text{vendedor}}(X) < P_X < \\mathrm{CO}_{\\text{comprador}}(X)$$',
        variables: [
          { sym: '\\(P_X\\)', desc: 'Precio relativo de 1 unidad de X expresado en unidades de Y' },
          { sym: '\\(\\mathrm{CO}_{\\text{vendedor}}\\)', desc: 'Menor costo de oportunidad entre los dos socios' },
        ],
        mathLang:
          'El precio relativo de intercambio \\(P_X\\) debe ubicarse estrictamente entre los costos de oportunidad de ambos socios comerciales.',
        interpretation:
          'Gráficamente traza una recta de posibilidades de consumo que parte del vértice especializado con pendiente más favorable, abriendo una región triangular inalcanzable en autarquía.',
        example:
          'Con \\(\\mathrm{CO}_{\\text{Sur}} = 2\\) y \\(\\mathrm{CO}_{\\text{Norte}} = 5\\), cualquier precio \\(P_{\\text{café}} \\in (2, 5)\\) —por ejemplo \\(3.5\\) t maíz por café— hace ganar a Sur (cobra 3.5 > 2) y a Norte (paga 3.5 < 5).',
        watchOut: 'Verifica siempre las unidades del precio pedido (ej. t maíz por t café vs. t café por t maíz) antes de acotar el intervalo.',
      },
      {
        name: 'Regla del 70 (crecimiento compuesto)',
        when: 'Para estimar en cuántos años se duplica el PIB per cápita',
        tex: '$$t_{\\text{duplicación}} \\approx \\frac{70}{g\\%}$$',
        variables: [
          { sym: '\\(g\\%\\)', desc: 'Tasa anual constante de crecimiento porcentual (ej. 3.5)' },
          { sym: '\\(t_{\\text{duplicación}}\\)', desc: 'Años aproximados para multiplicar por 2 el nivel inicial' },
        ],
        mathLang:
          'Aproximación logarítmica de \\((1+g)^t = 2\\) usando \\(\\ln(2) \\approx 0.693\\): divide 70 entre la tasa anual porcentual \\(g\\).',
        interpretation:
          'Pequeñas diferencias sostenidas en la tasa de crecimiento generan brechas enormes a largo plazo debido a la composición geométrica.',
        example:
          'Al 2% anual se duplica cada 35 años (en 70 años crece \\(2^2 = 4\\) veces); al 5% anual se duplica cada 14 años (en 70 años crece \\(2^5 = 32\\) veces).',
        watchOut: 'Introduce \\(g\\) en puntos porcentuales (2, no 0.02) cuando el numerador sea 70.',
      },
    ],
    combinationNote:
      '<strong>Ruta de examen (Tarea 2 P1):</strong> (1) Calcula primero \\(\\mathrm{CO}(X)\\) para ambos agentes; (2) asigna la especialización al de menor costo de oportunidad; (3) verifica que el precio de intercambio esté dentro del intervalo \\((\\mathrm{CO}_{\\min}, \\mathrm{CO}_{\\max})\\); (4) comprueba que el punto final de consumo supere la frontera inicial.',
    pluralNote:
      '<strong>Chang (Caps. 1–4) vs. Mankiw:</strong> mientras Mankiw prioriza elecciones racionales e incentivos, Ha-Joon Chang recuerda que los mercados están incrustados en historia, instituciones políticas y poder; elegir una escala o un modelo ya es una decisión interpretativa.',
    coreLink: { label: 'CORE 2.0 Micro · Unidades 1 y 2', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'fpp',
    visual: { chart: 'core-hockey-stick' },
  },
  {
    blockId: 'B',
    color: '#34d399',
    sessions: 'Sesiones 5–9',
    tags: ['Sesiones 5–9', 'Mankiw Caps. 4–6', 'CORE Micro §7.2, §7.5 y §8'],
    title: 'Oferta, demanda, elasticidad, controles e incidencia',
    coreIdea:
      '<strong>Error #1 del curso:</strong> un cambio en el precio del propio bien produce un <em>movimiento a lo largo</em> de la curva; cualquier otro determinante provoca un <em>desplazamiento</em> de toda la curva.',
    theoryModules: [
      {
        subtitle: '1. Curvas de demanda, oferta y desplazamiento vs. movimiento',
        source: 'Mankiw Cap. 4 · Hayek & Marshall CORE §8.1–8.3 · Harford Cap. 1',
        body:
          '<p>La <strong>curva de demanda</strong> tiene pendiente negativa (ley de la demanda: menor precio eleva cantidad demandada vía efecto sustitución e ingreso). La <strong>curva de oferta</strong> tiene pendiente positiva por costos marginales crecientes en el corto plazo.</p>' +
          '<p>Un cambio en \\(P\\) del propio bien mueve un punto <em>a lo largo</em> de la curva fija. Factores externos como ingreso, gustos, expectativas o precios de bienes relacionados desplazan toda la <em>demanda</em>; costos de insumos, clima o tecnología desplazan toda la <em>oferta</em>.</p>',
        keyTakeaway: 'Si el precio sube por un choque de oferta, los consumidores compran menos moviéndose SOBRE la demanda fija —no se desplazó la demanda.',
      },
      {
        subtitle: '2. Equilibrio competitivo y estática comparativa en 3 pasos',
        source: 'Mankiw Cap. 4 · CORE §8.6, §8.10 (Mercado Fulton, K. Graddy)',
        body:
          '<p>Al precio de equilibrio \\(P^*\\) se vacía el mercado (\\(Q_d = Q_s\\)): por encima aparece <em>excedente de oferta</em> y presión a la baja; por debajo aparece <em>escasez</em> y presión al alza. La estática comparativa analiza choques en 3 pasos: (1) qué curva se desplaza, (2) en qué dirección, (3) nuevo cruce \\((Q^*, P^*)\\).</p>' +
          '<p>Cuando ocurren <strong>choques simultáneos</strong> (ej. baja la oferta y sube la demanda), una de las dos variables cambia con certeza (\\(\\uparrow P^*\\)), mientras la otra (\\(Q^*\\)) depende de cuál desplazamiento fue mayor (efecto <em>ambiguo</em>).</p>',
        keyTakeaway: 'En choques dobles nunca afirmes dirección segura para ambas variables; siempre queda exactamente una determinada y una ambigua.',
      },
      {
        subtitle: '3. Elasticidades (precio, ingreso, cruzada) y paradoja de la cosecha',
        source: 'Mankiw Cap. 5 · CORE §7.2, §7.5, §8.7–8.8 (Petróleo y Quinoa)',
        body:
          '<p>La <strong>elasticidad precio de la demanda</strong> mide sensibilidad porcentual (por bienes sustitutos cercanos, necesidad vs. lujo, proporción del gasto y horizonte temporal). Con demanda <em>inelástica</em> (\\(|\\varepsilon_d| < 1\\)), precio y gasto total \\(IT = P \\cdot Q\\) van en la misma dirección; una buena cosecha que baja los precios agrícolas reduce los ingresos de los agricultores.</p>' +
          '<p>Además: la <strong>elasticidad ingreso</strong> (\\(\\varepsilon_Y\\)) distingue bienes normales (\\(> 0\\)) de inferiores (\\(< 0\\)); la <strong>elasticidad cruzada</strong> (\\(\\varepsilon_{XY}\\)) distingue sustitutos (\\(> 0\\)) de complementos (\\(< 0\\)); y la oferta es más elástica en el largo plazo.</p>',
        keyTakeaway: 'Una recta lineal tiene pendiente constante, pero su elasticidad puntual cambia a lo largo de toda la recta (elástica arriba, unitaria al centro, inelástica abajo).',
      },
      {
        subtitle: '4. Controles de precios e incidencia fiscal',
        source: 'Mankiw Cap. 6 · CORE §8.12–8.13 · A. Dube · Campos-Vázquez 2015',
        body:
          '<p>Un <strong>techo de precio</strong> (máximo legal) solo es restrictivo si se impone <em>debajo</em> de \\(P^*\\), generando escasez crónica, filas y deterioro de calidad. Un <strong>piso de precio</strong> (mínimo legal) solo restringe por <em>encima</em> de \\(P^*\\), creando excedente en modelos competitivos (aunque Arindrajit Dube y Campos-Vázquez matizan esto en mercados laborales con fricciones o monopsonio).</p>' +
          '<p>En impuestos unitarios \\(t\\), la <strong>incidencia legal</strong> (a quién cobra el fisco) es irrelevante: la carga económica siempre recae en mayor proporción sobre el lado más <em>inelástico</em> del mercado.</p>',
        keyTakeaway: 'Cuanto menor sea |εd| frente a εs, mayor proporción de cada peso de impuesto terminarán pagando los compradores en forma de mayor Pc.',
      },
    ],
    points: [
      '<strong>Estática comparativa en 3 pasos:</strong> (1) ¿oferta, demanda o ambas?, (2) ¿hacia qué dirección?, (3) nuevo \\((Q^*, P^*)\\). Con choques simultáneos, una variable tiene dirección segura y la otra queda ambigua.',
      '<strong>Elasticidad precio e ingreso total:</strong> \\(IT = P \\cdot Q\\). Si la demanda es <em>inelástica</em> (\\(|\\varepsilon_d| < 1\\)), subir \\(P\\) eleva \\(IT\\); si es <em>elástica</em> (\\(|\\varepsilon_d| > 1\\)), subir \\(P\\) reduce \\(IT\\).',
      '<strong>Controles de precios e incidencia:</strong> un techo solo restringe debajo de \\(P^*\\); un piso solo encima de \\(P^*\\). Paga más el lado más inelástico sin importar a quién cobre la ley.',
    ],
    graphGuide: {
      axes: 'Eje horizontal (\\(X\\)): cantidad \\(Q\\). Eje vertical (\\(Y\\)): precio \\(P\\) (\\(\\$ / \\text{unidad}\\)).',
      curves: 'Demanda decreciente y Oferta creciente. Cuanto más vertical una curva alrededor del equilibrio, más inelástica es; un impuesto genera una cuña vertical \\(t = P_c - P_v\\) a la izquierda de \\(Q^*\\).',
      shifts: 'Mover \\(P\\) del propio bien desliza un punto a lo largo de \\(D\\) u \\(O\\); cambiar ingreso, sustitutos o insumos desplaza horizontalmente toda la curva.',
    },
    formulaRole: 'Elasticidad puntual, arco, ingreso/cruzada e incidencia fiscal',
    formulaTex: '$$|\\varepsilon_d| = \\left|\\frac{dQ_d}{dP}\\right|\\frac{P}{Q} \\qquad \\varepsilon_{\\text{arco}} = \\frac{\\Delta Q / \\bar{Q}}{\\Delta P / \\bar{P}} \\qquad \\frac{\\Delta P_c}{t} = \\frac{\\varepsilon_s}{\\varepsilon_s + |\\varepsilon_d|}$$',
    formulas: [
      {
        name: 'Elasticidad precio puntual (con derivada)',
        when: 'Cuando tienes la ecuación explícita de la demanda Q(P)',
        tex: '$$|\\varepsilon_d| = \\left|\\frac{dQ_d}{dP}\\right| \\cdot \\frac{P}{Q}$$',
        variables: [
          { sym: '\\(|dQ_d/dP|\\)', desc: 'Pendiente absoluta de la demanda Q respecto a P' },
          { sym: '\\(P, Q\\)', desc: 'Precio y cantidad en el punto exacto de evaluación' },
        ],
        mathLang:
          'Multiplica la sensibilidad absoluta \\(|dQ_d/dP|\\) por la razón \\(P/Q\\). Aunque la recta tenga pendiente constante, la elasticidad cambia en cada punto.',
        interpretation:
          'Es mayor en precios altos (tramo superior elástico) e igual a 1 justo en el punto medio de una demanda lineal, donde se maximiza el ingreso total \\(IT\\).',
        example:
          'Si \\(Q_d = 100 - 2P\\) y evaluamos en \\(P = 20\\), entonces \\(Q = 60\\) y \\(|dQ_d/dP| = 2\\). Por tanto \\(|\\varepsilon_d| = 2 \\cdot (20/60) = 0.67 < 1\\) (tramo inelástico).',
        watchOut: 'Si te dan la demanda inversa \\(P = a - bQ\\), primero recuerda que \\(|dQ/dP| = 1/b\\), NO \\(b\\).',
      },
      {
        name: 'Elasticidad por método del punto medio (arco)',
        when: 'Cuando solo te dan dos observaciones (P₁, Q₁) y (P₂, Q₂)',
        tex: '$$\\varepsilon_{\\text{arco}} = \\frac{(Q_2 - Q_1) / \\bar{Q}}{(P_2 - P_1) / \\bar{P}} = \\frac{\\Delta Q / \\frac{Q_1 + Q_2}{2}}{\\Delta P / \\frac{P_1 + P_2}{2}}$$',
        variables: [
          { sym: '\\(\\bar{Q}, \\bar{P}\\)', desc: 'Promedio de cantidades y precios entre los dos puntos' },
          { sym: '\\(\\Delta Q, \\Delta P\\)', desc: 'Cambios absolutos (Q₂ − Q₁) y (P₂ − P₁)' },
        ],
        mathLang:
          'Divide el cambio porcentual de la cantidad entre el cambio porcentual del precio usando el promedio como base, garantizando el mismo resultado al subir o bajar el precio.',
        interpretation:
          'Si \\(|\\varepsilon_{\\text{arco}}| > 1\\), el efecto cantidad supera al efecto precio: subir precios recorta el ingreso total.',
        example:
          'Si el precio sube de $10 a $12 (\\(\\bar{P}=11\\)) y la cantidad baja de 100 a 90 (\\(\\bar{Q}=95\\)), entonces \\(\\varepsilon = (-10/95)/(2/11) \\approx -0.58\\): demanda inelástica.',
        watchOut: 'No dividas entre \\(Q_1\\) y \\(P_1\\) iniciales si la pregunta pide explícitamente el método del punto medio.',
      },
      {
        name: 'Elasticidad ingreso y elasticidad precio cruzada',
        when: 'Para clasificar bienes (normales vs. inferiores; sustitutos vs. complementos)',
        tex: '$$\\varepsilon_Y = \\frac{\\%\\Delta Q_X}{\\%\\Delta Y}, \\qquad \\varepsilon_{XY} = \\frac{\\%\\Delta Q_X}{\\%\\Delta P_Y}$$',
        variables: [
          { sym: '\\(\\varepsilon_Y\\)', desc: 'Positiva en bien normal (>1 en lujo); negativa en bien inferior' },
          { sym: '\\(\\varepsilon_{XY}\\)', desc: 'Positiva en sustitutos; negativa en complementos' },
        ],
        mathLang:
          'Mide el desplazamiento porcentual de la demanda de \\(X\\) ante cambios del 1% en el ingreso \\(Y\\) o en el precio de otro bien \\(P_Y\\).',
        interpretation:
          'Aquí el signo sí importa y NO se toma valor absoluto: permite predecir hacia qué lado salta la curva de demanda en estática comparativa.',
        example:
          'Si sube 10% el precio del pollo (\\(P_Y\\)) y la demanda de huevo (\\(Q_X\\)) crece 4%, \\(\\varepsilon_{XY} = +0.40 > 0\\): son bienes sustitutos.',
        watchOut: 'Nunca tomes valor absoluto en elasticidad ingreso ni cruzada porque perderías la distinción entre normal/inferior o sustituto/complemento.',
      },
      {
        name: 'Fracción del impuesto que pagan los compradores',
        when: 'Para predecir quién absorbe la carga económica de un impuesto unitario t',
        tex: '$$\\begin{gathered} \\frac{\\Delta P_c}{t} = \\frac{\\varepsilon_s}{\\varepsilon_s + |\\varepsilon_d|} \\\\[6pt] P_c - P_v = t \\end{gathered}$$',
        variables: [
          { sym: '\\(\\Delta P_c / t\\)', desc: 'Proporción del impuesto t que sube el precio al comprador' },
          { sym: '\\(\\varepsilon_s, |\\varepsilon_d|\\)', desc: 'Elasticidades de oferta y demanda en equilibrio' },
          { sym: '\\(P_c, P_v\\)', desc: 'Precio pagado por comprador y recibido neto por vendedor' },
        ],
        mathLang:
          'La proporción de la cuña fiscal \\(t\\) que recae sobre el consumidor aumenta cuanto más elástica es la oferta y cuanto más inelástica es la demanda.',
        interpretation:
          'Gráficamente mide qué tan empinado sube \\(P_c\\) respecto a \\(P^*\\) y cuánto baja \\(P_v\\): quien tiene menos alternativas para huir (curva más vertical) absorbe casi toda la cuña.',
        example:
          'Con \\(|\\varepsilon_d| = 0.5\\) y \\(\\varepsilon_s = 1.5\\), compradores pagan \\(1.5 / 2.0 = 75\\%\\); con \\(t = \\$4\\), \\(P_c\\) sube \\(\\$3\\) y \\(P_v\\) baja \\(\\$1\\).',
        watchOut: 'Verifica siempre que el lado legalmente gravado (comprador o vendedor) da exactamente el mismo \\(P_c\\), \\(P_v\\) y \\(Q_t\\).',
      },
    ],
    combinationNote:
      '<strong>Cómo combinarlas (Parcial CIDE):</strong> primero halla el equilibrio sin impuesto igualando \\(Q_d(P) = Q_s(P)\\); luego evalúa \\(|\\varepsilon_d|\\) y \\(\\varepsilon_s\\) en \\((Q^*, P^*)\\); finalmente usa la fórmula de incidencia para anticipar qué lado sufrirá el mayor cambio de precio antes de resolver el sistema con cuña \\(P_c - P_v = t\\).',
    pluralNote:
      '<strong>CORE §8.10 (Mercado de pescado de Fulton, K. Graddy) &amp; A. Dube:</strong> en mercados reales el poder de negociación, los costos de búsqueda y el monopsonio laboral explican por qué un salario mínimo moderado no siempre reduce empleo como predice el modelo competitivo puro.',
    coreLink: { label: 'CORE 2.0 Micro · Unidad 8', url: 'https://books.core-econ.org/the-economy/microeconomics/es/08-supply-demand-10-supply-demand-competitive-equilibrium.html' },
    simId: 'market',
    visual: {
      image: './assets/fig-micro-mercado.jpg',
      photoBadge: 'Harford — Escasez y precios',
      photoTitle: 'Escasez de ubicación y disposición a pagar',
      photoCaption: 'La renta de un punto de alto tráfico surge de los precios que el consumidor acepta pagar (Tim Harford, Cap. 1).',
      chart: 'inegi-huevo-inpc',
    },
  },
  {
    blockId: 'C',
    color: '#fbbf24',
    sessions: 'Sesiones 10–12',
    tags: ['Sesiones 10–12', 'Mankiw Caps. 7–9', 'CORE §4.5, §5.3, §8.5, §8.12', 'Chang Cap. 12'],
    title: 'Excedentes, eficiencia vs. equidad, impuestos y aranceles',
    coreIdea:
      'El equilibrio competitivo maximiza el excedente total (\\(\\EC + \\EP\\)), pero <strong>eficiencia de Pareto no implica justicia</strong>. Tanto un impuesto distorsivo como un arancel destruyen intercambios mutuamente beneficiosos (\\(\\PIE\\)).',
    theoryModules: [
      {
        subtitle: '1. Excedentes del consumidor/productor y teoremas del bienestar',
        source: 'Mankiw Cap. 7 · CORE §4.5, §5.3, §8.5 (V. Pareto)',
        body:
          '<p>El <strong>excedente del consumidor (\\(\\EC\\))</strong> mide el beneficio neto por pagar menos que la disposición máxima a pagar; el <strong>excedente del productor (\\(\\EP\\))</strong> mide la ganancia sobre el costo marginal. En ausencia de fallas de mercado, el equilibrio competitivo asigna el consumo a quienes más valoran el bien, la producción a firmas de menor costo y logra la cantidad máxima eficiente (\\(\\ET = \\EC + \\EP\\)).</p>' +
          '<p>Sin embargo, <strong>eficiencia de Pareto no equivale a equidad</strong>: existen infinitas asignaciones Pareto-eficientes muy desiguales. Además, CORE §5.3 distingue <em>equidad sustantiva</em> (resultado final) de <em>equidad procedimental</em> (reglas justas).</p>',
        keyTakeaway: 'Si el precio es fijo igual al equilibrio libre y un bien se asigna mediante subasta vs. sorteo, cambia quién captura el EC según liquidez y equidad.',
      },
      {
        subtitle: '2. Costo de los impuestos, crecimiento cuadrático de PIE y Curva de Laffer',
        source: 'Mankiw Cap. 8 · CORE §8.12–8.13 · Colchero et al. 2017 (IEPS)',
        body:
          '<p>Un impuesto unitario \\(t\\) abre una brecha \\(P_c - P_v = t\\), contrae la cantidad de \\(Q^*\\) a \\(Q_t\\) y reduce tanto \\(\\EC\\) como \\(\\EP\\) en más de lo que recauda el gobierno: esa pérdida neta se denomina <strong>Pérdida Irrecuperable de Eficiencia (\\(\\PIE\\))</strong> porque las unidades entre \\(Q_t\\) y \\(Q^*\\) dejaban ganancia mutua.</p>' +
          '<p>Debido a que tanto la altura (\\(t\\)) como la base (\\(\\Delta Q\\)) del triángulo crecen proporcionalmente con el impuesto, la pérdida crece con el cuadrado de la tasa (\\(\\PIE \\propto t^2\\)), y con impuestos muy altos la recaudación eventualmente cae (<strong>Curva de Laffer</strong>). En México, Colchero et al. (2017) documentaron un traspaso promedio de \\(\\$0.73\\) por cada \\(\\$1.00\\) de IEPS en zonas rurales.</p>',
        keyTakeaway: 'La PIE de un impuesto crece más rápido cuando oferta y demanda son elásticas (mayor contracción de Q) y cuadruplica si se duplica t.',
      },
      {
        subtitle: '3. Apertura comercial en país pequeño (exportador vs. importador)',
        source: 'Mankiw Cap. 9 · CORE Macro §9.11 · Chang Cap. 12',
        body:
          '<p>Comparando el precio interno sin comercio (\\(P_{\\text{aut}}\\)) con el precio mundial dado (\\(P_w\\)): si \\(P_w < P_{\\text{aut}}\\), al abrirse el precio interno cae a \\(P_w\\), el país <strong>importa</strong> \\(Q_d(P_w) - Q_s(P_w)\\), ganan consumidores y pierden productores locales, pero el excedente total \\(\\ET\\) sube netamente.</p>' +
          '<p>Si \\(P_w > P_{\\text{aut}}\\), el país <strong>exporta</strong>, ganan productores locales, pierden consumidores locales y también aumenta \\(\\ET\\). Los ganadores podrían compensar a los perdedores y aún conservar ganancias netas.</p>',
        keyTakeaway: 'El comercio internacional siempre aumenta el bienestar agregado de un país pequeño en competencia, aunque genera ganadores y perdedores internos.',
      },
      {
        subtitle: '4. Aranceles, dos triángulos de pérdida y Decreto México 2026',
        source: 'Mankiw Cap. 9 · Tarea 4 P3 · Parcial 2A/2B III.2',
        body:
          '<p>Al imponer un arancel unitario \\(\\tau\\) sobre las importaciones, el precio doméstico sube a \\(P_w + \\tau\\). Esto reduce el excedente del consumidor en cuatro regiones: un aumento de \\(\\EP\\) (productores locales), una pérdida por producir caro localmente lo que el mundo vendía más barato (<strong>triángulo de sobreproducción</strong>), recaudación aduanal (\\(\\tau \\cdot M_1\\)), y consumidores expulsados (<strong>triángulo de subconsumo</strong>).</p>' +
          '<p><strong>Aplicación México 2026 y Chang:</strong> encarecer arancelariamente insumos intermedios perjudica a industrias exportadoras nacionales; aunque Ha-Joon Chang (Cap. 12) defiende excepciones estratégicas de política industrial temporal.</p>',
        keyTakeaway: 'Un arancel es equivalente a un impuesto al consumo combinado con un subsidio a la producción doméstica: crea dos triángulos separados de PIE.',
      },
    ],
    points: [
      '<strong>Cuadre de bienestar fiscal:</strong> \\(\\Delta \\EC + \\Delta \\EP + \\Delta \\Rec = -\\PIE\\), donde \\(\\PIE = \\frac{1}{2} t (Q^* - Q_t) \\propto t^2\\) (duplicar el impuesto cuadruplica la pérdida de eficiencia).',
      '<strong>Apertura comercial (país pequeño):</strong> si \\(P_w < P_{\\text{aut}}\\), importa (ganan consumidores, sube \\(\\ET\\)); si \\(P_w > P_{\\text{aut}}\\), exporta (ganan productores, sube \\(\\ET\\)).',
      '<strong>Arancel \\(\\tau\\):</strong> eleva el precio interno a \\(P_w + \\tau\\) y crea <strong>dos triángulos de pérdida</strong>: sobreproducción interna ineficiente y subconsumo.',
    ],
    graphGuide: {
      axes: 'Cantidad \\(Q\\) en eje \\(X\\), precio \\(P\\) (\\(\\$\\)) en eje \\(Y\\). En comercio, traza la recta horizontal en \\(P_w\\) y (con arancel) otra paralela arriba en \\(P_w + \\tau\\).',
      curves: '\\(\\EC\\) es el triángulo bajo Demanda y arriba del precio; \\(\\EP\\) está arriba de Oferta y debajo del precio; recaudación es el rectángulo interior de ancho \\(Q_t\\) o \\(M_1\\) y altura \\(t\\) o \\(\\tau\\).',
      shifts: 'Con impuesto mayor (\\(t\\) sube), la cuña vertical se ensancha hacia la izquierda disminuyendo el rectángulo fiscal después del pico de Laffer y haciendo crecer cuadráticamente el triángulo de \\(\\PIE\\).',
    },
    formulaRole: 'Excedentes, cuadre contable fiscal y pérdida irrecuperable por arancel',
    formulaTex: '$$\\Delta \\EC + \\Delta \\EP + \\Rec = -\\PIE \\qquad \\PIE_{\\text{arancel}} = \\frac{1}{2}\\tau(Q_{s,1} - Q_{s,0}) + \\frac{1}{2}\\tau(Q_{d,0} - Q_{d,1})$$',
    formulas: [
      {
        name: 'Excedentes del consumidor y del productor (curvas lineales)',
        when: 'Para medir bienestar monetario en equilibrio libre o con impuesto',
        tex: '$$\\begin{gathered} \\EC = \\tfrac{1}{2}(P_{\\max} - P_c) Q \\\\[6pt] \\EP = \\tfrac{1}{2}(P_v - P_{\\min}) Q \\end{gathered}$$',
        variables: [
          { sym: '\\(P_{\\max}, P_{\\min}\\)', desc: 'Interceptos verticales de Demanda (en Q=0) y Oferta (en Q=0)' },
          { sym: '\\(P_c, P_v\\)', desc: 'Precios pagado por compradores y recibido neto por vendedores' },
          { sym: '\\(Q\\)', desc: 'Cantidad efectivamente transada en equilibrio' },
        ],
        mathLang:
          'Áreas de triángulos entre la curva de demanda y el precio pagado (\\(\\EC\\)), y entre el precio recibido y la curva de oferta (\\(\\EP\\)), integradas de \\(0\\) hasta \\(Q\\).',
        interpretation:
          'Cuantifican en pesos la ganancia neta de participar en el mercado frente a no operar en absoluto. El equilibrio sin cuñas maximiza \\(\\EC + \\EP\\).',
        example:
          'Si \\(P_{\\max}=100\\), \\(P_{\\min}=10\\), \\(P^*=55\\) y \\(Q^*=45\\), entonces \\(\\EC = \\frac{1}{2}(45)(45) = \\$1,012.5\\) y \\(\\EP = \\$1,012.5\\) (\\(\\ET = \\$2,025\\)).',
        watchOut: 'Si el intercepto vertical de una recta de oferta da negativo al evaluar \\(Q=0\\), recuerda tomar el corte positivo sobre el eje horizontal o integrar trapecios.',
      },
      {
        name: 'Pérdida irrecuperable (PIE) y cuadre fiscal exacto',
        when: 'Para comprobar que tus cálculos de bienestar no tienen errores aritméticos',
        tex: '$$\\begin{gathered} \\PIE = \\tfrac{1}{2} t (Q^* - Q_t) \\\\[6pt] \\Delta \\EC + \\Delta \\EP + \\Rec = -\\PIE \\end{gathered}$$',
        variables: [
          { sym: '\\(t\\)', desc: 'Impuesto unitario por unidad transada ($/u)' },
          { sym: '\\(Q^* - Q_t\\)', desc: 'Unidades expulsadas del mercado por la cuña fiscal' },
          { sym: '\\(\\Rec = t \\cdot Q_t\\)', desc: 'Recaudación fiscal total ($)' },
        ],
        mathLang:
          'La \\(\\PIE\\) es el área del triángulo perdido por las \\(Q^* - Q_t\\) unidades que ya no se comercian. La suma de variaciones de \\(\\EC\\), \\(\\EP\\) y recaudación debe cuadrar con \\(-\\PIE\\).',
        interpretation:
          'Demuestra contablemente que la recaudación no compensa toda la caída de excedentes privados: la brecha negativa es el costo muerto de distorsionar incentivos.',
        example:
          'Con \\(t = \\$10\\) la cantidad cae de 45 a 40: \\(\\Rec = 10 \\times 40 = \\$400\\) y \\(\\PIE = \\frac{1}{2}(10)(5) = \\$25\\). Con \\(\\Delta\\EC = -212.5\\) y \\(\\Delta\\EP = -212.5\\): \\(-212.5 - 212.5 + 400 = -25\\) ✓.',
        watchOut: 'El signo de \\(\\Delta\\EC + \\Delta\\EP + \\Rec\\) debe ser negativo igual a \\(-\\PIE\\); si te da positivo, invertiste una resta.',
      },
      {
        name: 'Pérdida de bienestar de un arancel (dos triángulos)',
        when: 'En país pequeño importador con precio mundial Pw y arancel τ',
        tex: '$$\\PIE_{\\text{arancel}} = \\underbrace{\\frac{1}{2}\\tau(Q_{s,1} - Q_{s,0})}_{\\text{sobreproducción}} + \\underbrace{\\frac{1}{2}\\tau(Q_{d,0} - Q_{d,1})}_{\\text{subconsumo}}$$',
        variables: [
          { sym: '\\(\\tau\\)', desc: 'Arancel unitario sobre importaciones ($/u)' },
          { sym: '\\(Q_{s,1} - Q_{s,0}\\)', desc: 'Aumento de producción nacional más costosa que Pw' },
          { sym: '\\(Q_{d,0} - Q_{d,1}\\)', desc: 'Caída del consumo nacional por precio mayor' },
        ],
        mathLang:
          'Suma de dos ineficiencias: recursos gastados en producir internamente más caro que \\(P_w\\) más consumidores expulsados cuya valoración superaba \\(P_w\\).',
        interpretation:
          'La recaudación es un rectángulo entre \\(Q_{s,1}\\) y \\(Q_{d,1}\\) (base = nuevas importaciones \\(M_1\\)); los dos flancos triangulares no los captura nadie.',
        example:
          'Tarea 4 P3 (Acero, \\(P_w=40\\), \\(\\tau=5\\)): \\(Q_s\\) sube de 70 a 85 y \\(Q_d\\) cae de 120 a 110 → \\(\\PIE = \\frac{1}{2}(5)(15) + \\frac{1}{2}(5)(10) = 37.5 + 25 = \\$62.5\\).',
        watchOut: 'Calcula primero si el arancel es prohibitivo (\\(P_w + \\tau \\ge P_{\\text{aut}}\\)): si supera la autarquía, el precio se topa en \\(P_{\\text{aut}}\\) y la recaudación cae a cero.',
      },
    ],
    combinationNote:
      '<strong>Regla de oro para tablas de bienestar:</strong> nunca entregues un problema fiscal sin correr la verificación \\(\\Delta\\EC + \\Delta\\EP + \\Rec = -\\PIE\\). Si no cuadra al centavo, revisa primero el signo de \\(P_v = P_c - t\\) o los interceptos \\(P_{\\max}, P_{\\min}\\).',
    pluralNote:
      '<strong>Chang Cap. 12 y Decreto Arancelario México 2026:</strong> los aranceles sobre <em>insumos intermedios</em> encarecen los costos de exportadores mexicanos; al mismo tiempo, Chang argumenta que la industria naciente y la seguridad estratégica explican debates reales más allá del modelo estático.',
    coreLink: { label: 'CORE 2.0 Micro · §8.12 Impuestos', url: 'https://books.core-econ.org/the-economy/microeconomics/es/08-supply-demand-12-effect-of-tax.html' },
    simId: 'trade',
    visual: {
      image: './assets/fig-micro-comercio.jpg',
      photoBadge: 'Mankiw Cap. 9 — Comercio global',
      photoTitle: 'Puertos, cadenas globales y aranceles',
      photoCaption: 'En un país pequeño, un arancel sobre insumos intermedios eleva costos locales y contrae importaciones.',
      chart: 'mankiw-laffer',
    },
  },
  {
    blockId: 'D',
    color: '#fb7185',
    sessions: 'Sesiones 13–14',
    tags: ['Sesiones 13–14', 'Mankiw Caps. 10–11', 'CORE §4.6 y §10', 'Parcial 2A/2B · Ostrom · Sandel'],
    title: 'Externalidades, Pigou, Coase, bienes públicos y Ostrom',
    coreIdea:
      'Cuando existen costos o beneficios sobre terceros no compensados, el mercado falla: sobreproduce externalidades negativas y subproduce positivas. Un <strong>impuesto pigouviano igual al daño marginal externo elimina la ineficiencia</strong>.',
    theoryModules: [
      {
        subtitle: '1. Externalidades negativas vs. positivas y eficiencia social',
        source: 'Mankiw Cap. 10 · CORE §10.2–10.4 · Ladrilleras y Vacunas',
        body:
          '<p>Una <strong>externalidad</strong> surge cuando una acción de producción o consumo afecta el bienestar de un tercero sin recibir ni pagar compensación. Si es negativa (humo de ladrilleras), el costo marginal social excede al privado (\\(\\mathrm{CMg}_S = \\mathrm{CMg}_P + e\\)) y el mercado produce demasiado (\\(Q_m > Q_{\\text{opt}}\\)).</p>' +
          '<p>Si es positiva (vacunación contra influenza, educación, investigación), el beneficio marginal social supera al privado (\\(\\mathrm{BMg}_S = \\mathrm{BMg}_P + b\\)) y el mercado subproduce (\\(Q_m < Q_{\\text{opt}}\\)).</p>',
        keyTakeaway: 'La pérdida de eficiencia de una externalidad es el triángulo de transacciones con daño externo superior al beneficio neto privado.',
      },
      {
        subtitle: '2. Pigou vs. regulación comando-control, permisos y Teorema de Coase',
        source: 'Mankiw Cap. 10 · CORE §10.3–10.4 · Parcial 2A (I.5) · Cementeras',
        body:
          '<p>El <strong>impuesto pigouviano</strong> (\\(t^* = e\\)) o los <strong>permisos negociables</strong> internalizan el daño haciendo que reduzca emisiones primero quien tiene menor costo marginal de abatimiento (eficiencia en costos frente a un tope uniforme comando-control).</p>' +
          '<p>Según el <strong>Teorema de Coase</strong>, cuando los derechos de propiedad están claramente definidos y los <em>costos de transacción son bajos</em>, las partes negocian el nivel eficiente sin importar quién tenga el derecho inicial (criterio oficial Parcial 2A I.5). Falla cuando hay decenas o miles de afectados (polizón).</p>',
        keyTakeaway: 'Cuidado con sobre-gravar (t = 2e): destruye bienestar simétricamente igual que no intervenir; y Pigou eleva el bienestar agregado sin ser mejora de Pareto automática.',
      },
      {
        subtitle: '3. Bienes públicos, matriz congestionable y suma vertical',
        source: 'Mankiw Cap. 11 · CORE §10.6–10.7 · Parcial 2A/2B I.1',
        body:
          '<p>"Público" no describe quién financia u opera el bien sino no excluibilidad y no rivalidad. Un transporte público que cobra pasaje y se satura en hora pico es un <strong>bien público congestionable</strong>; una carretera gratuita pasa de bien público (sin tráfico) a recurso común (congestionada).</p>' +
          '<p>Para hallar la provisión eficiente de un bien público puro se suman verticalmente las disposiciones marginales a pagar (\\(\\sum \\mathrm{BMg}_i = \\mathrm{CMg}\\)), evitando la falla del <strong>polizón (free-rider)</strong>.</p>',
        keyTakeaway: 'Siempre verifica exclusión, rivalidad y congestión antes de clasificar cualquier infraestructura o servicio.',
      },
      {
        subtitle: '4. Recursos comunes, tragedia de acceso abierto y Ostrom',
        source: 'Mankiw Cap. 11 · CORE §4.6 (E. Ostrom) · M. Sandel Vídeo U10',
        body:
          '<p>En un recurso común no excluible y rival (acuíferos, bosques, pesquerías), cada usuario entra hasta igualar producto medio con su costo privado (\\(\\mathrm{IMe}(n) = c\\)), sobreexplotando frente al óptimo (\\(\\mathrm{IMg}(n^*) = c\\)). Se corrige fijando una licencia \\(\\tau^* = \\mathrm{IMe}(n^*) - c\\) o mediante gobernanza comunitaria policéntrica (8 principios de Elinor Ostrom).</p>',
        keyTakeaway: 'Sandel recuerda además que introducir precios o multas sobre bienes cívicos puede erosionar normas éticas de cooperación.',
      },
    ],
    points: [
      '<strong>Óptimo social con externalidad negativa:</strong> \\(\\mathrm{CMg}_S = \\mathrm{CMg}_P + e\\). Fijar \\(t = e\\) lleva a \\(Q_{\\text{opt}}\\), pero sobre-gravar (\\(t = 2e\\)) destruye tanto bienestar como no intervenir.',
      '<strong>Teorema de Coase:</strong> con derechos claros y costos de transacción bajos, la negociación privada alcanza eficiencia sin importar a quién se asigne el derecho (solo cambia la distribución).',
      '<strong>Matriz exclusión × rivalidad y Ostrom:</strong> "operado por el gobierno" ≠ bien público. Transporte con tarifa = bien congestionable; recursos comunes requieren licencia \\(\\tau^*\\) o gobernanza comunitaria de Ostrom.',
    ],
    graphGuide: {
      axes: 'Externalidad: cantidad \\(Q\\) en \\(X\\), costo/beneficio (\\(\\$\\)) en \\(Y\\). Recurso común: usuarios \\(n\\) en \\(X\\), captura promedio/marginal en \\(Y\\).',
      curves: 'La brecha vertical entre \\(\\mathrm{CMg}_S\\) y \\(\\mathrm{CMg}_P\\) mide el daño marginal externo \\(e\\). El triángulo de ineficiencia antes de corregir apunta hacia la izquierda desde \\(Q_m\\) hasta el vértice eficiente \\(Q_{\\text{opt}}\\).',
      shifts: 'Imponer un impuesto pigouviano \\(t = e\\) desplaza hacia arriba la curva privada de oferta \\(\\mathrm{CMg}_P + t\\) hasta hacerla coincidir exactamente con \\(\\mathrm{CMg}_S\\).',
    },
    formulaRole: 'Costo marginal social, Pigou, Coase, Suma vertical y Recursos comunes',
    classNote:
      '<strong>Del pizarrón de clase (Lago de acceso abierto, costo $8 mil):</strong><br>' +
      '• Con \\(F(n) = 24n - n^2\\) toneladas, precio $1 mil/ton y costo $8 mil/lancha: en <strong>acceso abierto</strong> entra hasta \\(\\pi_{\\text{ind}} = \\frac{F(n)}{n} - 8 = 24 - n - 8 = 0 \\implies \\mathbf{n = 16}\\) lanchas (renta neta = $0; \\(\\pi Mg_{16} = 16 - 2(16) = -16\\) mil).<br>' +
      '• <strong>Óptimo social:</strong> \\(IMg = 24 - 2n = 8 \\implies \\mathbf{n^* = 8}\\) lanchas, beneficio máximo <strong>$64 mil</strong> y licencia óptima \\(\\tau^* = 16 - 8 = \\mathbf{\\$8\\text{ mil}}\\). Se disipa el <strong>100%</strong> de la renta no por egoísmo moral, sino porque cada lancha ignora la externalidad de congestión que impone a las demás.',
    formulaTex: '$$\\mathrm{CMg}_S(Q) = \\mathrm{CMg}_P(Q) + e \\qquad \\sum_{i=1}^N \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg} \\qquad \\tau^* = \\mathrm{IMe}(n^*) - c$$',
    formulas: [
      {
        name: 'Costo marginal social e impuesto pigouviano óptimo',
        when: 'Cuando la producción genera un daño externo e por unidad a terceros',
        tex: '$$\\begin{gathered} \\mathrm{CMg}_S(Q) = \\mathrm{CMg}_P(Q) + e \\\\[6pt] P_d(Q_{\\text{opt}}) = \\mathrm{CMg}_S(Q_{\\text{opt}}) \\end{gathered}$$',
        variables: [
          { sym: '\\(\\mathrm{CMg}_P\\)', desc: 'Costo privado marginal de producción (curva de oferta)' },
          { sym: '\\(e\\)', desc: 'Daño marginal externo por cada unidad adicional ($)' },
          { sym: '\\(\\mathrm{CMg}_S\\)', desc: 'Costo social marginal verdadero' },
        ],
        mathLang:
          'Al sumar el daño marginal externo \\(e\\) al costo privado, se obtiene el verdadero costo social; igualarlo con la demanda determina \\(Q_{\\text{opt}}\\).',
        interpretation:
          'A diferencia de un impuesto en mercado sin fallas, un impuesto pigouviano ELIMINA un triángulo de pérdida de eficiencia en lugar de crearlo.',
        example:
          'Ladrilleras (Tarea 5 P1): \\(P_d = 100 - 0.5Q\\), \\(\\mathrm{CMg}_P = 20 + 0.5Q\\) y daño \\(e = \\$10\\). Sin impuesto \\(Q_m = 80\\); con \\(t^* = 10\\) cae a \\(Q_{\\text{opt}} = 70\\).',
        watchOut: 'Evaluar \\(t^*\\) al doble del daño (\\(t = 2e\\)) sobre-corrige el mercado y anula la ganancia social.',
      },
      {
        name: 'Bienestar social neto con externalidad negativa',
        when: 'Para comparar libre mercado, impuesto óptimo t = e y sobre-impuesto t > e',
        tex: '$$W(Q_t) = \\EC + \\EP + \\Rec - e \\cdot Q_t$$',
        variables: [
          { sym: '\\(\\EC, \\EP\\)', desc: 'Excedentes privados de compradores y vendedores ($)' },
          { sym: '\\(\\Rec\\)', desc: 'Recaudación fiscal del impuesto pigouviano ($)' },
          { sym: '\\(e \\cdot Q_t\\)', desc: 'Daño acumulado soportado por los terceros afectados ($)' },
        ],
        mathLang:
          'Suma excedentes privados más recaudación y resta el daño total \\(e \\cdot Q_t\\) sufrido fuera del mercado.',
        interpretation:
          'Muestra por qué el impuesto óptimo \\(t=e\\) maximiza \\(W\\) con una ganancia neta equivalente al triángulo \\(\\frac{1}{2}e(Q_m - Q_{\\text{opt}})\\).',
        example:
          'Ladrilleras: sin impuesto \\(W(80) = 1600+1600+0-800 = \\$2,400\\). Con \\(t=10\\), \\(W(70) = 1225+1225+700-700 = \\$2,450\\) (\\(+\\$50\\)).',
        watchOut: 'En externalidades positivas se suma \\(+b\\cdot Q\\) en lugar de restar daño.',
      },
      {
        name: 'Permisos negociables vs. regulación comando-control y Coase',
        when: 'Para igualar costos marginales de abatimiento entre dos empresas o validar Coase',
        tex: '$$\\mathrm{CMg}_{A}(q_A) = \\mathrm{CMg}_{B}(q_B) = P_{\\text{permiso}}, \\qquad \\text{Coase si } C_{\\text{trans}} \\ll \\text{Ganancia}$$',
        variables: [
          { sym: '\\(\\mathrm{CMg}_A, \\mathrm{CMg}_B\\)', desc: 'Costo marginal de reducir 1 unidad de emisión en firma A o B' },
          { sym: '\\(P_{\\text{permiso}}\\)', desc: 'Precio de equilibrio en el mercado de permisos' },
        ],
        mathLang:
          'Con permisos negociables ambas empresas igualan sus costos marginales de abatimiento, logrando la meta total de reducción al menor costo posible.',
        interpretation:
          'La empresa con abatimiento barato reduce más y vende permisos sobrantes a la empresa con abatimiento caro.',
        example:
          'Dos cementeras (Tarea 5 P3: \\(\\mathrm{CMg}_A = 2q\\), \\(\\mathrm{CMg}_B = 4q\\)): lograr igualar costos marginales cuesta mucho menos que imponer cuotas rígidas iguales.',
        watchOut: 'La negociación coasiana exige costos de transacción bajos: con muchas familias (ej. 40 hogares), el polizón bloquea el acuerdo.',
      },
      {
        name: 'Bienes públicos (suma vertical) y Recursos comunes (Ostrom)',
        when: 'Para hallar provisión óptima de cámaras o licencias pesqueras óptimas',
        tex: '$$\\sum_{i=1}^N \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg}, \\qquad \\mathrm{IMg}(n^*) = c, \\qquad \\tau^* = \\mathrm{IMe}(n^*) - c$$',
        variables: [
          { sym: '\\(\\mathrm{BMg}_i\\)', desc: 'Disposición a pagar del vecino i (truncada en 0)' },
          { sym: '\\(\\mathrm{IMe}, \\mathrm{IMg}\\)', desc: 'Captura promedio vs. marginal social en recurso común' },
          { sym: '\\(\\tau^*\\)', desc: 'Licencia óptima por usuario ($)' },
        ],
        mathLang:
          'Bienes públicos suman verticalmente disposiciones a pagar; recursos comunes detienen entrada cuando el aporte marginal iguala \\(c\\).',
        interpretation:
          'Rescata el excedente disipado en exceso de extracción y corrige la subprovisión de bienes compartidos sin rivalidad.',
        example:
          'Lago \\(F(n) = 24n - n^2\\), \\(c = 4\\): acceso libre \\(n = 20\\); óptimo \\(n^* = 10\\) con licencia \\(\\tau^* = 14 - 4 = 10\\) mil.',
        watchOut: 'Un transporte público estatal cobra pasaje y se congestiona: es bien público congestionable, NO bien público puro.',
      },
    ],
    combinationNote:
      '<strong>Conexión clave (Tarea 5 P1 + CORE §10.4):</strong> calcula primero \\(Q_m\\) (privado), luego \\(Q_{\\text{opt}}\\) (social), y finalmente evalúa \\(W\\) en ambos escenarios: observarás por qué \\(t = e\\) maximiza \\(W\\), mientras sobre-gravar con \\(t = 2e\\) genera una pérdida simétrica que anula la mejora.',
    pluralNote:
      '<strong>CORE §10.4 (Atención al examen):</strong> aunque el impuesto pigouviano eleva el bienestar total, <em>no es automáticamente una mejora de Pareto</em> respecto al equilibrio de mercado porque consumidores y productores pierden excedente salvo que la recaudación los compense.',
    coreLink: { label: 'CORE 2.0 Micro · Unidad 10', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'externality',
    visual: {
      image: './assets/fig-micro-pigou.jpg',
      photoBadge: 'Pigou — Transición limpia',
      photoTitle: 'Internalizar costos externos en el precio',
      photoCaption: 'Cuando el precio refleja el daño ambiental marginal (CMg social), el mercado migra hacia tecnologías limpias.',
      chart: 'mankiw-goods-matrix',
    },
  },
  {
    blockId: 'E',
    color: '#a78bfa',
    sessions: 'Sesiones 15–17',
    tags: ['Sesiones 15–17', 'Mankiw Caps. 13–15', 'CORE §7.3–7.8, §8.4', 'Apuntes págs. 1–4 · COFECE'],
    title: 'Costos, competencia perfecta, monopolio y monopsonio',
    coreIdea:
      'En competencia perfecta la firma toma el precio (\\(P = CMg\\)) y a largo plazo tiene beneficio económico cero. Con poder de mercado, el monopolista restringe cantidad donde \\(IMg = CMg < P\\) creando \\(\\PIE\\); el monopsonista laboral contrata menos empleo y paga menor salario.',
    theoryModules: [
      {
        subtitle: '1. Producción Q(L), costos promedio/marginales y envolvente LP',
        source: 'Mankiw Cap. 13 · CORE §7.3–7.4 · Apuntes págs. 1–2',
        body:
          '<p>Con capital \\(K\\) fijo en corto plazo, la función \\(Q(L)\\) muestra <em>producto marginal decreciente</em> (\\(PMg_L\\downarrow\\)), haciendo creciente el costo marginal \\(CMg = w/PMg_L\\). Mientras \\(CMg < CTP\\), el costo medio baja aunque \\(CMg\\) ya esté subiendo (Cocina Económica Prob. 1d); \\(CMg\\) corta a \\(CVP\\) y \\(CTP\\) exactamente en sus mínimos.</p>' +
          '<p>En largo plazo \\(Q = f(L, K)\\) permite variar el capital y elegir la planta óptima sobre la envolvente \\(CTP_{LP}\\) (economías de escala al bajar, deseconomías al subir).</p>',
        keyTakeaway: 'El beneficio económico resta explícitos e implícitos (sueldo alternativo y rendimiento del capital propio).',
      },
      {
        subtitle: '2. Competencia perfecta (Mankiw vs. CORE), cierre CP y equilibrio LP',
        source: 'Mankiw Cap. 14 · CORE §8.4, §8.10 · Apuntes págs. 1–2',
        body:
          '<p>Mankiw caracteriza competencia por precio único, libre entrada/salida y bienes homogéneos; CORE Econ exige además <strong>ausencia de externalidades</strong> y <strong>contratos completos</strong>. \\(IP = P\\) vale siempre, pero \\(IMg = P\\) solo en competencia perfecta.</p>' +
          '<p>La firma iguala \\(\\pi_{mg} = P - CMg = 0\\) en el tramo creciente de \\(CMg\\). Opera con pérdida en CP si \\(P \\ge \\min CVP\\) y solo cierra si \\(P < \\min CVP\\); en LP libre entrada lleva el precio a \\(\\min CTP_{LP}\\) (\\(\\pi_{\\text{econ}} = 0\\)).</p>',
        keyTakeaway: 'En el largo plazo el beneficio económico cero no significa ganancia contable cero: significa que los dueños ganan exactamente su costo de oportunidad.',
      },
      {
        subtitle: '3. Monopolio lineal, efecto precio (IMg = −92), Lerner y planificador',
        source: 'Mankiw Cap. 15 · Apuntes pág. 3 · Harford Cap. 2',
        body:
          '<p>Por el efecto precio sobre las unidades previas, \\(IMg < P\\) (con \\(Q=100\\to 101\\) bajando $9→$8, \\(IMg = -92\\)) y con demanda lineal \\(IMg = a - 2bQ\\). Iguala \\(IMg = CMg\\), sube a la demanda para fijar \\(P_m\\), genera \\(\\PIE\\) y nunca opera en tramo inelástico porque allí \\(IMg < 0\\) (Regla de Lerner).</p>' +
          '<p>En monopolios naturales (costos fijos gigantes, \\(CTP\\) decreciente), fijar \\(P = CMg\\) arroja pérdidas \\(-CF\\). El planificador central puede: (1) regular precios/colusión/fusiones horizontales, (2) propiedad estatal en monopolio natural, o (3) no hacer nada.</p>',
        keyTakeaway: 'La discriminación de precios (Harford Cap. 2) extrae excedente del consumidor pero puede reducir la PIE al atender más clientes.',
      },
      {
        subtitle: '4. Monopsonio laboral (CMgL = VPMgL) e Índice IHH (COFECE)',
        source: 'Apuntes pág. 4 · Tarea Bloque E P5 & P8 · COFECE 2018',
        body:
          '<p>Un comprador único de trabajo enfrenta oferta creciente \\(w = \\alpha + \\beta L\\) y costo marginal laboral con doble pendiente \\(CMg_L = \\alpha + 2\\beta L\\). Al igualar \\(CMg_L = VPMg_L\\), contrata menos trabajadores (\\(L_m < L^*\\)) a salario menor (\\(w_m < w^*\\)); un salario mínimo hasta \\(w^*\\) puede aumentar empleo. Para fusiones, COFECE evalúa \\(\\mathrm{IHH} = \\sum s_i^2\\) y \\(\\Delta\\mathrm{IHH} = 2 s_1 s_2\\).</p>',
        keyTakeaway: 'Observar que un salario mínimo no redujo empleo es consistente con monopsonio, aunque no es prueba única suficiente por sí sola.',
      },
    ],
    points: [
      '<strong>Geometría de costos:</strong> \\(CMg = \\Delta CT / \\Delta Q = w / PMg\\). El \\(CMg\\) corta a \\(CVMe\\) y \\(CMe\\) en sus mínimos. \\(IP = P\\) vale siempre; \\(IMg = P\\) solo en competencia.',
      '<strong>Cierre CP vs. salida LP:</strong> en CP opera mientras \\(P \\ge CVMe_{\\min}\\) (costos fijos hundidos); en LP sale si \\(P < CMe_{\\min}\\).',
      '<strong>Monopolio, Lerner, Monopsonio e IHH:</strong> \\(IMg = a - 2bQ\\), margen \\((P - CMg)/P = 1/|\\varepsilon_d|\\), monopsonio \\(CMg_L = VPMg_L\\) y concentración \\(\\mathrm{IHH} = \\sum s_i^2\\).',
    ],
    graphGuide: {
      axes: 'Costos/Monopolio: cantidad \\(Q\\) en \\(X\\), pesos (\\(P, CTP, CVP, CMg, IMg\\)) en \\(Y\\). Monopsonio: empleo \\(L\\) en \\(X\\), salario en \\(Y\\).',
      curves: 'Monopolio: \\(IMg\\) nace en el intercepto vertical de Demanda y cae al doble de pendiente. Monopsonio: \\(CMg_L\\) nace en \\(\\alpha\\) y sube al doble de pendiente que \\(w(L)\\).',
      shifts: 'Un aumento del salario \\(w\\) sube \\(CMg\\) y \\(CVP\\) hacia arriba; un alza de renta fija \\(CF\\) sube solo \\(CTP\\) sin mover \\(CMg\\). Un impuesto \\(t\\) al monopolista sube \\(CMg\\) en \\(t\\) y \\(P_m\\) en \\(t/2\\).',
    },
    classNote:
      '<strong>De tus apuntes de clase (págs. 1–4 y curvas LP):</strong><br>' +
      '• <strong>Mankiw vs. CORE (Competencia):</strong> ambos exigen precio único y muchos compradores/vendedores con libre entrada; CORE añade <strong>sin externalidades</strong> y <strong>contratos completos</strong>.<br>' +
      '• <strong>Ejemplo \\(IMg < 0\\):</strong> pasar de \\(Q_0=100, P_0=9\\) (\\(IT=900\\)) a \\(Q_1=101, P_1=8\\) (\\(IT=808\\)) da <strong>\\(IMg = -92\\)</strong>. Planificador ante monopolio: (1) regular precios/colusiones/fusiones horizontales; (2) propiedad estatal en monopolio natural; (3) no hacer nada.<br>' +
      '• <strong>Largo plazo (<code>CTP = CMe</code>):</strong> la envolvente de largo plazo es tangente por debajo a las curvas de corto plazo. <strong>Economías de escala</strong> (ej. CIDE: aprendizaje y reparto del gasto operativo) → tramo plano constante → <strong>deseconomías de escala</strong> (ej. UNAM: costos administrativos, I+D y marketing crecientes).<br>' +
      '• <strong>Mark-up y elasticidad punto en monopolio:</strong> el monopolio siempre opera donde la demanda es <strong>elástica</strong> (\\(|\\varepsilon_d| > 1\\)); desde \\(\\varepsilon_d = \\left|\\frac{\\Delta\\%Q}{\\Delta\\%P}\\right| = \\left|\\frac{Q_1-Q_0}{P_1-P_0}\\cdot\\frac{P_0}{Q_0}\\right| = \\left|\\frac{dQ^d}{dP}\\cdot\\frac{P^{\\text{monop}}}{Q^{\\text{monop}}}\\right|\\) se evalúa \\(\\frac{P^{\\text{monop}} - CMg}{P^{\\text{monop}}} = \\frac{1}{|\\varepsilon_d|}\\). <em>Ojo de apunte:</em> evalúa el cociente en el punto base \\(P_0/Q_0\\) (evita el lapsus manual \\(P_0/Q_1\\)).',
    formulaRole: 'Costos y cierre, Monopolio lineal, Lerner, Monopsonio e IHH',
    formulaTex: '$$P = CMg \\ge \\min CVP \\qquad IMg(Q_m) = CMg(Q_m) \\qquad \\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|} \\qquad \\mathrm{IHH} = \\sum_{i=1}^n s_i^2$$',
    formulas: [
      {
        name: 'Costos promedio, regla competitiva y cierre CP/LP',
        when: 'Para resolver tablas de costos, decidir producción o cierre temporal',
        tex: '$$\\begin{gathered} CTP = \\frac{CT}{Q} = CFP + CVP, \\qquad CMg = \\frac{\\Delta CV}{\\Delta Q} = \\frac{w}{PMg_L} \\\\[6pt] \\pi_{mg} = P - CMg = 0 \\quad (P \\ge \\min CVP \\;\\text{en CP},\\; P \\ge \\min CTP \\;\\text{en LP}) \\end{gathered}$$',
        variables: [
          { sym: '\\(CTP, CVP, CFP\\)', desc: 'Costo total, variable y fijo promedio por unidad ($/u)' },
          { sym: '\\(CMg\\)', desc: 'Costo marginal en tramo creciente ($/u)' },
          { sym: '\\(PMg_L\\)', desc: 'Producto marginal de la última trabajadora' },
        ],
        mathLang:
          '\\(CMg\\) corta en sus mínimos a \\(CVP\\) y \\(CTP\\). La empresa iguala precio a \\(CMg\\) siempre que cubra el costo variable mínimo.',
        interpretation:
          'Si \\(P \\in [\\min CVP, \\min CTP)\\) conviene seguir operando en corto plazo aunque pierda dinero porque reduce pérdidas por debajo del costo fijo.',
        example:
          'Ladrillera (\\(\\min CVP = 15, \\min CTP = 28, CF = 72\\)): a \\(P = 20\\) opera y pierde $47 mil (mejor que −$72 mil); en LP sale si \\(P < 28\\).',
        watchOut: 'Un \\(CF\\) mayor sube \\(CTP\\) pero deja intactos \\(CVP\\) y \\(CMg\\), así que no altera \\(q^*\\) de corto plazo.',
      },
      {
        name: 'Regla de oro del monopolio (demanda lineal) y PIE',
        when: 'Para encontrar Qm, Pm y pérdida de eficiencia de una firma con poder de mercado',
        tex: '$$\\begin{gathered} P(Q) = a - bQ \\implies \\mathrm{IMg}(Q) = a - 2bQ = \\mathrm{CMg}(Q) \\\\[6pt] \\PIE = \\frac{1}{2}(P_m - \\mathrm{CMg})(Q_c - Q_m) \\end{gathered}$$',
        variables: [
          { sym: '\\(Q_m, P_m\\)', desc: 'Cantidad y precio elegidos por el monopolista' },
          { sym: '\\(Q_c\\)', desc: 'Cantidad competitiva donde P = CMg' },
          { sym: '\\(\\PIE\\)', desc: 'Triángulo de bienestar perdido frente a competencia ($)' },
        ],
        mathLang:
          'El ingreso marginal tiene doble pendiente (\\(-2b\\)). Igualar \\(\\mathrm{IMg} = \\mathrm{CMg}\\) da \\(Q_m\\); luego evalúas \\(Q_m\\) en la <em>demanda</em> para leer \\(P_m\\).',
        interpretation:
          'El monopolista frena la producción antes de \\(Q_c\\) porque vender más obliga a abaratar todas las unidades previas.',
        example:
          'Autobuses (\\(P = 90 - 2Q, \\mathrm{CMg} = 10\\)): \\(90 - 4Q = 10 \\Rightarrow Q_m = 20, P_m = 50\\) y \\(\\PIE = \\frac{1}{2}(40)(20) = 400\\).',
        watchOut: 'Nunca leas \\(P_m\\) en la recta \\(\\mathrm{IMg}\\); sube siempre hasta la curva de DEMANDA en \\(Q_m\\).',
      },
      {
        name: 'Índice de Lerner y Monopsonio laboral',
        when: 'Para relacionar margen con elasticidad o hallar equilibrio laboral con comprador único',
        tex: '$$L = \\frac{P_m - \\mathrm{CMg}}{P_m} = \\frac{1}{|\\varepsilon_d|}, \\qquad w = \\alpha + \\beta L \\implies \\mathrm{CMg}_L = \\alpha + 2\\beta L = \\mathrm{VPMg}_L$$',
        variables: [
          { sym: '\\(L\\)', desc: 'Margen porcentual sobre el precio (0 a 1)' },
          { sym: '\\(\\mathrm{CMg}_L\\)', desc: 'Costo marginal laboral (doble pendiente que oferta salarial)' },
          { sym: '\\(\\mathrm{VPMg}_L\\)', desc: 'Demanda laboral de la empresa ($)' },
        ],
        mathLang:
          'El poder de sobreprecio varía inversamente con la elasticidad de demanda; en monopsonio laboral \\(\\mathrm{CMg}_L\\) dobla pendiente y reduce tanto empleo como salario.',
        interpretation:
          'Un monopolista siempre opera en el tramo elástico (\\(|\\varepsilon_d| > 1\\)); un monopsonista restringe contratación para contener salarios.',
        example:
          'Autobuses: \\(L = (50-10)/50 = 0.80 \\Rightarrow |\\varepsilon_d| = 1.25\\). Empacadora: \\(80 + 4L = 320 - 2L \\Rightarrow L_m = 40, w_m = 160\\).',
        watchOut: 'Que un salario mínimo moderado no baje el empleo concuerda con monopsonio, pero por sí solo no lo prueba exclusivamente.',
      },
      {
        name: 'Índice Herfindahl-Hirschman (IHH) y fusión horizontal',
        when: 'Para evaluar concentración de mercado (estándar COFECE)',
        tex: '$$\\mathrm{IHH} = \\sum_{i=1}^n s_i^2, \\qquad \\Delta \\mathrm{IHH} = 2\\cdot s_1 \\cdot s_2$$',
        variables: [
          { sym: '\\(s_i\\)', desc: 'Cuota porcentual de mercado de la empresa i (0 a 100)' },
          { sym: '\\(\\Delta\\mathrm{IHH}\\)', desc: 'Aumento de concentración tras fusión de 1 y 2' },
        ],
        mathLang:
          'Suma de los cuadrados de las cuotas de mercado porcentuales \\(s_i\\) (0 a 10,000 puntos). Al fusionarse 1 y 2 sube exactamente en \\(2 s_1 s_2\\).',
        interpretation:
          'Pondera con mayor severidad la dominancia de empresas grandes; arriba de 2,500 puntos suele considerarse mercado altamente concentrado.',
        example:
          'Cuotas 50%, 30%, 20%: \\(\\mathrm{IHH} = 2500 + 900 + 400 = 3,800\\). Fusionar las de 30% y 20% sube \\(\\Delta\\mathrm{IHH} = 2(30)(20) = 1,200\\) puntos.',
        watchOut: 'No eleves al cuadrado proporciones decimales (ej. 0.50); usa porcentajes enteros (50) para la escala COFECE de 0–10,000.',
      },
    ],
    combinationNote:
      '<strong>Secuencia completa de monopolio (4 pasos):</strong> (1) Deriva \\(\\mathrm{IMg}\\) desde \\(P(Q)\\); (2) resuelve \\(\\mathrm{IMg} = \\mathrm{CMg}\\) para \\(Q_m\\) y evalúa \\(P_m = P(Q_m)\\); (3) calcula el punto competitivo \\(P(Q_c) = \\mathrm{CMg}\\); (4) mide el daño social \\(\\PIE = \\frac{1}{2}(P_m - \\mathrm{CMg})(Q_c - Q_m)\\) y el margen de Lerner \\(L\\).',
    pluralNote:
      '<strong>COFECE (2018) &amp; Tim Harford Cap. 2:</strong> la discriminación de precios (cupones, horarios, versiones) captura excedente del consumidor pero puede ampliar acceso; en cárteles como el del Gas LP en México, sancionar colusión y abrir entrada ataca el problema de raíz mejor que un techo rígido.',
    coreLink: { label: 'CORE 2.0 Micro · Unidad 7', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'firm',
    visual: { chart: 'mankiw-cost-curves' },
  },
  {
    blockId: 'F',
    color: '#f472b6',
    sessions: 'Sesión 18',
    tags: ['Sesión 18', 'Lectura Oficial 2026', 'Mankiw Caps. 19–20', 'CORE §5.11–5.12 · INEGI 2025/26'],
    title: 'Desigualdad, pobreza multidimensional (INEGI), movilidad y redistribución',
    coreIdea:
      'La <em>desigualdad</em> mide cómo se reparte el total (Lorenz y Gini); la <em>pobreza</em> mide quién queda por debajo de un umbral. Desde <strong>julio de 2025 desapareció el CONEVAL y el INEGI mide oficialmente la pobreza multidimensional</strong> en México.',
    theoryModules: [
      {
        subtitle: '1. Curva de Lorenz, trapecios, Gini CORE vs. Lorenz y propiedades',
        source: 'Lectura Desigualdad 2026 §2 · CORE §5.12 · Lustig 2020',
        body:
          '<p>Ordenando ingresos de menor a mayor, la <strong>Curva de Lorenz</strong> traza porcentaje acumulado de población vs. ingreso acumulado. Con trapecios discretos, \\(G_{\\text{Lorenz}} = 1 - 2B = 2A\\). Como CORE §5.12 promedia diferencias entre pares distintos, arroja un Gini mayor en muestras chicas: \\(G_{\\text{CORE}} = G_{\\text{Lorenz}}\\cdot\\frac{n}{n-1}\\).</p>' +
          '<p>Por <em>invariancia de escala</em>, multiplicar todos los ingresos por una constante (o cobrar un impuesto proporcional parejo) NO cambia el Gini; solo las transferencias progresivas o sumas iguales +\\(c\\) lo reducen.</p>',
        keyTakeaway: 'El Gini mide proporciones relativas, no distancias absolutas en pesos (paradoja de Chile estudiada por Nora Lustig 2020).',
      },
      {
        subtitle: '2. Extinción de CONEVAL, medición oficial INEGI 2024–2026 y Hogar E',
        source: 'Lectura Desigualdad 2026 §3 · Comunicado INEGI 118/25',
        body:
          '<p>Desde julio de 2025 el <strong>INEGI</strong> sustituyó al extinto CONEVAL en la medición oficial de la pobreza multidimensional: cruza ingreso per cápita contra <strong>LPI</strong> (urbana sep 2026: $4,951.66) y <strong>LPEI</strong> ($2,590.61) con <strong>6 carencias sociales</strong> (rezago educativo, salud, seguridad social, vivienda, servicios básicos y alimentación).</p>' +
          '<p>En 2024 la pobreza bajó de 36.3% a <strong>29.6%</strong> (extrema 5.3%), pero subió <em>vulnerables por carencias</em> a <strong>32.2%</strong> y 48.2% carece de seguridad social. Trampa oficial: ingreso &lt; LPEI con menos de 3 carencias es pobreza <strong>moderada</strong>, no extrema.</p>',
        keyTakeaway: 'El ingreso urbano per cápita de $2,400 (< LPEI) con solo 1 carencia clasifica al Hogar E en pobreza moderada, nunca extrema.',
      },
      {
        subtitle: '3. Movilidad intergeneracional, selección positiva y brechas en México',
        source: 'CEEY ESRU-EMOVI 2023 · Arceo-Gómez & Campos-Vázquez 2014 · Esquivel 2015',
        body:
          '<p>Mankiw Cap. 20 distingue ingreso anual volátil frente a ingreso del ciclo de vida, mientras el CEEY (ESRU-EMOVI 2023) documenta baja movilidad en México: 50 de cada 100 nacidos en el quintil I permanecen ahí toda su vida y solo 2 llegan al quintil V.</p>' +
          '<p>Además, <strong>Arceo-Gómez &amp; Campos-Vázquez (2014)</strong> muestran que la brecha salarial bruta de género en México (6.1%) sube a <strong>26%</strong> al corregir por <em>selección positiva</em> femenina en el mercado laboral.</p>',
        keyTakeaway: 'En México dos cifras oficiales del Gini 2024 conviven sin contradecirse: 0.391 (INEGI hogares) y 42.6 (Banco Mundial por persona).',
      },
      {
        subtitle: '4. Filosofías distributivas (Utilitarismo, Rawls, Nozick) e incidencia fiscal',
        source: 'Mankiw Cap. 20 · CORE §4.5, §5.3 · Lectura Ej. 7',
        body:
          '<p><strong>Utilitarismo</strong> suma utilidades ponderando la utilidad marginal decreciente del ingreso; <strong>Rawls</strong> aplica el criterio <em>maximin</em> bajo el velo de ignorancia para proteger al peor situado (ambas buscan <em>equidad sustantiva</em>); el <strong>Libertarismo de Nozick</strong> defiende la <em>equidad procedimental</em> y solo avala procesos voluntarios legítimos.</p>' +
          '<p>En México, las transferencias mueven el cálculo contable de 0.450 a 0.391 (INEGI 2024), pero contabilidad no equivale a causalidad conductual y el impacto redistributivo neto sigue muy por debajo del promedio OCDE (~0.31).</p>',
        keyTakeaway: 'Duplicar los ingresos de toda la población abate la pobreza absoluta, pero deja invariantes el Coeficiente de Gini y la pobreza relativa.',
      },
    ],
    points: [
      '<strong>Curva de Lorenz, Gini y Factor CORE:</strong> \\(G_{\\text{Lorenz}} = 2A = 1 - 2B\\) y \\(G_{\\text{CORE}} = G_{\\text{Lorenz}}\\cdot\\frac{n}{n-1}\\). ENIGH 2024: INEGI <strong>0.391</strong> (hogares) vs. BM <strong>42.6</strong> (personas).',
      '<strong>Pobreza INEGI 2024–2026:</strong> pobreza <strong>29.6%</strong>, vulnerables por carencias <strong>32.2%</strong>, sin seguridad social <strong>48.2%</strong>. LPI urbana sep 2026 = $4,951.66; LPEI = $2,590.61 (pobreza extrema requiere 3+ carencias).',
      '<strong>Movilidad, selección y 3 filosofías:</strong> CEEY 2023 (50% persistencia Q1), selección positiva femenina (6.1% → <strong>26%</strong>), y Utilitarismo/Rawls vs. Nozick.',
    ],
    graphGuide: {
      axes: 'Curva de Lorenz: proporción acumulada de hogares (\\(0\\) a \\(1\\)) en \\(X\\), proporción acumulada de ingreso (\\(0\\) a \\(1\\)) en \\(Y\\).',
      curves: 'La diagonal de 45° es igualdad total; cuanto más se abomba la curva hacia la esquina inferior derecha, mayor área \\(A\\) y mayor desigualdad. La altura de cada escalón o pendiente del segmento \\(k\\) refleja el ingreso relativo del grupo \\(k\\).',
      shifts: 'Transferencias progresivas o suma igual +\\(c\\) elevan la curva hacia la diagonal; un impuesto proporcional no mueve ni un milímetro la curva de Lorenz.',
    },
    classNote:
      '<strong>De la Lectura Oficial de Desigualdad 2026 y apunte geométrico:</strong><br>' +
      '• <strong>Contabilidad vs. Causalidad (INEGI 2024):</strong> con transferencias el Gini es 0.391 y contablemente sin ellas sería 0.450, pero esa resta asume que nadie trabajaría o ahorraría distinto sin transferencias.<br>' +
      '• <strong>Trampa del Hogar E (Ej. 4):</strong> hogar urbano con $2,400 por persona (&lt; LPEI $2,590.61) y <strong>1 carencia</strong> está en pobreza <strong>moderada</strong>, pues extrema exige 3+ carencias.<br>' +
      '• <strong>Descomposición geométrica equivalente en Lorenz:</strong> graficando proporción acumulada de población (\\(X\\)) vs. riqueza (\\(Y\\)) en \\([0,1]\\), puedes descomponer la zona bajo la curva (\\(B\\) o área roja) en triángulos y rectángulos elementales (\\(A+B+C+\\dots\\)): \\(\\mathrm{Gini} = 2\\left(\\frac{1}{2} - \\text{Rojo}\\right)\\), idéntico a la fórmula de trapecios.',
    formulaRole: 'Gini por trapecios, Factor CORE, Matriz INEGI y Brechas',
    formulaTex: '$$G_{\\text{Lorenz}} = \\frac{A}{A + B} = 2A \\qquad G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}$$',
    formulas: [
      {
        name: 'Coeficiente de Gini por trapecios discretos',
        when: 'Para calcular el Gini exacto desde ingresos ordenados por hogares o deciles',
        tex: '$$B = \\frac{1}{n} \\sum_{k=1}^{n} \\frac{L_{k-1} + L_k}{2}, \\qquad G_{\\text{Lorenz}} = 2A = 1 - 2B$$',
        variables: [
          { sym: '\\(n\\)', desc: 'Número de hogares o grupos ordenados de menor a mayor' },
          { sym: '\\(L_k\\)', desc: 'Proporción acumulada del ingreso total hasta el grupo k' },
          { sym: '\\(B\\)', desc: 'Área bajo la curva de Lorenz (0 a 0.5)' },
        ],
        mathLang:
          'Cada grupo aporta \\(1/n\\) de base y altura promedio \\((L_{k-1}+L_k)/2\\); restar \\(2B\\) a 1 entrega directamente el Gini.',
        interpretation:
          'Resume en un número entre 0 y 1 qué tan concentrado está el ingreso respecto a un reparto perfectamente equitativo.',
        example:
          '5 hogares (2, 3, 5, 6, 24; total = 40): acumuladas \\(L = 0.05, 0.125, 0.25, 0.40, 1.00 \\Rightarrow B = 0.265 \\Rightarrow G = 1 - 0.53 = 0.47\\).',
        watchOut: 'Ordena los ingresos de menor a mayor antes de construir \\(L_k\\).',
      },
      {
        name: 'Relación exacta Gini CORE vs. Gini de Lorenz',
        when: 'Para comparar muestras pequeñas calculadas con CORE frente a cifras nacionales',
        tex: '$$G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}$$',
        variables: [
          { sym: '\\(G_{\\text{CORE}}\\)', desc: 'Gini usando diferencias entre pares distintos n(n−1)/2' },
          { sym: '\\(n\\)', desc: 'Número de observaciones o deciles' },
        ],
        mathLang:
          'Multiplica el Gini de Lorenz por \\(n/(n-1)\\) para pasar al criterio de pares distintos de CORE Econ.',
        interpretation:
          'Evita concluir falsamente que un municipio de pocos grupos es más desigual que el promedio nacional solo por usar la fórmula distinta.',
        example:
          'Municipio de \\(n=10\\) grupos con CORE 0.43 equivale a \\(0.43 \\times 9/10 = 0.387\\) Lorenz (cercano al 0.391 nacional de INEGI).',
        watchOut: 'Para ir de CORE a Lorenz multiplica por \\((n-1)/n\\), NO por \\(n/(n-1)\\).',
      },
      {
        name: 'Efecto redistributivo y propiedades del Gini',
        when: 'Para saber cómo cambian las desigualdades ante impuestos o transferencias',
        tex: '$$G(\\lambda x) = G(x), \\qquad G(x + c) < G(x), \\qquad \\Delta G_{\\text{fiscal}} = G_{\\text{mercado}} - G_{\\text{disp}}$$',
        variables: [
          { sym: '\\(\\lambda\\)', desc: 'Factor escalar común (ej. impuesto proporcional o inflación)' },
          { sym: '\\(c > 0\\)', desc: 'Transferencia uniforme positiva a cada hogar' },
        ],
        mathLang:
          'El Gini es invariante ante reescalamientos multiplicativos iguales para todos, y decrece cuando se suma un monto fijo igual o se aplican impuestos progresivos.',
        interpretation:
          'Explica por qué los sistemas fiscales europeos bajan el Gini de ~0.47 a ~0.31 mientras en México las transferencias apenas mueven 0.450 → 0.391.',
        example:
          'Cobrar 20% parejo a (1,2,3,4,10) mantiene \\(G = 0.40\\); cobrar tasas progresivas (0,0,10,20,30%) reduce \\(G\\) a \\(0.33\\).',
        watchOut: 'Reducir el Gini no implica automáticamente reducir las distancias absolutas en pesos si la economía crece rápido arriba (Lustig 2020).',
      },
      {
        name: 'Clasificación de Pobreza Multidimensional (INEGI 2025–2026)',
        when: 'Para clasificar hogares usando LPI, LPEI y 6 carencias sociales',
        tex: '$$\\begin{gathered} \\text{Pobreza moderada: } y < \\mathrm{LPI} \\;\\land\\; C \\ge 1 \\\\[6pt] \\text{Pobreza extrema: } y < \\mathrm{LPEI} \\;\\land\\; C \\ge 3 \\end{gathered}$$',
        variables: [
          { sym: '\\(y\\)', desc: 'Ingreso mensual per cápita ($)' },
          { sym: '\\(C\\)', desc: 'Número de carencias sociales (0 a 6)' },
        ],
        mathLang:
          'Exige privación simultánea de ingreso monetario y de al menos un derecho social (tres derechos para pobreza extrema).',
        interpretation:
          'Permite distinguir carencia de ingresos frente a falta de acceso a seguridad social (48.2% en 2024) o servicios básicos de vivienda.',
        example:
          'Hogar urbano con $2,400/persona (< LPEI $2,590.61) y 1 carencia: queda en <strong>pobreza moderada</strong>, no extrema.',
        watchOut: 'Un hogar con \\(y \\ge \\mathrm{LPI}\\) y \\(C \\ge 1\\) es <em>vulnerable por carencias sociales</em> (32.2% en 2024), no pobre multidimensional.',
      },
    ],
    combinationNote:
      '<strong>Lectura rigurosa de datos (Lectura 2026 + INEGI):</strong> recuerda que duplicar todos los ingresos reduce la pobreza absoluta, pero deja intactos el Gini y la pobreza relativa; además no resuelve por sí solo carencias sociales como seguridad social (48.2%).',
    pluralNote:
      '<strong>INEGI vs. CONEVAL (reforma dic 2024 / jul 2025) &amp; Lustig (2020):</strong> aunque la serie 2018–2024 mantiene continuidad metodológica bajo el INEGI, el debate institucional contrapone economías de escala estadísticas contra la independencia técnica de un evaluador autónomo separado.',
    coreLink: { label: 'CORE 2.0 Micro · §5.11–5.12 Desigualdad', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'market',
    visual: { chart: 'inegi-pobreza-2024' },
  },
];
