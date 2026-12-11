/**
 * superlab-examen-intensivo/content/bloques-teoria.js
 * Edicion Oficial CIDE v3 — Teoria Profunda, Formulas con Variables e Interpretacion,
 * Guias de Lectura Grafica y Apuntes de Clase para las 7 sesiones evaluadas (E1-E6).
 */

export const EXAM_BLOCKS = [
  { id: 'E1', short: 'E1 · Públicos y Comunes', label: 'E1 · Bienes Públicos, Congestionables y Recursos Comunes (Ostrom)', color: '#34d399', simId: 'comunes' },
  { id: 'E2', short: 'E2 · Costos y Competencia', label: 'E2 · Costos de Producción, Mankiw vs. CORE y Competencia Perfecta', color: '#38bdf8', simId: 'empresa-mono' },
  { id: 'E3', short: 'E3 · Monopolio y Monopsonio', label: 'E3 · Monopolio, Lerner, Monopsonio e IHH (COFECE)', color: '#a78bfa', simId: 'empresa-mono' },
  { id: 'E4', short: 'E4 · Desigualdad y Pobreza', label: 'E4 · Lorenz/Gini, Pobreza INEGI 2025–26, Movilidad y 3 Filosofías', color: '#f472b6', simId: 'lorenz' },
  { id: 'E5', short: 'E5 · Medición del PIB', label: 'E5 · 3 Enfoques del PIB, Nominal vs. Real, Deflactor (Paasche) y Cociente', color: '#22d3ee', simId: 'pib-deflactor' },
  { id: 'E6', short: 'E6 · INPC y Fisher', label: 'E6 · Canasta INPC (Laspeyres), Ponderadores, Compuesta y Fisher', color: '#fbbf24', simId: 'inpc-fisher' },
];

export const TEORIA_EXAM = [
  {
    blockId: 'E1',
    color: '#34d399',
    sessions: 'Mar 13 oct',
    tags: ['Mar 13 oct', 'Mankiw Cap. 11', 'CORE Micro §10.6–10.7, §4.6', 'Parcial 2A/2B · Ostrom · Sandel'],
    title: 'Bienes públicos, congestionables y tragedia de los comunes',
    coreIdea:
      '<strong>Criterio indispensable del Parcial 2:</strong> "público" <em>no</em> describe quién paga u opera el bien, sino dos propiedades económicas del bien mismo: <strong>no excluibilidad</strong> y <strong>no rivalidad</strong>. Según el nivel de congestión, un mismo bien físico cambia de casilla.',
    theoryModules: [
      {
        subtitle: '1. Matriz 2×2 de exclusión, rivalidad y bienes congestionables',
        source: 'Mankiw Cap. 11 · CORE §10.7 · Parcial 2A/2B I.1',
        body:
          '<p>Un bien es <strong>excluible</strong> si es técnica o legalmente posible impedir su uso a quien no paga; es <strong>rival</strong> si el consumo de una persona reduce la cantidad o calidad disponible para otra. De aquí nacen cuatro categorías: <em>bienes privados</em> (excluibles y rivales: comida), <em>bienes club</em> o monopolios naturales (excluibles y no rivales: televisión de paga), <em>recursos comunes</em> (no excluibles y rivales: acuíferos, pesca en lago) y <em>bienes públicos puros</em> (no excluibles y no rivales: defensa nacional, alumbrado, conocimiento básico).</p>' +
          '<p><strong>Matiz oficial CIDE:</strong> el transporte público estatal cobra pasaje (excluible) y se satura en hora pico (parcialmente rival), por lo que cae en <strong>bienes públicos congestionables</strong> (junto con parques, bibliotecas o autopistas de cuota). Una carretera sin casetas es bien público a las 11 a.m. sin tráfico, pero recurso de acceso abierto a las 8 a.m. por congestión.</p>',
        keyTakeaway: 'Evalúa siempre exclusión + rivalidad del bien y su nivel de congestión; nunca clasifiques por si el proveedor es el gobierno o una empresa.',
      },
      {
        subtitle: '2. Suma vertical (Regla de Samuelson) y problema del polizón',
        source: 'Mankiw Cap. 11 · CORE §10.6 · Tarea Bloque D',
        body:
          '<p>En bienes privados sumamos las cantidades demandadas horizontalmente a cada precio; en bienes públicos <em>todos consumen la misma cantidad \\(Q\\) al mismo tiempo</em>, por lo que sumamos <strong>verticalmente</strong> las disposiciones marginales a pagar (\\(\\mathrm{BMg}_i\\)) para hallar el beneficio marginal social y compararlo con el \\(\\mathrm{CMg}\\).</p>' +
          '<p>El mercado privado subprovee porque ninguna persona puede ser excluida tras pagarse el bien: surge el incentivo de actuar como <strong>polizón (free-rider)</strong> y esperar a que otro financie la provisión.</p>',
        keyTakeaway: 'Que ningún individuo valore el bien por encima de su costo total no significa que sea ineficiente producirlo: importa la suma vertical colectiva.',
      },
      {
        subtitle: '3. Tragedia de los comunes: IMe vs. IMg y Elinor Ostrom',
        source: 'Mankiw Cap. 11 · CORE §4.6 · Lago Común',
        body:
          '<p>Cuando un recurso valioso carece de exclusión, cada usuario entra mientras la captura <em>promedio</em> supere su costo privado (\\(\\mathrm{IMe}(n) = c\\)), ignorando la <strong>externalidad de congestión</strong> que reduce la productividad de los demás pescadores o extractores. El equilibrio de acceso abierto disipa las rentas sociales (ganancia agregada cae hacia cero).</p>' +
          '<p>El óptimo social exige igualar el producto <em>marginal</em> social al costo (\\(\\mathrm{IMg}(n^*) = c\\)). Más allá de privatizar o estatizar, <strong>Elinor Ostrom</strong> identificó 8 principios de diseño para que comunidades autogobernadas sostengan reglas de uso, monitoreo y sanciones graduadas.</p>',
        keyTakeaway: 'El exceso de usuarios ocurre porque cada nuevo entrante captura el producto medio en lugar de internalizar el deterioro sobre el promedio de todos.',
      },
      {
        subtitle: '4. Límites morales de los mercados y bienes cívicos',
        source: 'M. Sandel (Vídeo U10) · CORE §4.6',
        body:
          '<p>Aunque las licencias o permisos permiten internalizar externalidades de congestión, <strong>Michael Sandel</strong> advierte dos objeciones contra mercantilizar toda asignación escasa: el argumento de la <em>desigualdad</em> (quien tiene menor ingreso queda excluido incluso si valora mucho el bien) y el de la <em>corrupción moral</em> (introducir pagos monetarios puede desplazar motivaciones cívicas intrínsecas, como ocurre al multar retrasos en guarderías o comprar derechos de contaminación sin estigma).</p>',
        keyTakeaway: 'Para el juicio crítico CIDE, evalúa no solo si un mecanismo asigna por precios sino qué incentivos o normas cívicas transforma.',
      },
    ],
    points: [
      '<strong>Matriz CORE §10.7 (Solucionarios Parcial 2A/2B):</strong> transporte público = <em>bien público congestionable</em>; saber que lavarse las manos evita contagios = bien público puro; Periférico sin casetas cambia de bien público (11 a.m.) a recurso común (8 a.m.).',
      '<strong>Provisión eficiente (suma vertical):</strong> \\(\\sum_i \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg}\\). El mercado falla por el incentivo del <strong>polizón (free-rider)</strong>.',
      '<strong>Recursos comunes (\\(F(n) = An - n^2\\)):</strong> acceso libre llega a \\(\\mathrm{IMe} = c\\); óptimo social en \\(\\mathrm{IMg} = c\\). Se corrige con licencia \\(\\tau^* = \\mathrm{IMe}(n^*) - c\\), derechos de propiedad o reglas comunitarias de Ostrom.',
    ],
    graphGuide: {
      axes: 'Eje horizontal (\\(X\\)): número de unidades del bien público \\(Q\\) o usuarios/lanchas \\(n\\) sobre el recurso común. Eje vertical (\\(Y\\)): pesos ($) por unidad o por usuario (\\(\\mathrm{BMg}, \\mathrm{IMe}, \\mathrm{IMg}, c\\)).',
      curves: 'Para bienes públicos la demanda social se construye sumando alturas verticalmente (\\(\\sum \\mathrm{BMg}_i\\)). Para recursos comunes, \\(\\mathrm{IMg}\\) cae al doble de pendiente que \\(\\mathrm{IMe}\\); la renta social máxima \\((n^*)\\) es el rectángulo de altura \\(\\mathrm{IMe}(n^*) - c\\) y base \\(n^*\\).',
      shifts: 'Si sube el costo de entrada \\(c\\) o se cobra licencia \\(\\tau\\), la línea horizontal de costo privado sube paralelamente, reduciendo el exceso de usuarios desde \\(n_{\\text{libre}}\\) hasta \\(n^*\\).',
    },
    classNote:
      '<strong>Pizarrón de clase — Lago de acceso abierto con costo $8 mil (Pizarrones 1–4, 6–7):</strong><br>' +
      '• Captura total \\(F(n) = 24n - n^2\\), cada tonelada vale $1 mil y operar una lancha cuesta <strong>$8 mil</strong>:<br>' +
      '• <strong>(a) Acceso abierto (ganancia/n \\(\\ge 0\\)):</strong> \\(\\frac{24n - n^2}{n} - 8 = 0 \\implies 24 - n - 8 = 0 \\implies \\mathbf{n = 16}\\) lanchas (ganancia neta del lago = $0: se disipa el <strong>100%</strong> de la renta óptima).<br>' +
      '• <strong>(b) Óptimo social (\\(IMg = CMg\\)):</strong> \\(\\max (24n - n^2 - 8n) \\implies 24 - 2n = 8 \\implies \\mathbf{n^* = 8}\\) lanchas (renta óptima = <strong>$64 mil</strong>; licencia \\(\\tau^* = 16 - 8 = \\$8\\) mil). En \\(n = 16\\), el beneficio marginal es negativo: <strong>\\(\\pi Mg_{16} = 16 - 2(16) = -16\\)</strong> mil.<br>' +
      '• <strong>Pregunta clave #4 de clase:</strong> la sobreexplotación NO depende de que los pescadores sean egoístas, sino de que miran la captura promedio e <em>ignoran la externalidad de congestión</em> que imponen a los demás.',
    formulaRole: 'Regla de Samuelson (suma vertical), acceso libre vs. óptimo común y licencia',
    formulaTex: '$$\\sum_{i=1}^{N} \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg} \\qquad \\mathrm{IMg}(n^*) = c \\qquad \\tau^* = \\mathrm{IMe}(n^*) - c$$',
    formulas: [
      {
        name: 'Condición de eficiencia para bienes públicos (Suma vertical)',
        when: 'Para hallar la cantidad óptima de cámaras, alumbrado o defensa',
        tex: '$$\\sum_{i=1}^{N} \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg}(Q^*)$$',
        variables: [
          { sym: '\\(\\mathrm{BMg}_i\\)', desc: 'Disposición marginal a pagar del individuo i ($)' },
          { sym: '\\(N\\)', desc: 'Número total de beneficiarios no excluidos' },
          { sym: '\\(Q^*\\)', desc: 'Cantidad socialmente eficiente del bien público' },
          { sym: '\\(\\mathrm{CMg}\\)', desc: 'Costo marginal de proveer una unidad extra ($)' },
        ],
        mathLang:
          'Todos los ciudadanos disfrutan simultáneamente la misma cantidad \\(Q\\); por eso sumas verticalmente sus valoraciones marginales e igualas al costo marginal.',
        interpretation:
          'Económicamente mide el valor conjunto de una unidad compartida: conviene instalar otra cámara o farola mientras el beneficio colectivo sumado supere el costo de construirla, aunque ninguna persona sola pagaría el total.',
        example:
          'Tarea 5 (3 vecinos con \\(\\mathrm{BMg} = 30-5n,\\; 25-5n,\\; 20-5n\\), cámara = $35): la 2.ª cámara aporta \\(20+15+10 = \\$45 > \\$35\\) y la 3.ª \\(15+10+5 = \\$30 < \\$35\\) → óptimo = 2 cámaras.',
        watchOut: 'Trunca siempre valores negativos de \\(\\mathrm{BMg}_i\\) en 0 antes de sumar (nadie aporta valoración negativa a la suma si ya está saciado).',
      },
      {
        name: 'Acceso libre vs. Óptimo social en Recursos Comunes (Lago)',
        when: 'Para calcular sobreexplotación en acceso abierto y cantidad óptima',
        tex: '$$\\begin{gathered} \\text{Acceso libre: } \\mathrm{IMe}(n_{\\text{libre}}) = \\frac{F(n)}{n} = c \\\\[6pt] \\text{Óptimo social: } \\mathrm{IMg}(n^*) = F\'(n^*) = c \\end{gathered}$$',
        variables: [
          { sym: '\\(F(n)\\)', desc: 'Producción o captura total del recurso con n usuarios ($)' },
          { sym: '\\(\\mathrm{IMe}\\)', desc: 'Ingreso o captura promedio por usuario ($/usuario)' },
          { sym: '\\(\\mathrm{IMg}\\)', desc: 'Aporte neto marginal al producto total ($/usuario)' },
          { sym: '\\(c\\)', desc: 'Costo privado por usuario o lancha ($)' },
        ],
        mathLang:
          'Con acceso abierto entran usuarios mientras la captura promedio cubra el costo privado \\(c\\); el óptimo detiene la entrada cuando la captura marginal iguala \\(c\\).',
        interpretation:
          'En el plano \\((n, \\$)\\), el cruce de \\(c\\) con \\(\\mathrm{IMe}\\) queda a la derecha del cruce con \\(\\mathrm{IMg}\\). Esa diferencia \\(n_{\\text{libre}} - n^*\\) mide las lanchas redundantes que erosionan las rentas del recurso.',
        example:
          'Con \\(F(n) = 24n - n^2\\) y \\(c = 4\\): acceso libre \\(24 - n = 4 \\Rightarrow n = 20\\) (ganancia = 0); óptimo \\(24 - 2n = 4 \\Rightarrow n^* = 10\\) (ganancia = $100 mil).',
        watchOut: 'La pendiente de \\(\\mathrm{IMg}(n)\\) para función cuadrática es el doble que la de \\(\\mathrm{IMe}(n)\\): si \\(\\mathrm{IMe} = A - n\\), entonces \\(\\mathrm{IMg} = A - 2n\\).',
      },
      {
        name: 'Licencia o cuota pigouviana sobre el recurso común',
        when: 'Para hacer coincidir el equilibrio de acceso libre con el óptimo n*',
        tex: '$$\\tau^* = \\mathrm{IMe}(n^*) - c$$',
        variables: [
          { sym: '\\(\\tau^*\\)', desc: 'Cuota o licencia óptima por usuario ($)' },
          { sym: '\\(\\mathrm{IMe}(n^*)\\)', desc: 'Ingreso promedio evaluado en el óptimo social ($)' },
          { sym: '\\(c\\)', desc: 'Costo privado sin licencia ($)' },
        ],
        mathLang:
          'Fija la licencia igual a la brecha vertical entre \\(\\mathrm{IMe}\\) y \\(c\\) justo en el óptimo \\(n^*\\), elevando el costo privado efectivo a \\(c + \\tau^*\\).',
        interpretation:
          'Gráficamente la cuota convierte la externalidad de congestión en un costo explícito: recauda \\(\\tau^* \\cdot n^*\\), monto igual a toda la renta neta recuperada del recurso común.',
        example:
          'Con \\(n^* = 10\\), \\(\\mathrm{IMe}(10) = 14\\) → licencia óptima \\(\\tau^* = 14 - 4 = 10\\) mil por lancha (recauda $100 mil = ganancia social total).',
        watchOut: 'No evalúes \\(\\mathrm{IMe}\\) en \\(n_{\\text{libre}}\\) (ahí vale exactamente \\(c\\) y te daría licencia cero); evalúala siempre en \\(n^*\\).',
      },
    ],
    combinationNote:
      '<strong>Clave de examen (Solucionarios Parcial 2A/2B):</strong> en Verdadero/Falso sobre clasificación de bienes, la respuesta exige mencionar siempre las <em>dos dimensiones</em> (exclusión y rivalidad) y señalar que la rivalidad depende del nivel de congestión, no solo del objeto físico o de quién lo opera.',
    pluralNote:
      '<strong>M. Sandel (Vídeo U10) &amp; E. Ostrom (§4.6):</strong> Sandel advierte que asignar bienes cívicos exclusivamente mediante precio puede corromper normas sociales no monetarias, mientras Ostrom documenta cómo la gobernanza comunitaria policéntrica resuelve dilemas comunes.',
    coreLink: { label: 'CORE 2.0 Micro · §10.6–10.7 y §4.6', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'comunes',
    visual: { chart: 'mankiw-goods-matrix' },
  },
  {
    blockId: 'E2',
    color: '#38bdf8',
    sessions: 'Jue 15 & Mar 20 oct',
    tags: ['Jue 15 & Mar 20 oct', 'Mankiw Caps. 13–14', 'CORE Micro §7.3–7.4, §8.4', 'Apuntes págs. 1–2'],
    title: 'Costos de producción, Mankiw vs. CORE y mercados competitivos',
    coreIdea:
      'La función de producción de corto plazo \\(Q(L)\\) es cóncava (\\(PMg_L\\) decreciente con capital \\(K\\) fijo), lo que vuelve crecientes a los costos totales. La empresa maximiza donde el beneficio marginal es cero (\\(\\pi_{mg} = P - CMg = 0 \\implies P = CMg\\)) en el tramo creciente de \\(CMg\\).',
    theoryModules: [
      {
        subtitle: '1. Costos explícitos vs. implícitos y función de producción Q(L)',
        source: 'Mankiw Cap. 13 · CORE §7.3 · Apuntes pág. 1',
        body:
          '<p>El economista mide el <strong>costo de oportunidad total</strong> de producir: suma erogaciones monetarias directas (<em>costos explícitos</em>: salarios, renta, insumos) y alternativas sacrificadas sin salida de efectivo (<em>costos implícitos</em>: sueldo alternativo del dueño y rendimiento del capital propio). Por ello \\(\\pi_{\\text{econ}} = 0\\) significa que la empresa rinde exactamente igual que la mejor alternativa.</p>' +
          '<p>En el <strong>corto plazo</strong> el capital \\(K\\) está fijo; al contratar trabajadores adicionales \\(L\\), la función \\(Q(L)\\) crece cada vez menos (\\(PMg_L = \\Delta Q/\\Delta L\\) decreciente), haciendo que el costo marginal \\(CMg = w/PMg_L\\) aumente.</p>',
        keyTakeaway: 'Un negocio con ganancia contable positiva puede tener pérdida económica si el tiempo o capital del dueño rinden más en otra actividad.',
      },
      {
        subtitle: '2. Geometría de costos (CFP, CVP, CTP, CMg) y envolvente LP',
        source: 'Mankiw Cap. 13 · CORE Ampliación 7.4 · Apuntes págs. 1–2',
        body:
          '<p>El costo total se descompone en \\(CT = CF + CV\\). Al dividir entre \\(Q\\) resultan: \\(CFP = CF/Q\\) (siempre decreciente, tiende a cero), \\(CVP = CV/Q\\) (forma de U), y \\(CTP = CFP + CVP\\) (forma de U). Como \\(\\Delta CF = 0\\), \\(CMg = \\Delta CT/\\Delta Q = \\Delta CV/\\Delta Q\\).</p>' +
          '<p><strong>Relación promedio-marginal:</strong> siempre que la última unidad cueste menos que el promedio (\\(CMg < CTP\\)), el promedio baja aunque \\(CMg\\) esté subiendo; por ello \\(CMg\\) corta exactamente a \\(CVP\\) y \\(CTP\\) en sus puntos mínimos. En el <strong>largo plazo</strong> \\(Q = f(L, K)\\) permite variar la escala de planta: \\(CTP_{LP}\\) es la envolvente inferior de las curvas de corto plazo (economías de escala al bajar, deseconomías al subir).</p>',
        keyTakeaway: 'La escala eficiente de planta es exactamente el volumen Q donde CMg iguala al mínimo de CTP.',
      },
      {
        subtitle: '3. Competencia perfecta: Mankiw vs. CORE e ingresos IP vs. IMg',
        source: 'Mankiw Cap. 14 · CORE §8.4, §8.10 · Apuntes pág. 1',
        body:
          '<p>Mankiw caracteriza la competencia perfecta con precio único (tomadores de precios), libre entrada y salida, y bienes homogéneos. CORE Econ añade explícitamente dos requisitos institucionales críticos: <strong>ausencia de externalidades</strong> y <strong>contratos completos</strong> (que suelen fallar en trabajo y crédito).</p>' +
          '<p><strong>Diferencia de pizarrón:</strong> \\(IP = IT/Q = P\\) es una identidad válida para <em>toda</em> empresa; en cambio \\(IMg = \\Delta IT/\\Delta Q = P\\) vale <em>únicamente</em> cuando la empresa es precio-aceptante.</p>',
        keyTakeaway: 'Igualar P = CMg solo maximiza beneficios en empresas competitivas (donde IMg = P) y en el tramo creciente del CMg.',
      },
      {
        subtitle: '4. Cierre temporal (CP), salida del mercado (LP) y equilibrio LP',
        source: 'Mankiw Cap. 14 · Ladrillera & Walras §8.10 · Apuntes pág. 2',
        body:
          '<p>En el corto plazo los costos fijos \\(CF\\) están <em>hundidos</em>: cerrar evita únicamente los \\(CV\\). Por tanto conviene operar aunque haya pérdidas siempre que el precio cubra los costos variables medios (\\(P \\ge \\min CVP\\)). Solo cierra temporalmente si \\(P < \\min CVP\\).</p>' +
          '<p>En el <strong>largo plazo</strong> todos los insumos son ajustables y ningún costo es fijo: si \\(\\pi_{\\text{econ}} > 0\\) entran firmas (oferta se desplaza a la derecha y \\(P\\) baja); si \\(P < \\min CTP_{LP}\\) salen firmas hasta que \\(P = \\min CTP_{LP}\\) y el beneficio económico se vuelve cero.</p>',
        keyTakeaway: 'Curva de oferta CP = tramo de CMg arriba de min CVP; curva de oferta LP horizontal en P = min CTP con firmas idénticas.',
      },
    ],
    points: [
      '<strong>Notación de pizarrón (Apuntes pág. 1):</strong> \\(CTP = CT/Q\\), \\(CVP = CV/Q\\), \\(CFP = CF/Q\\) (siempre decreciente) y \\(CMg = \\Delta CV / \\Delta Q = \\Delta CT / \\Delta Q\\) (porque \\(\\Delta CF = 0\\)). Que \\(CMg\\) esté subiendo <em>no</em> hace subir de inmediato a \\(CTP\\) mientras \\(CMg < CTP\\).',
      '<strong>Ingreso promedio vs. Ingreso marginal:</strong> \\(IP = \\frac{P\\cdot Q}{Q} = P\\) se cumple <em>siempre</em>, sea o no competitiva la firma. En cambio \\(IMg = \\frac{\\Delta IT}{\\Delta Q} = P\\) vale <em>solo</em> para empresas competitivas precio-aceptantes.',
      '<strong>Corto vs. Largo Plazo (Apuntes pág. 2):</strong> en corto plazo \\(K\\) está fijo y solo cierras temporalmente si \\(P < \\min CVP\\). En largo plazo \\(Q = f(L, K)\\) permite variar el capital y elegir la planta óptima sobre la envolvente de \\(CTP_{LP}\\), con libre entrada llevando el precio a \\(\\min CTP_{LP}\\) (\\(\\pi_{\\text{econ}} = 0\\)).',
    ],
    graphGuide: {
      axes: 'Eje horizontal (\\(X\\)): producción \\(Q\\) de la empresa. Eje vertical (\\(Y\\)): costos y precio por unidad (\\(\\$ / \\text{unidad}\\)).',
      curves: '\\(CMg\\) tiene pendiente positiva en el tramo relevante y cruza desde abajo tanto a \\(CVP\\) como a \\(CTP\\) justo en sus mínimos. La línea horizontal del precio \\(P\\) es simultáneamente demanda individual, \\(IP\\) e \\(IMg\\) de la firma competitiva.',
      shifts: 'Un cambio en el precio de mercado \\(P\\) mueve horizontalmente la recta de precio y nos desplaza <em>sobre</em> \\(CMg\\); un cambio en salarios \\(w\\) o tecnología desplaza toda la familia \\(CMg, CVP, CTP\\). Un aumento de \\(CF\\) desplaza \\(CTP\\) hacia arriba sin mover \\(CMg\\) ni \\(CVP\\).',
    },
    classNote:
      '<strong>¿Qué caracteriza a un mercado competitivo? (Apuntes pág. 1 — Mankiw vs. CORE Econ):</strong><br>' +
      '<table class="class-note-table"><thead><tr><th>Criterio</th><th>Mankiw</th><th>CORE Econ</th></tr></thead><tbody>' +
      '<tr><td>1. Precio único</td><td>Tomadores de precios</td><td>✓ Igual</td></tr>' +
      '<tr><td>2. Muchos compradores y vendedores</td><td>Libre entrada y salida al mercado</td><td>✓ Igual</td></tr>' +
      '<tr><td>3. Externalidades / bienes</td><td>Bienes homogéneos (+/−)</td><td>Exige <strong>sin externalidades</strong></td></tr>' +
      '<tr><td>4. Contratos</td><td>No lo enfatiza explícitamente</td><td>Exige <strong>contratos completos</strong></td></tr>' +
      '</tbody></table><br>' +
      '<strong>Envolvente de Costos Medios de Largo Plazo (<code>CTP = CMe</code>, Apuntes foto 2):</strong><br>' +
      '• <strong>Economías de escala</strong> (tramo descendente, <em>"una unidad más cuesta menos en promedio"</em>): surgen por <strong>aprendizaje</strong> y por <strong>dividir el gasto operativo en más unidades</strong> (ejemplo de clase: <strong>CIDE</strong>).<br>' +
      '• <strong>Economías constantes de escala</strong> (fondo plano) y <strong>Deseconomías de escala</strong> (tramo ascendente, <em>"cada unidad cuesta más y más"</em>): surgen por costos crecientes de operación —<strong>administrativos</strong>, <strong>investigación y desarrollo</strong> y <strong>marketing</strong>— (ejemplo de clase: <strong>UNAM</strong>).<br>' +
      '• <em>Nota del cuaderno:</em> "Monopolio va a operar donde la demanda sea elástica."',
    formulaRole: 'Beneficio económico, costos promedio/marginales y reglas de cierre',
    formulaTex: '$$\\pi_{\\text{econ}} = IT - (C_{\\text{exp}} + C_{\\text{imp}}) \\qquad CMg = \\frac{\\Delta CV}{\\Delta Q} = \\frac{w}{PMg_L} \\qquad P = CMg \\ge \\min CVP$$',
    formulas: [
      {
        name: 'Beneficio económico vs. beneficio contable',
        when: 'Para decidir si conviene permanecer en una industria en el largo plazo',
        tex: '$$\\begin{gathered} \\pi_{\\text{cont}} = IT - C_{\\text{exp}} \\\\[6pt] \\pi_{\\text{econ}} = \\pi_{\\text{cont}} - C_{\\text{imp}} \\end{gathered}$$',
        variables: [
          { sym: '\\(IT\\)', desc: 'Ingreso total P × Q ($)' },
          { sym: '\\(C_{\\text{exp}}\\)', desc: 'Costos con desembolso monetario ($)' },
          { sym: '\\(C_{\\text{imp}}\\)', desc: 'Costos de oportunidad sin flujo de caja ($)' },
          { sym: '\\(\\pi_{\\text{econ}}\\)', desc: 'Excedente sobre la mejor alternativa ($)' },
        ],
        mathLang:
          'Resta del ingreso total primero los pagos efectivos y después el costo de oportunidad del tiempo del dueño y del capital invertido.',
        interpretation:
          'Un \\(\\pi_{\\text{econ}} > 0\\) atrae nuevas empresas en el largo plazo; un \\(\\pi_{\\text{econ}} = 0\\) indica equilibrio de libre entrada donde recursos se remuneran exactamente a su costo de oportunidad.',
        example:
          'Cocina económica (Tarea Bloque E): \\(IT = 1,500\\), \\(C_{\\text{exp}} = 1,150\\), \\(C_{\\text{imp}} = 300 + 40 = 340 \\Rightarrow \\pi_{\\text{econ}} = +10 > 0\\) (conviene seguir).',
        watchOut: 'Nunca olvides sumar tanto el salario alternativo del dueño como el rendimiento perdido sobre capital propio invertido en la empresa.',
      },
      {
        name: 'Familia de curvas de costos y escala eficiente',
        when: 'Para relacionar CTP, CVP, CFP y CMg en corto y largo plazo',
        tex: '$$\\begin{gathered} CTP = \\frac{CT}{Q} = CFP + CVP, \\qquad CMg = \\frac{\\Delta CV}{\\Delta Q} = \\frac{w}{PMg_L} \\\\[6pt] \\text{Escala eficiente: } CMg = \\min CTP \\end{gathered}$$',
        variables: [
          { sym: '\\(CTP, CVP, CFP\\)', desc: 'Costos totales, variables y fijos por unidad ($/u)' },
          { sym: '\\(CMg\\)', desc: 'Costo de producir una unidad adicional ($/u)' },
          { sym: '\\(w\\)', desc: 'Salario por trabajador ($/trabajador)' },
          { sym: '\\(PMg_L\\)', desc: 'Producto marginal del trabajo (u/trabajador)' },
        ],
        mathLang:
          '\\(CMg\\) es inversamente proporcional a \\(PMg_L\\) y corta tanto a \\(CVP\\) como a \\(CTP\\) exactamente en sus mínimos.',
        interpretation:
          'Gráficamente, la diferencia vertical entre \\(CTP\\) y \\(CVP\\) es \\(CFP = CF/Q\\), que se estrecha conforme crece \\(Q\\). Cuando la productividad marginal cae, la curva \\(CMg\\) acelera hacia arriba.',
        example:
          'Fábrica de ladrillos (\\(CF = 72, CV = q^3 - 10q^2 + 40q\\)): \\(\\min CVP = 15\\) en \\(q = 5\\) y escala eficiente \\(\\min CTP = 28\\) en \\(q = 6\\).',
        watchOut: 'Un incremento en el costo fijo \\(CF\\) sube \\(CTP\\) y desplaza la escala eficiente, pero NO altera ni en un peso la curva \\(CMg\\) ni \\(CVP\\).',
      },
      {
        name: 'Regla competitiva (πmg = 0) y cierre temporal vs. salida',
        when: 'Para encontrar cantidad óptima, ganancia geométrica y umbral de operación',
        tex: '$$\\pi_{mg} = P - CMg = 0 \\implies P = CMg \\quad (\\text{con } P \\ge \\min CVP \\text{ en CP})$$',
        variables: [
          { sym: '\\(P\\)', desc: 'Precio único de mercado ($/u)' },
          { sym: '\\(CMg\\)', desc: 'Costo marginal en el tramo creciente ($/u)' },
          { sym: '\\(\\min CVP\\)', desc: 'Precio mínimo de cierre temporal CP ($/u)' },
          { sym: '\\(\\pi\\)', desc: 'Área del rectángulo (P − CTP) × q ($)' },
        ],
        mathLang:
          'Si \\(P < \\min CVP\\), cada unidad pierde más que su costo variable y conviene cerrar (perdiendo solo \\(CF\\)). En largo plazo sale si \\(P < \\min CTP\\).',
        interpretation:
          'En la gráfica, el beneficio \\(\\pi = (P - CTP(q^*)) \\cdot q^*\\) es exactamente el área del rectángulo entre la recta horizontal \\(P\\) y la altura de \\(CTP\\) en la cantidad \\(q^*\\).',
        example:
          'Con \\(\\min CVP = 15\\) y \\(\\min CTP = 28\\): a \\(P = 20\\) opera en corto plazo (pierde $47 mil < $72 mil de \\(CF\\)); a \\(P = 12\\) cierra.',
        watchOut: 'Si una ecuación cuadrática \\(CMg(q) = P\\) arroja dos raíces, elige siempre la raíz en el tramo CRECIENTE de \\(CMg\\).',
      },
    ],
    combinationNote:
      '<strong>Trampa de pizarrón y Tarea (Prob. 1d):</strong> en el ejemplo de la Cocina Económica, al pasar de 1 a 2 cocineras el \\(CMg\\) sube de $5.00 a $6.67, ¡pero el \\(CTP\\) <em>baja</em> de $8.00 a $7.43 porque $6.67 sigue debajo del promedio!',
    pluralNote:
      '<strong>H. Simon (§6.1) &amp; L. Walras (§8.10):</strong> CORE añade las condiciones de ausencia de externalidades y contratos completos porque en el trabajo y el crédito reales los contratos suelen ser incompletos.',
    coreLink: { label: 'CORE 2.0 Micro · §7.3–7.4 y §8.4', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'empresa-mono',
    visual: { chart: 'mankiw-cost-curves' },
  },
  {
    blockId: 'E3',
    color: '#a78bfa',
    sessions: 'Jue 22 oct',
    tags: ['Jue 22 oct', 'Mankiw Cap. 15', 'CORE Micro §7.6–7.8, §7.12', 'Apuntes págs. 3–4 · COFECE'],
    title: 'Monopolio, poder de mercado, monopsonio laboral e IHH',
    coreIdea:
      'En monopolio el precio está limitado por la demanda \\(D: P = f(Q)\\) y \\(Q\\) se determina igualando \\(IMg = CMg\\). Como vender una unidad extra obliga a bajar el precio de <em>todas</em> las anteriores, \\(IMg\\) tiene el doble de pendiente que la demanda y puede volverse incluso muy negativo.',
    theoryModules: [
      {
        subtitle: '1. Origen del poder de mercado y monopolio natural',
        source: 'Mankiw Cap. 15 · CORE §7.6 · Apuntes pág. 3',
        body:
          '<p>El monopolio surge por barreras a la entrada: control exclusivo de un recurso, derechos legales (patentes/concesiones), costos de red en plataformas digitales (Ej. 7.6 CORE) o <strong>economías de escala</strong>. Cuando los costos fijos son tan elevados que una sola empresa abastece el mercado al menor \\(CTP\\) posible frente a dividir la producción entre varias firmas, nace un <strong>monopolio natural</strong> (redes de agua, transmisión eléctrica).</p>' +
          '<p>Como el \\(CTP\\) decrece continuamente, \\(CMg < CTP\\) en todo el tramo relevante: obligar al monopolista natural a cobrar \\(P = CMg\\) genera pérdidas seguras equivalentes al menos a parte de sus costos fijos.</p>',
        keyTakeaway: 'El monopolista es fijador de precio limitado por la curva de demanda: no puede elegir precio alto y cantidad alta al mismo tiempo.',
      },
      {
        subtitle: '2. Efecto precio vs. efecto cantidad (IMg = −92) y Regla de Lerner',
        source: 'Apuntes pág. 3 · Mankiw Cap. 15 · CORE §7.5–7.8',
        body:
          '<p>Al expandir ventas de \\(Q\\) a \\(Q+1\\), ocurren dos fuerzas opuestas: el <em>efecto producción</em> (+nuevo precio) y el <em>efecto precio</em> (bajar el precio en \\(\\Delta P\\) a todas las \\(Q\\) unidades previas). Por eso siempre \\(IMg < P\\), y en tramos inelásticos el efecto precio domina tanto que \\(IMg < 0\\) (en tus apuntes: de 100 a 101 unidades bajando de $9 a $8, \\(IMg = 808 - 900 = -92\\)).</p>' +
          '<p>Con demanda lineal \\(P = a - bQ\\), \\(IT = aQ - bQ^2\\) e \\(IMg = a - 2bQ\\). En el óptimo \\(IMg = CMg\\), el poder de fijar precio por encima de costo se mide con el <strong>Índice de Lerner</strong> \\(L = (P_m - CMg)/P_m = 1/|\\varepsilon_d|\\), demostrando que un monopolista nunca opera en el tramo inelástico.</p>',
        keyTakeaway: 'Pasos infalibles: (1) halla Qm igualando IMg = CMg; (2) sube verticalmente hasta la demanda P(Qm) para leer Pm; no confundas Pm con CMg.',
      },
      {
        subtitle: '3. Pérdida de Eficiencia (PIE), discriminación y 3 opciones del Estado',
        source: 'Apuntes pág. 3 · Harford Cap. 2 · CORE §7.8',
        body:
          '<p>Al restringir \\(Q_m < Q_c\\) y cobrar \\(P_m > CMg\\), el monopolio transfiere parte del excedente del consumidor al beneficio monopolista y destruye ganancias de comercio entre unidades donde \\(P > CMg\\), creando el triángulo de <strong>Pérdida Irrecuperable de Eficiencia (PIE)</strong>. (Con <em>discriminación de precios</em> —cobrar distinto según disposición a pagar, como cafeterías o aerolíneas en Harford Cap. 2— sube el beneficio y puede reducir la PIE).</p>' +
          '<p>Tus apuntes sintetizan las <strong>3 salidas del planificador central</strong>: (1) regular precios, perseguir colusiones y vigilar fusiones horizontales; (2) propiedad pública en monopolios naturales; o (3) no intervenir si la distorsión estatal supera la falla privada.</p>',
        keyTakeaway: 'El monopolio NO tiene curva de oferta (la relación P-Q depende de la elasticidad de la demanda). La ganancia del monopolista NO es PIE: la PIE es lo que nadie se lleva.',
      },
      {
        subtitle: '4. Monopsonio laboral (CMgL = VPMgL) e Índice IHH (COFECE)',
        source: 'Apuntes pág. 4 · Tarea Bloque E P5 & P8 · COFECE 2018',
        body:
          '<p>Un <strong>monopsonio</strong> es un comprador único en el mercado de factores (ej. única gran empacadora en un municipio). Como enfrenta oferta laboral creciente \\(w(L) = \\alpha + \\beta L\\), contratar a un trabajador extra obliga a subir el salario de los anteriores, haciendo que \\(CMg_L = \\alpha + 2\\beta L\\) suba al doble de pendiente. Iguala \\(CMg_L = VPMg_L\\), reduciendo tanto el empleo (\\(L_m < L^*\\)) como el salario (\\(w_m < w^*\\)). Un salario mínimo bien calibrado debajo de \\(w^*\\) aplana la oferta inicial y <em>aumenta</em> el empleo.</p>' +
          '<p>Para vigilar concentración empresarial, la autoridad (antes COFECE) calcula el <strong>IHH</strong> = \\(\\sum s_i^2\\) (tope teórico 10,000) y evalúa incrementos de fusiones con \\(\\Delta \\mathrm{IHH} = 2 s_1 s_2\\).</p>',
        keyTakeaway: 'Monopsonio en empleo funciona exactamente simétrico al monopolio en producto: restringe cantidad (L) y deprime precio (w) respecto a competencia.',
      },
    ],
    points: [
      '<strong>Monopolio, PIE y Regla de Lerner:</strong> con \\(P = a - bQ\\), \\(IMg = a - 2bQ\\). En \\(Q_m\\) cumple \\(\\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|}\\), reduce el \\(EC\\) y genera una pérdida irrecuperable de eficiencia (\\(\\mathrm{PIE}\\)). Un monopolio natural pierde dinero si se regula a \\(P = CMg\\).',
      '<strong>Monopsonio laboral (Apuntes pág. 4):</strong> enfrenta \\(w(L)\\) creciente, por lo que \\(CMg_L\\) <em>crece el doble de rápido</em>. Iguala \\(CMg_L = VPMg_L\\), contratando menos empleo (\\(L_m < L^*\\)) y pagando menor salario (\\(w_m < w^*\\)).',
      '<strong>Política de competencia (COFECE 2018 &amp; IHH):</strong> mide concentración con \\(\\mathrm{IHH} = \\sum s_i^2\\) (incremento de fusión horizontal: \\(\\Delta \\mathrm{IHH} = 2\\cdot s_1\\cdot s_2\\)), sanciona colusiones (cártel gas LP) y vigila mercados digitales (Ej. 7.6).',
    ],
    graphGuide: {
      axes: 'Monopolio: cantidad \\(Q\\) en eje \\(X\\), precio y costos (\\(\\$\\)) en eje \\(Y\\). Monopsonio: empleo \\(L\\) en eje \\(X\\), salario y \\(VPMg_L\\) en eje \\(Y\\).',
      curves: 'Monopolio: Demanda e \\(IMg\\) comparten el intercepto vertical \\(a\\), pero \\(IMg\\) cae el doble de rápido (corta el eje \\(X\\) a la mitad). La \\(\\mathrm{PIE}\\) es el triángulo entre Demanda, \\(CMg\\) y la brecha \\((Q_c - Q_m)\\). Monopsonio: \\(CMg_L\\) sube el doble de empinado que la oferta laboral \\(w(L)\\); el salario pagado \\(w_m\\) se lee bajando de \\(VPMg_L\\) hasta la curva \\(w(L)\\) en \\(L_m\\).',
      shifts: 'Un impuesto unitario \\(t\\) al monopolista desplaza hacia arriba \\(CMg\\) en \\(t\\): con demanda lineal y \\(CMg\\) constante, el precio monopolista sube exactamente en \\(t/2\\). En monopsonio, un salario mínimo \\(w_{\\min}\\) convierte la parte inicial de \\(CMg_L\\) en una recta horizontal hasta cruzar \\(w(L)\\).',
    },
    classNote:
      '<strong>De tus apuntes de clase (págs. 3–4):</strong><br>' +
      '• <strong>Por qué \\(IMg < P\\) (ejemplo numérico de clase):</strong> si vendes \\(Q_0 = 100\\) a \\(P_0 = 9\\) (\\(IT = 900\\)), y para vender \\(Q_1 = 101\\) debes bajar el precio a \\(P_1 = 8\\) para las 101 unidades (\\(IT = 808\\)), entonces <strong>\\(IMg = 808 - 900 = -92\\)</strong>.<br>' +
      '• <strong>¿Qué hace el planificador central benevolente "contra" el monopolio?</strong> (1) <em>Regularlo</em> vía políticas de competencia: regular precios, colusiones y fusiones (especialmente horizontales); (2) <em>que el Estado se lo quede</em> en monopolios naturales; o (3) <em>no hacer nada</em>.<br>' +
      '• <strong>Derivación de elasticidad punto en el margen de Lerner (Pizarrón 5 &amp; Apuntes foto 3):</strong><br>' +
      '\\(\\frac{P^{\\text{monop}} - CMg}{P^{\\text{monop}}} = \\frac{1}{|\\varepsilon_d|}\\), donde \\(\\varepsilon_d = \\left|\\frac{\\Delta\\%Q}{\\Delta\\%P}\\right| = \\left|\\frac{(Q_1-Q_0)/Q_0}{(P_1-P_0)/P_0}\\right| = \\left|\\frac{Q_1-Q_0}{P_1-P_0} \\cdot \\frac{P_0}{Q_0}\\right| = \\left|\\frac{dQ^d}{dP} \\cdot \\frac{P^{\\text{monop}}}{Q^{\\text{monop}}}\\right|\\) (en demanda lineal \\(\\frac{Q_1-Q_0}{P_1-P_0}\\) es constante e igual a la pendiente). <em>Alerta de cuaderno:</em> en tu hoja dice \\(P_0/Q_1\\) por lapsus; la razón exacta es \\(P_0/Q_0\\) como en el pizarrón.',
    formulaRole: 'Monopolio lineal, Margen de Lerner, Monopsonio e IHH',
    formulaTex: '$$IMg = a - 2bQ = CMg \\qquad \\frac{P - CMg}{P} = \\frac{1}{|\\varepsilon_d|} \\qquad CMg_L = VPMg_L \\qquad \\mathrm{IHH} = \\sum_i s_i^2$$',
    formulas: [
      {
        name: 'Equilibrio del monopolio lineal y Pérdida de Eficiencia (PIE)',
        when: 'Para hallar Qm, Pm, beneficio y PIE frente a competencia perfecta',
        tex: '$$\\begin{gathered} P = a - bQ \\implies IMg = a - 2bQ \\\\[6pt] IMg(Q_m) = CMg, \\qquad \\mathrm{PIE} = \\frac{1}{2}(P_m - CMg)(Q_c - Q_m) \\end{gathered}$$',
        variables: [
          { sym: '\\(a, b\\)', desc: 'Intercepto y pendiente de la demanda inversa' },
          { sym: '\\(Q_m, P_m\\)', desc: 'Cantidad y precio óptimo del monopolista' },
          { sym: '\\(Q_c\\)', desc: 'Cantidad eficiente donde P = CMg' },
          { sym: '\\(\\mathrm{PIE}\\)', desc: 'Excedente total perdido por producir Qm < Qc ($)' },
        ],
        mathLang:
          'Obtén \\(Q_m\\) con \\(IMg = CMg\\) y sube verticalmente a la demanda \\(P(Q_m)\\) para fijar \\(P_m\\).',
        interpretation:
          'Geométricamente \\(\\mathrm{PIE}\\) es el triángulo de bienestar entre \\(Q_m\\) y \\(Q_c\\): mide transacciones con beneficio marginal superior al costo que no ocurren porque cobrar un precio menor reduciría el margen sobre unidades ya vendidas.',
        example:
          'Autobuses (Tarea Bloque E): \\(P = 90 - 2Q, CMg = 10, CF = 200\\) → \\(90 - 4Q = 10 \\Rightarrow Q_m = 20, P_m = 50, \\pi = 600\\), con \\(\\mathrm{PIE} = 400\\).',
        watchOut: 'Un error clásico es leer el precio en \\(IMg\\) (dando 10) en vez de evaluar la curva de DEMANDA \\(P(Q_m)\\) para obtener \\(P_m = 50\\).',
      },
      {
        name: 'Regla del margen de Lerner y elasticidad',
        when: 'Para vincular poder de mercado con la elasticidad de demanda',
        tex: '$$L = \\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|}$$',
        variables: [
          { sym: '\\(L\\)', desc: 'Índice de Lerner (entre 0 y 1)' },
          { sym: '\\(P_m\\)', desc: 'Precio fijado por la firma ($/u)' },
          { sym: '\\(|\\varepsilon_d|\\)', desc: 'Elasticidad precio de la demanda en Qm' },
        ],
        mathLang:
          'El porcentaje del precio que excede al costo marginal es exactamente el inverso del valor absoluto de la elasticidad de la demanda en ese punto.',
        interpretation:
          'Con muchos sustitutos (\\(|\\varepsilon_d|\\) grande) el poder de sobreprecio cae hacia 0; con demanda más inelástica el margen sube. Como \\(P_m > CMg \\ge 0\\), en equilibrio debe cumplirse siempre \\(|\\varepsilon_d| > 1\\) (tramo elástico).',
        example:
          'Con \\(P_m = 50, CMg = 10\\): \\(L = 0.80 \\Rightarrow |\\varepsilon_d| = 1.25\\).',
        watchOut: 'No confundas \\(L\\) con el markup simple sobre costo \\((P-CMg)/CMg\\); Lerner divide entre \\(P_m\\).',
      },
      {
        name: 'Monopsonio laboral y efecto de un salario mínimo',
        when: 'Para hallar empleo Lm y salario wm cuando hay un único empleador dominante',
        tex: '$$w = \\alpha + \\beta L \\implies CMg_L = \\alpha + 2\\beta L = VPMg_L$$',
        variables: [
          { sym: '\\(w(L)\\)', desc: 'Oferta laboral inversa (salario necesario para atraer L)' },
          { sym: '\\(CMg_L\\)', desc: 'Costo marginal de contratar al trabajador adicional ($)' },
          { sym: '\\(VPMg_L\\)', desc: 'Valor del producto marginal laboral (demanda laboral)' },
          { sym: '\\(L_m, w_m\\)', desc: 'Empleo y salario de equilibrio en monopsonio' },
        ],
        mathLang:
          'Iguala \\(CMg_L\\) (con doble pendiente) a \\(VPMg_L\\) para despejar \\(L_m\\) y luego evalúa la altura de la oferta \\(w(L_m)\\) para fijar el salario.',
        interpretation:
          'Visualmente \\(L_m < L^*\\) y \\(w_m < w^*\\): el empleador frena contrataciones para no encarecer toda la nómina previa. Un salario mínimo moderado hasta \\(w^*\\) puede elevar simultáneamente salario y empleo.',
        example:
          'Empacadora (Tarea 5 Prob. 5): \\(w = 80 + 2L \\Rightarrow CMg_L = 80 + 4L = 320 - 2L \\Rightarrow L_m = 40, w_m = 160\\) (frente a \\(L^* = 60, w^* = 200\\)).',
        watchOut: 'Que un salario mínimo no reduzca el empleo es consistente con monopsonio, pero por sí solo no lo prueba completamente (podría ser no restrictivo).',
      },
      {
        name: 'Índice Herfindahl-Hirschman (IHH) y fusión horizontal',
        when: 'Para medir concentración de mercado y dictaminar fusiones (COFECE)',
        tex: '$$\\mathrm{IHH} = \\sum_{i=1}^n s_i^2, \\qquad \\Delta\\mathrm{IHH}_{\\text{fusión}} = 2 \\cdot s_1 \\cdot s_2$$',
        variables: [
          { sym: '\\(s_i\\)', desc: 'Cuota porcentual de mercado de la firma i (0 a 100)' },
          { sym: '\\(\\mathrm{IHH}\\)', desc: 'Índice de concentración (0 a 10,000 puntos)' },
          { sym: '\\(\\Delta\\mathrm{IHH}\\)', desc: 'Salto instantáneo de concentración tras la fusión' },
        ],
        mathLang:
          'Al fusionarse las empresas 1 y 2, la cuota combinada pasa de \\(s_1^2 + s_2^2\\) a \\((s_1+s_2)^2 = s_1^2 + s_2^2 + 2s_1 s_2\\).',
        interpretation:
          'Ponderar al cuadrado castiga desproporcionadamente la presencia de empresas muy grandes frente a mercados atomizados. Permite detectar si una fusión genera riesgo unilateral o coordinado de precios.',
        example:
          'Empresas de cuotas 25% y 15% se fusionan: \\(\\Delta\\mathrm{IHH} = 2(25)(15) = 750\\) puntos (se dispara de \\(2500+625+225+100 = 3,450\\) a \\(4,200\\)).',
        watchOut: 'Usa porcentajes (ej. 25, no 0.25) para obtener la escala estándar de 0 a 10,000 puntos.',
      },
    ],
    combinationNote:
      '<strong>Matiz crítico del Problema 5(d) Bloque E:</strong> que un salario mínimo moderado no reduzca el empleo es <em>consistente</em> con monopsonio, pero por sí solo no lo prueba completamente (podría ser no restrictivo o haber demanda muy inelástica).',
    pluralNote:
      '<strong>A. Cournot, J. Robinson (§7.8) &amp; COFECE (2018):</strong> en mercados digitales los efectos de red producen alta concentración tipo monopolio natural sin que exista propiedad estatal.',
    coreLink: { label: 'CORE 2.0 Micro · §7.6–7.8 y Ej. 7.6', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'empresa-mono',
    visual: {
      image: './assets/fig-exam-publicos.jpg',
      photoBadge: 'Apuntes pág. 4 · COFECE',
      photoTitle: 'Poder de mercado y monopsonio laboral',
      photoCaption: 'Tanto en el mercado del producto (IMg < P) como en el laboral (CMgL > w), el poder de mercado reduce las cantidades.',
      chart: 'monopsonio-laboral',
    },
  },
  {
    blockId: 'E4',
    color: '#f472b6',
    sessions: 'Mar 27 oct',
    tags: ['Mar 27 oct', 'Lectura Oficial 2026', 'Mankiw Caps. 19–20', 'INEGI 2025/26 · CEEY · Arceo-Gómez'],
    title: 'Desigualdad, pobreza multidimensional (INEGI), movilidad y redistribución',
    coreIdea:
      '<strong>Lectura obligatoria (sustitutiva de clase):</strong> la <em>desigualdad</em> mide cómo se reparte el total (Gini/Lorenz); la <em>pobreza</em> mide quién queda debajo de un umbral. Además, desde <strong>julio de 2025 desapareció el CONEVAL y el INEGI mide oficialmente la pobreza multidimensional</strong> en México.',
    theoryModules: [
      {
        subtitle: '1. Curva de Lorenz, trapecios, Gini CORE vs. Lorenz y Razón de Palma',
        source: 'Lectura Desigualdad 2026 §2 · CORE Micro §5.12 · Mankiw Cap. 20',
        body:
          '<p>La <strong>Curva de Lorenz</strong> ordena a la población del ingreso más bajo al más alto en el eje horizontal y grafica el porcentaje acumulado del ingreso en el vertical. El área \\(A\\) entre la diagonal de igualdad perfecta y la curva mide la concentración relativa: \\(G_{\\text{Lorenz}} = A/(A+B) = 2A = 1 - 2B\\).</p>' +
          '<p><strong>Diferencia técnica clave:</strong> CORE (§5.12) calcula el Gini promediando diferencias entre pares distintos (\\(n(n-1)/2\\)), lo que da un valor mayor en grupos pequeños: \\(G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n-1}\\). Para sensibilidad en extremos se usa también la <em>Razón de Palma</em> (ingreso del 10% más rico entre el del 40% más pobre).</p>',
        keyTakeaway: 'El Gini cumple simetría e invarianza de escala (multiplicar ingresos por λ no lo cambia), pero transferencia progresiva o suma igual +c siempre lo reducen.',
      },
      {
        subtitle: '2. Transición CONEVAL → INEGI (2025/26) y Pobreza Multidimensional',
        source: 'Lectura Desigualdad 2026 §3 · Comunicado INEGI 118/25',
        body:
          '<p>Tras la reforma constitucional de diciembre de 2024 y la legislación secundaria de julio de 2025, el <strong>CONEVAL se extinguió</strong> y sus atribuciones de medición de pobreza pasaron al <strong>INEGI</strong>. La metodología combina ingreso corriente per cápita frente a dos umbrales —Línea de Pobreza por Ingresos (<strong>LPI</strong>, urbana sep 2026: <strong>$4,951.66</strong>) y LPEI alimentaria (<strong>$2,590.61</strong>)— con <strong>6 carencias sociales</strong> (rezago educativo, salud, seguridad social, calidad de vivienda, servicios básicos y alimentación).</p>' +
          '<p>En 2024 la pobreza bajó de 36.3% a <strong>29.6%</strong> (extrema 5.3%), pero subió <em>vulnerables por carencias</em> a <strong>32.2%</strong> y <strong>48.2%</strong> sigue sin seguridad social.</p>',
        keyTakeaway: 'Estar por debajo de la LPEI alimentaria NO basta para pobreza extrema: se requieren simultáneamente 3 o más carencias sociales (trampa del Hogar E).',
      },
      {
        subtitle: '3. Movilidad social, selección positiva y brechas en México',
        source: 'CEEY ESRU-EMOVI 2023 · Arceo-Gómez & Campos-Vázquez 2014 · Esquivel',
        body:
          '<p>Para juzgar si una distribución es persistente, se distinguen desigualdad de ingresos <em>anuales</em> vs. de <em>ciclo de vida</em> (Mankiw Cap. 20) y se mide la <strong>movilidad intergeneracional</strong>: según ESRU-EMOVI 2023 del CEEY, 50 de cada 100 mexicanos nacidos en el quintil más bajo permanecen allí en la adultez y apenas 2 llegan al quintil más rico.</p>' +
          '<p>En mercado laboral y discriminación, <strong>Arceo-Gómez &amp; Campos-Vázquez (2014)</strong> demostraron que las mujeres que participan en el mercado laboral mexicano tienen mayor escolaridad promedio que las que no participan (<em>selección positiva</em>): al corregir este sesgo, la brecha salarial de género observada sube de 6.1% a <strong>26%</strong>.</p>',
        keyTakeaway: 'Las comparaciones brutas de salarios suelen ocultar sesgos de selección y persistencia histórica de instituciones desiguales (CORE §5.6).',
      },
      {
        subtitle: '4. Tres filosofías de redistribución: Utilitarismo, Rawls y Nozick',
        source: 'Mankiw Cap. 20 · CORE §4.5, §5.3 · Lectura Ej. 7',
        body:
          '<p><strong>Utilitarismo</strong> (Bentham/Mill): busca maximizar la suma de utilidades individuales; como la utilidad marginal del ingreso es decreciente, justifica transferencias moderadas hasta el límite donde los impuestos distorsionan demasiado los incentivos (eficiencia).</p>' +
          '<p><strong>Liberalismo de Rawls</strong>: bajo el <em>velo de ignorancia</em> elegiríamos maximizar el bienestar del grupo peor situado (criterio <strong>maximin</strong>). Ambas son concepciones de <em>equidad sustantiva</em> (resultado). En cambio, el <strong>Libertarismo de Nozick</strong> exige <em>equidad procedimental</em>: si los ingresos se obtuvieron por reglas e intercambios justos sin coerción, redistribuir a la fuerza es ilegítimo.</p>',
        keyTakeaway: 'En México, los impuestos y transferencias mueven el Gini de ~0.450 a 0.391 (INEGI 2024): mucho menor al recorte fiscal de países OCDE europeos (~0.31).',
      },
    ],
    points: [
      '<strong>Medición oficial INEGI 2025–2026:</strong> LPI urbana sep 2026 = <strong>$4,951.66</strong> (rural $3,553.70) y LPEI urbana = <strong>$2,590.61</strong> (rural $1,940.96). En 2024: pobreza <strong>29.6%</strong>, vulnerables por carencias <strong>32.2%</strong> y sin seguridad social <strong>48.2%</strong>. <em>Trampa clave:</em> ingreso &lt; LPEI con solo 1 carencia es pobreza <strong>moderada</strong>.',
      '<strong>Dos Ginis oficiales y fórmula discreta:</strong> trapecios dan \\(G_{\\text{Lorenz}} = 2A = 1 - 2B\\); CORE (§5.12) da \\(G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n-1}\\). En 2024, INEGI reporta <strong>0.391</strong> (hogares) y Banco Mundial <strong>42.6</strong> (personas): no se contradicen.',
      '<strong>Movilidad, género y filosofías:</strong> CEEY 2023 (50% inmovilidad en Q1), selección positiva en brecha salarial femenina (6.1% → <strong>26%</strong>), y Utilitarismo vs. Rawls (maximin) vs. Libertarismo (Nozick).',
    ],
    graphGuide: {
      axes: 'Curva de Lorenz: proporción acumulada de hogares/personas ordenados de menor a mayor ingreso (0 a 1) en eje \\(X\\); proporción acumulada del ingreso total (0 a 1) en eje \\(Y\\).',
      curves: 'La diagonal de 45° marca igualdad absoluta (\\(G=0\\)); la curva real siempre cuelga convexa por debajo porque los primeros grupos acumulan menos proporción que su peso poblacional. El área entre ambas \\(A\\) dividida entre \\(0.5\\) es el Gini.',
      shifts: 'Una transferencia progresiva de hogares ricos a pobres o una suma uniforme positiva desplaza la curva de Lorenz hacia arriba (acercándola a 45°), reduciendo \\(A\\) y el Gini. Un impuesto proporcional deja la curva exactamente inmóvil.',
    },
    classNote:
      '<strong>Método geométrico de clase para Curva de Lorenz y Gini (Apuntes foto 1):</strong><br>' +
      '• Construye la tabla de <code>% pob. acum.</code> (\\(x_1, x_2, 100\\)) contra <code>% riqueza acum.</code> (\\(y_1, y_2, 100\\)) y grafícala en proporción de \\(0\\) a \\(1\\) frente a la diagonal de 45°.<br>' +
      '• Divide el área roja debajo de la curva en triángulos y rectángulos elementales (\\(A+B+C+D+E+F\\)): como todo el triángulo inferior vale \\(\\frac{1}{2}\\), entonces <strong>\\(\\mathrm{Gini} = 2A_{\\text{azul}} = 2\\left(\\frac{1}{2} - (A + B + C + D + E + F)\\right) = 2(\\text{Área total} - \\text{Rojo})\\)</strong> (equivalente exacto al método de trapecios).',
    formulaRole: 'Gini por trapecios, factor CORE n/(n−1), propiedades del Gini y matriz INEGI',
    formulaTex: '$$G_{\\text{Lorenz}} = \\frac{A}{A + B} = 2A \\qquad G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}$$',
    formulas: [
      {
        name: 'Coeficiente de Gini por trapecios discretos (Lectura §2.3)',
        when: 'Para calcular el Gini exacto desde ingresos ordenados por hogares o deciles',
        tex: '$$\\begin{gathered} B = \\frac{1}{n} \\sum_{k=1}^{n} \\frac{L_{k-1} + L_k}{2} \\\\[6pt] A = 0.5 - B \\implies G_{\\text{Lorenz}} = 2A = 1 - 2B \\end{gathered}$$',
        variables: [
          { sym: '\\(n\\)', desc: 'Número de hogares o grupos poblacionales iguales' },
          { sym: '\\(L_k\\)', desc: 'Fracción acumulada del ingreso hasta el grupo k (con L₀=0)' },
          { sym: '\\(B\\)', desc: 'Área bajo la curva de Lorenz (entre 0 y 0.5)' },
          { sym: '\\(G_{\\text{Lorenz}}\\)', desc: 'Coeficiente de Gini estándar (0 = igualdad, 1 = máxima concentración)' },
        ],
        mathLang:
          'Cada grupo aporta \\(1/n\\) de ancho horizontal y altura acumulada promedio \\((L_{k-1}+L_k)/2\\) sobre el ingreso total.',
        interpretation:
          'Si \\(B = 0.5\\) la curva coincide con la diagonal y \\(G = 0\\); conforme los hogares más ricos acaparan casi todo al final, \\(B \\to 0\\) y \\(G \\to 1\\).',
        example:
          '5 hogares (1, 2, 3, 4, 10; total = 20): acumuladas \\(L = 0.05, 0.15, 0.30, 0.50, 1.00\\). \\(B = \\frac{1}{5}(0.025+0.10+0.225+0.40+0.75) = 0.30 \\Rightarrow A = 0.20 \\Rightarrow G = 0.40\\).',
        watchOut: 'Ordena siempre los ingresos de MENOR a MAYOR antes de acumular; si los desordenas, \\(L_k\\) queda mal y arroja un Gini falso.',
      },
      {
        name: 'Relación exacta Gini CORE vs. Gini de Lorenz y Razón de Palma',
        when: 'Para armonizar muestras chicas con el Gini nacional y medir colas extremas',
        tex: '$$G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}, \\qquad \\mathrm{Palma} = \\frac{S_{\\text{top } 10\\%}}{S_{\\text{bottom } 40\\%}}$$',
        variables: [
          { sym: '\\(G_{\\text{CORE}}\\)', desc: 'Gini por diferencias entre n(n−1)/2 pares' },
          { sym: '\\(n\\)', desc: 'Cantidad de observaciones o grupos discretos' },
          { sym: '\\(\\mathrm{Palma}\\)', desc: 'Cociente de participación del decil X frente a deciles I–IV' },
        ],
        mathLang:
          'CORE divide entre pares distintos \\(n(n-1)/2\\), mientras el área de Lorenz equivale a dividir entre \\(n^2\\). Palma concentra la mirada donde suele cambiar más la distribución: las colas.',
        interpretation:
          'Con \\(n\\) pequeño la diferencia es enorme (en \\(n=3\\), un factor de 1.5x); con \\(n\\) grande (encuestas de hogares ENIGH) el factor \\(n/(n-1) \\approx 1\\) desaparece.',
        example:
          'Con 3 personas (2, 4, 12): \\(G_{\\text{CORE}} = 5/9 \\approx 0.556\\) y \\(G_{\\text{Lorenz}} = 10/27 \\approx 0.370\\). Municipio \\(n=10\\) con CORE 0.43 equivale a \\(0.43 \\times 9/10 = 0.387\\) Lorenz.',
        watchOut: 'Para convertir de CORE a Lorenz multiplica por \\((n-1)/n\\); para ir de Lorenz a CORE multiplica por \\(n/(n-1)\\).',
      },
      {
        name: 'Las 3 propiedades del Gini y la paradoja de Lustig (2020)',
        when: 'Para predecir sin hacer cuentas si el Gini sube, baja o queda igual tras impuestos/transferencias',
        tex: '$$\\begin{gathered} G(\\lambda x) = G(x) \\;\\text{(impuesto proporcional no lo cambia)} \\\\[6pt] G(x + c) < G(x) \\;\\text{(sumar monto fijo } c > 0 \\text{ lo baja)} \\end{gathered}$$',
        variables: [
          { sym: '\\(\\lambda\\)', desc: 'Factor multiplicativo común (> 0)' },
          { sym: '\\(c\\)', desc: 'Transferencia uniforme positiva (pesos constantes)' },
        ],
        mathLang:
          'Un impuesto proporcional (ej. 20% parejo) NO cambia las proporciones relativas \\(L_k\\); una transferencia igual +\\(c\\) beneficia proporcionalmente más a quienes ganan menos.',
        interpretation:
          'Muestra por qué políticas uniformes pueden ser progresivas en incidencia aunque parezcan parejas, y alerta que un Gini estable o decreciente puede coexistir con brechas absolutas crecientes en pesos (caso Chile, Lustig 2020).',
        example:
          'En 5 hogares (1,2,3,4,10): 20% parejo deja \\(G = 0.40\\); impuesto progresivo (0,0,10,20,30%) baja a \\(88/265 \\approx 0.33\\); sumar +2 a todos baja a \\(4/15 \\approx 0.27\\).',
        watchOut: 'La contabilidad pre- vs. post-transferencias (INEGI 0.450 → 0.391) NO prueba causalidad conductual porque ignora si hogares ahorraron o trabajaron distinto sin la transferencia.',
      },
      {
        name: 'Clasificación Oficial de Pobreza Multidimensional (INEGI 2025–2026)',
        when: 'Para ubicar un hogar en los 4 cuadrantes oficiales usando LPI, LPEI y carencias',
        tex: '$$\\begin{gathered} \\text{Pobreza moderada: } y < \\mathrm{LPI} \\;\\land\\; C \\ge 1 \\\\[6pt] \\text{Pobreza extrema: } y < \\mathrm{LPEI} \\;\\land\\; C \\ge 3 \\end{gathered}$$',
        variables: [
          { sym: '\\(y\\)', desc: 'Ingreso corriente per cápita mensual del hogar ($)' },
          { sym: '\\(C\\)', desc: 'Número de carencias sociales (0 a 6)' },
          { sym: '\\(\\mathrm{LPI}\\)', desc: 'Línea de Pobreza por Ingresos (urbana $4,951.66)' },
          { sym: '\\(\\mathrm{LPEI}\\)', desc: 'Línea de Pobreza Extrema por Ingresos (urbana $2,590.61)' },
        ],
        mathLang:
          'La pobreza multidimensional es la intersección de insuficiencia de ingreso Y privación de al menos un derecho social.',
        interpretation:
          'Quien gana menos que LPI pero tiene \\(C = 0\\) es <em>vulnerable por ingresos</em> (7.4% en 2024); quien gana más que LPI pero tiene \\(C \\ge 1\\) es <em>vulnerable por carencias sociales</em> (32.2% en 2024).',
        example:
          'Hogar E urbano ($2,400/persona < $2,590.61, pero con solo 1 carencia): no cumple \\(C \\ge 3\\), así que queda en <strong>pobreza moderada</strong>, no extrema.',
        watchOut: 'Las líneas urbanas y rurales tienen umbrales diferentes; verifica siempre si el hogar del ejercicio es urbano o rural.',
      },
    ],
    combinationNote:
      '<strong>Diferencia crítica en el examen (Lectura §3.1 y Ej. 4):</strong> si todos los ingresos de un país se duplican, la <em>desigualdad (Gini)</em> y la <em>pobreza relativa</em> NO cambian, mientras la <em>pobreza absoluta</em> sí cae. En cambio, las carencias no monetarias (seguridad social, salud) no desaparecen automáticamente con solo subir el ingreso.',
    pluralNote:
      '<strong>INEGI vs. CONEVAL (reforma dic 2024 / jul 2025) &amp; 3 tradiciones:</strong> debate actual: consistencia técnica en INEGI frente a la pérdida de un organismo evaluador autónomo separado. Sobre qué hacer, recuerda clasificar: <em>Utilitarismo</em> y <em>Rawls</em> son criterios de equidad sustantiva (resultado), mientras el <em>Libertarismo de Nozick</em> es procedimental (proceso justo).',
    coreLink: { label: 'CORE 2.0 · Micro §5.11–5.12 y Macro §2.2', url: 'https://books.core-econ.org/the-economy/microeconomics/es/05-the-rules-of-the-game-12-measuring-economic-inequality.html' },
    simId: 'lorenz',
    visual: { chart: 'inegi-pobreza-2024' },
  },
  {
    blockId: 'E5',
    color: '#22d3ee',
    sessions: 'Mar 3 nov',
    tags: ['Mar 3 nov', 'Mankiw Cap. 23', 'CORE Macro §3.2–3.4', 'Tarea 7 · Autoeval. 19 · Apuntes págs. 4–5'],
    title: 'Medición del producto (PIB), Valor Añadido, Deflactor (Paasche) y Cociente',
    coreIdea:
      'El <strong>PIB</strong> es una variable de <strong>flujo</strong> territorial que puede calcularse exactamente por tres caminos (Gasto, Valor Añadido e Ingreso). Para medir crecimiento real desde el PIB nominal y el deflactor hay que <strong>dividir mediante cociente</strong>, nunca restar tasas cuando la variación es grande.',
    theoryModules: [
      {
        subtitle: '1. Flujo vs. acervo, PIB territorial vs. PNB y límites del PIB',
        source: 'Apuntes pág. 4 · Mankiw Cap. 23 · Tarea 7 P5 · FRED Ej. 3.4',
        body:
          '<p>El PIB mide el valor de mercado de los bienes y servicios <em>finales</em> producidos <em>dentro de un país</em> durante un <em>periodo determinado</em> (es un <strong>flujo</strong>, como litros/minuto, no un <strong>acervo</strong> como la riqueza o la deuda pública en una fecha). Los ingresos que generan mexicanos radicando en el extranjero no entran al PIB nacional, sino al <strong>Producto Nacional Bruto (PNB)</strong>.</p>' +
          '<p>El PIB excluye reventa de bienes usados (salvo la comisión por intermediación corriente), transferencias sin contraprestación (pensiones, becas), transacciones puramente financieras (acciones/bonos), producción doméstica no remunerada y economía ilegal.</p>',
        keyTakeaway: 'Para comparar bienestar intertemporal o entre países usa PIB real per cápita, teniendo presente que omite ocio, trabajo de cuidados, distribución y costo ambiental.',
      },
      {
        subtitle: '2. Los 3 enfoques equivalentes: Gasto, Valor Añadido e Ingreso',
        source: 'Mankiw Cap. 23 · CORE Macro §3.2–3.3 (Ampliación 3.3) · Tarea 7 P1',
        body:
          '<p>Toda transacción de un bien final genera simultáneamente gasto del comprador, valor agregado en la cadena productiva e ingreso de factores (salarios, rentas, intereses, beneficios). Por eso las tres mediciones coinciden exactamente:</p>' +
          '<p>(1) <strong>Gasto</strong>: \\(Y = C + I + G + (X - M)\\) (donde \\(I\\) incluye maquinaria nueva, construcción residencial nueva e <em>inventarios no vendidos</em>); (2) <strong>Valor Añadido</strong>: suma de ventas menos compras de insumos intermedios de cada sector; (3) <strong>Ingreso</strong>: remuneración factorial total + impuestos netos de producción.</p>',
        keyTakeaway: 'Sumar las ventas brutas de todas las industrias comete un error de doble conteo exactamente igual a la suma de los insumos intermedios.',
      },
      {
        subtitle: '3. PIB Nominal vs. Real y Deflactor del PIB como Índice de Paasche',
        source: 'Mankiw Cap. 23 · Apuntes págs. 4–5 · Tarea 7 P2',
        body:
          '<p>El <strong>PIB nominal</strong> (\\(\\sum P_{it} q_{it}\\)) mezcla variaciones de precios y de volumen producido. El <strong>PIB real</strong> (\\(\\sum P_{i0} q_{it}\\)) congela los precios en un año base para aislar únicamente cambios físicos en la producción.</p>' +
          '<p>Dividir nominal entre real por 100 define el <strong>Deflactor del PIB</strong>, que matemáticamente es un <strong>Índice de Paasche</strong> porque pondera la canasta con las <em>cantidades del año corriente</em> \\(q_{it}\\), adaptándose automáticamente a cambios productivos año con año.</p>',
        keyTakeaway: 'El Deflactor solo refleja precios de lo producido dentro del país (incluyendo maquinaria nacional), nunca precios de bienes finales importados.',
      },
      {
        subtitle: '4. Cociente exacto vs. resta de tasas y la UMA en México',
        source: 'Autoevaluación 19 P2 · Tarea 7 P2e · Apuntes pág. 4',
        body:
          '<p>Al conocer la variación nominal \\(g_{\\text{nom}}\\) y la inflación del deflactor \\(\\pi^{\\text{Def}}\\), el estudiante suele cometer el error de restar \\(g_{\\text{nom}} - \\pi^{\\text{Def}}\\). Esa aproximación funciona solo si ambas son minúsculas (&lt; 2%), pero falla cuando las tasas son medianas o altas porque omite el denominador \\((1 + \\pi)\\). La fórmula exacta es siempre el cociente \\((1+g_{\\text{nom}})/(1+\\pi)-1\\).</p>' +
          '<p>Asimismo, para evitar indexar multas o créditos al salario mínimo, en México se emplea la <strong>UMA (Unidad de Medida y Actualización)</strong>, que se actualiza anualmente conforme a la inflación del año previo.</p>',
        keyTakeaway: 'Si el PIB nominal crece +12% y el deflactor pasa de 100 a 112 (+12%), el PIB real es exactamente 1.12/1.12 − 1 = 0%: toda la subida fue inflación.',
      },
    ],
    points: [
      '<strong>Tres enfoques equivalentes (Tarea 7 Prob. 1 &amp; Ampliación 3.3):</strong> Gasto \\(Y = C + I + G + (X - M)\\), Valor Añadido \\(\\sum(\\text{Valor bruto}_i - \\text{Insumos}_i)\\) e Ingreso. Sumar ventas brutas duplica insumos intermedios.',
      '<strong>Deflactor como Índice de Paasche (Apuntes pág. 5):</strong> \\(\\mathrm{PIB}_N = \\sum P_t Q_t\\), \\(\\mathrm{PIB}_R = \\sum P_0 Q_t\\). El Deflactor usa cantidades corrientes \\(q_{it}\\): \\(D_t = 100 \\cdot \\frac{\\sum P_{it} q_{it}}{\\sum P_{i0} q_{it}}\\).',
      '<strong>Cociente exacto (Autoevaluación 19 &amp; Tarea 7 Prob. 2e):</strong> nunca restes porcentajes grandes (ej. \\(7.8\\% - 15.9\\% = -8.1\\%\\) es incorrecto); usa \\((1 + g_{\\text{nom}})/(1 + \\pi^{\\text{Def}}) - 1 = -6.94\\%\\).',
    ],
    graphGuide: {
      axes: 'Eje horizontal (\\(X\\)): tiempo en años o trimestres. Eje vertical (\\(Y\\)): pesos corrientes vs. pesos constantes del año base (o índice Deflactor = 100 en año base).',
      curves: 'En el año base \\(\\mathrm{PIB}_{\\text{nom}}\\) y \\(\\mathrm{PIB}_{\\text{real}}\\) se cruzan exactamente y el Deflactor vale 100. Con inflación positiva posterior, la curva nominal se eleva por encima de la real; la brecha vertical creciente representa el efecto acumulado de precios.',
      shifts: 'Cambiar el año base desplaza verticalmente el nivel de toda la serie real hacia la fecha elegida, pero NO altera las tasas porcentuales de crecimiento real año con año cuando la canasta de precios base no cambia.',
    },
    classNote:
      '<strong>De tus apuntes de clase (págs. 4–5):</strong><br>' +
      '• <strong>¿Flujo o acervo?</strong> Flujo. ¿Los salarios de mexicanos en el extranjero son parte del PIB? <strong>No</strong> (cuentan en el <strong>PNB</strong>).<br>' +
      '• <strong>UMA (Unidad de Medida y Actualización):</strong> se actualiza cada año con la inflación acumulada del año anterior (se usa para becas, multas y obligaciones).<br>' +
      '• <strong>Ejemplo de pizarrón (Pan, Año 1 base vs. Año 2):</strong> Año 1: \\(\\$3.00\\times 100 = 300\\). Año 2: \\(\\$3.30\\times 110\\) → \\(\\mathrm{PIB}_N = 363\\) (+21%), \\(\\mathrm{PIB}_R = 330\\) (+10%), Deflactor \\(= (363/330)\\times 100 = 110\\) (+10%).<br>' +
      '• <strong>Alerta de verificación en pág. 5:</strong> en tu apunte el denominador de Paasche tiene escrito \\(\\sum P_{i0} q_{i0}\\), pero en el Deflactor (Paasche) el denominador correcto usa <strong>\\(q_{it}\\)</strong> (cantidades del año \\(t\\)), como en \\(3 \\times 110 = 330\\); fijar \\(q_{i0}\\) es el INPC de Laspeyres.<br>' +
      '• <strong>Anotaciones adicionales de pizarrón y cuaderno (Pizarrón 5 &amp; Apuntes foto 2):</strong> en \\(\\mathrm{PIB}_R = \\sum_i q_{it} p_{i0}\\), \\(q_{it}\\) captura <em>"producir más, lo único que sirve"</em> y \\(p_{i0}\\) el año base (en México, INEGI utiliza <strong>Base 2018 = 100</strong> donde \\(D_{2018} = 100\\)). Dos formas idénticas de tasa de crecimiento: \\(\\frac{\\mathrm{PIB}_t - \\mathrm{PIB}_{t-1}}{\\mathrm{PIB}_{t-1}}\\times 100 = \\left(\\frac{\\mathrm{PIB}_t}{\\mathrm{PIB}_{t-1}} - 1\\right)\\times 100\\%\\). Y recuerda el contraste al pie de tu cuaderno: en el <strong>INPC</strong> <em>"mides inflación del precio, sin producción"</em>.',
    formulaRole: '3 enfoques, Índice de Paasche (Deflactor), cociente exacto y UMA',
    formulaTex: '$$D_t = 100 \\cdot \\frac{\\sum P_{it} q_{it}}{\\sum P_{i0} q_{it}} \\qquad \\mathrm{PIB}_{R,t} = \\frac{\\mathrm{PIB}_{N,t}}{D_t / 100} \\qquad 1 + g_{\\text{real}} = \\frac{1 + g_{\\text{nom}}}{1 + \\pi^{\\text{Def}}}$$',
    formulas: [
      {
        name: 'Tres enfoques equivalentes del PIB (Tarea 7 Prob. 1)',
        when: 'Para verificar cuentas por sectores y detectar el doble conteo de insumos',
        tex: '$$\\begin{gathered} Y = C + I + G + (X - M) \\\\[6pt] \\mathrm{PIB}_{\\text{VA}} = \\sum_i (\\text{Ventas}_i - \\text{Insumos}_i), \\qquad \\text{Doble conteo} = \\sum \\text{Insumos} \\end{gathered}$$',
        variables: [
          { sym: '\\(C, I, G\\)', desc: 'Consumo privado, Inversión física bruta, Compras del gobierno ($)' },
          { sym: '\\(X - M\\)', desc: 'Exportaciones menos importaciones (exportaciones netas, $)' },
          { sym: '\\(\\text{VA}_i\\)', desc: 'Valor añadido generado en el sector o firma i ($)' },
        ],
        mathLang:
          'Solo resta los insumos intermedios a las ventas brutas de cada sector para evitar contar dos veces bienes intermedios.',
        interpretation:
          'Si un bien importado entra en consumo \\(C\\), se suma en \\(C\\) y simultáneamente se resta dentro de \\(M\\), dejando un efecto neto de cero sobre el PIB producido internamente.',
        example:
          'Tarea 7: Agricultura (500−200=300), Manufactura (800−450=350), Servicios (300−50=250) → PIB = 900. Ventas brutas = 1,600 (doble conteo = 700). Gasto: \\(600+180+150+(260-290)=900\\) ✓.',
        watchOut: 'Pensiones y subsidios en efectivo NO entran en \\(G\\); compra de casa usada NO entra en \\(I\\) (solo la comisión inmobiliaria corriente).',
      },
      {
        name: 'Deflactor del PIB (Índice de Paasche) e inflación interna',
        when: 'Para construir el índice implícito de precios domésticos con cantidades corrientes q_it',
        tex: '$$\\begin{gathered} D_t = 100 \\cdot \\frac{\\mathrm{PIB}_{N,t}}{\\mathrm{PIB}_{R,t}} = 100 \\cdot \\frac{\\sum P_{it} q_{it}}{\\sum P_{i0} q_{it}} \\\\[6pt] \\pi_t^{\\text{Def}} = \\frac{D_t - D_{t-1}}{D_{t-1}} \\times 100 \\end{gathered}$$',
        variables: [
          { sym: '\\(P_{it}, q_{it}\\)', desc: 'Precio y cantidad del bien i en el periodo corriente t' },
          { sym: '\\(P_{i0}\\)', desc: 'Precio del bien i en el año base fijo' },
          { sym: '\\(D_t\\)', desc: 'Deflactor del PIB en t (año base = 100)' },
          { sym: '\\(\\pi_t^{\\text{Def}}\\)', desc: 'Inflación anual medida con el Deflactor (%)' },
        ],
        mathLang:
          'Las cantidades ponderadoras cambian cada año según lo efectivamente producido (canasta variable Paasche).',
        interpretation:
          'Mide el encarecimiento promedio de toda la producción interna del país frente al año base. Si el deflactor crece más rápido que el PIB nominal, el volumen real producido se está contrayendo.',
        example:
          'Pan y café (Tarea 7 Prob. 2): Año 1 \\(= 2,880\\); Año 2 nominal \\(= 3,105\\) (+7.81%), real \\(= 2,680\\) → \\(D_2 = 100(3105/2680) = 115.86\\) (inflación = 15.86%).',
        watchOut: 'Para calcular la tasa de inflación entre el año 2 y el año 3, el denominador es \\(D_2\\), NUNCA 100.',
      },
      {
        name: 'Crecimiento real exacto por cociente (nunca por resta)',
        when: 'Para pasar de crecimiento nominal y deflactor a crecimiento real exacto',
        tex: '$$g_{\\text{real}} = \\frac{\\mathrm{PIB}_{R,t}}{\\mathrm{PIB}_{R,t-1}} - 1 = \\frac{1 + g_{\\text{nom}}}{1 + \\pi^{\\text{Def}}} - 1$$',
        variables: [
          { sym: '\\(g_{\\text{real}}\\)', desc: 'Tasa de crecimiento del PIB real (decimal o %)' },
          { sym: '\\(g_{\\text{nom}}\\)', desc: 'Tasa de crecimiento del PIB nominal' },
          { sym: '\\(\\pi^{\\text{Def}}\\)', desc: 'Tasa de variación del Deflactor' },
        ],
        mathLang:
          'Como \\((1 + g_{\\text{nom}}) = (1 + g_{\\text{real}})(1 + \\pi^{\\text{Def}})\\), despejar \\(g_{\\text{real}}\\) exige dividir factores y restar 1.',
        interpretation:
          'Restar \\(g_{\\text{nom}} - \\pi\\) ignora el producto cruzado \\(g_{\\text{real}} \\cdot \\pi\\). Cuando inflación o crecimiento superan pocos puntos porcentuales, el cociente exacto evita sesgos de examen.',
        example:
          'Pan y Café (Tarea 7): restar \\(7.81\\% - 15.86\\% = -8.05\\%\\) yerra; el cociente exacto da \\(2680/2880 - 1 = -6.94\\%\\). Autoevaluación 19 P2: \\(\\mathrm{PIB}_N\\) 2000→2240 (+12%) con \\(D_2=112\\) da \\(\\mathrm{PIB}_{R,2} = 2240/1.12 = 2000\\) → crecimiento real = 0%.',
        watchOut: 'Expresa siempre ambas tasas en decimales antes de dividir (ej. 1.0781 / 1.1586 − 1), nunca en porcentajes.',
      },
      {
        name: 'PIB per cápita, Producto Nacional Bruto (PNB) y UMA',
        when: 'Para ajustar por población, territorio y actualización legal en México',
        tex: '$$\\mathrm{PIB\\ per\\ cápita}_t = \\frac{\\mathrm{PIB}_{R,t}}{\\mathrm{Pob}_t}, \\qquad \\mathrm{PNB} = \\mathrm{PIB} + \\mathrm{RNFE}, \\qquad \\mathrm{UMA}_{t} = \\mathrm{UMA}_{t-1}(1 + \\pi_{\\text{dic}, t-1})$$',
        variables: [
          { sym: '\\(\\mathrm{Pob}_t\\)', desc: 'Población total residente en el año t' },
          { sym: '\\(\\mathrm{RNFE}\\)', desc: 'Renta neta de factores nacionales recibida del exterior ($)' },
          { sym: '\\(\\mathrm{UMA}_t\\)', desc: 'Unidad de Medida y Actualización vigente ($/día o anual)' },
        ],
        mathLang:
          'El PIB real per cápita divide producción real entre habitantes; el PNB ajusta de frontera geográfica a nacionalidad; la UMA se indexa anualmente al INPC.',
        interpretation:
          'Si el PIB real crece 1.5% pero la población crece 1.8%, el bienestar material promedio por persona en realidad está cayendo (−0.3% anual).',
        example:
          'El sueldo de una ingeniera mexicana que vive y trabaja en Berlín se excluye del PIB de México (entra en el PIB alemán), pero sí se suma al PNB mexicano.',
        watchOut: 'Las remesas familiares que envían connacionales desde EE. UU. NO son exportaciones mexicanas dentro del PIB por gasto (son transferencias netas del exterior).',
      },
    ],
    combinationNote:
      '<strong>Regla de Tarea 7 Prob. 5 y FRED (Ej. 3.4):</strong> usa PIB real per cápita para comparaciones intertemporales (eliminando precios y población), recordando que omite ocio, trabajo doméstico, deterioro ambiental y distribución.',
    pluralNote:
      '<strong>St. Louis Fed (2020) &amp; CORE §3.3–3.4:</strong> todo peso gastado en bienes finales remunera salarios, rentas, intereses o beneficios; por eso el enfoque del ingreso reproduce el mismo PIB que el gasto y el valor añadido.',
    coreLink: { label: 'CORE 2.0 Macro · §3.2–3.4 y Ampliación 3.3', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'pib-deflactor',
    visual: {
      image: './assets/fig-exam-pib.jpg',
      photoBadge: 'Tarea 7 · St. Louis Fed',
      photoTitle: 'Paasche, Valor Añadido y Cociente Real',
      photoCaption: 'Usar cantidades corrientes (Paasche) y dividir en vez de restar evita errores de magnitud.',
      chart: 'pib-nominal-vs-real',
    },
  },
  {
    blockId: 'E6',
    color: '#fbbf24',
    sessions: 'Jue 5 nov',
    tags: ['Jue 5 nov', 'Mankiw Cap. 24', 'CORE §4.2–4.3 (Ej. 4.1–4.3)', 'Tarea 7 · Autoeval. 19 · Stantcheva · Banxico'],
    title: 'INPC (Laspeyres), ponderadores, inflación compuesta y Fisher',
    coreIdea:
      'El <strong>INPC (Índice de Laspeyres)</strong> fija las cantidades \\(q_{i0}\\) de una canasta representativa para medir el costo de vida. Al estudiar datos mensuales del INEGI, la inflación anual es el producto <strong>compuesto</strong> \\(\\prod(1 + m_k) - 1\\), NO la suma simple de variaciones mensuales, y la contribución de cada bien depende de su <strong>ponderador</strong> en el gasto.',
    theoryModules: [
      {
        subtitle: '1. Construcción del INPC como Índice de Laspeyres y sus 3 sesgos',
        source: 'Mankiw Cap. 24 · Apuntes pág. 5 · CORE Macro §4.2',
        body:
          '<p>Para seguir el costo de vida del hogar urbano típico, INEGI fija las cantidades de una canasta base \\(q_{i0}\\) (<strong>Índice de Laspeyres</strong>) y recalcula su costo monetario cada quincena/mes usando los precios vigentes \\(P_{it}\\). Luego normaliza respecto al periodo base (= 100).</p>' +
          '<p>Por mantener fija la canasta, el INPC tiende a <strong>sobreestimar</strong> la pérdida real de bienestar debido a 3 sesgos: (1) <em>sesgo de sustitución</em> (las familias reemplazan el bien encarecido por sustitutos más baratos), (2) <em>introducción de bienes nuevos</em> (amplían opciones sin que el índice lo capture al instante) y (3) <em>cambio de calidad no medido</em>.</p>',
        keyTakeaway: 'Paasche (Deflactor) actualiza cantidades cada año; Laspeyres (INPC) congela cantidades en el periodo base y por eso tiende a subir ligeramente más rápido.',
      },
      {
        subtitle: '2. Contraste clave: Deflactor del PIB vs. INPC',
        source: 'Mankiw Cap. 24 · CORE Ej. 4.3 · Banxico Educa',
        body:
          '<p>Además de usar canasta variable vs. fija, difieren en <strong>qué bienes incluyen</strong>: el <em>Deflactor</em> cubre todo lo producido dentro de las fronteras nacionales (incluyendo bienes de capital como camiones o turbinas hechos en el país, pero excluyendo importaciones); el <em>INPC</em> cubre únicamente la canasta típica de <em>consumo de los hogares</em> (incluyendo gasolina, alimentos o electrónica importada, pero excluyendo maquinaria industrial).</p>' +
          '<p>Banxico además separa la <strong>inflación subyacente</strong> (excluye productos agropecuarios y energía/tarifas de gobierno por su volatilidad de corto plazo) para leer la tendencia persistente de precios.</p>',
        keyTakeaway: 'Alza en gasolina importada sube el INPC sin mover directamente el Deflactor; alza en excavadoras fabricadas en México sube el Deflactor y no el INPC.',
      },
      {
        subtitle: '3. Ponderadores en la canasta e inflación anual compuesta mensual',
        source: 'Tarea 7 Probs. 3 y 4 · Boletín INPC INEGI sep 2026',
        body:
          '<p>La inflación agregada del INPC equivale exactamente al promedio ponderado de las inflaciones de cada bien usando su peso inicial en el gasto (\\(w_{j,0}\\)). Un artículo con poca participación puede subir 25% y aportar menos décimas que la tortilla o la vivienda subiendo 8% con un peso mucho mayor.</p>' +
          '<p>Al anualizar boletines mensuales del INEGI, las tasas mensuales \\(m_k\\) se capitalizan una sobre otra: multiplicar \\(\\prod_{k=1}^{12}(1 + m_k) - 1\\) supera la suma simple \\(\\sum m_k\\).</p>',
        keyTakeaway: 'No confundas el bien que MÁS subió de precio (%) con el bien que MÁS aportó a la inflación total (peso × variación).',
      },
      {
        subtitle: '4. Deflactación, salarios reales, Ecuación de Fisher y Stantcheva',
        source: 'Autoevaluación 19 P5 · Mankiw Cap. 24 · Vídeo U4 S. Stantcheva',
        body:
          '<p>Para expresar montos de años distintos en el mismo poder adquisitivo se multiplica por la razón de índices: \\(\\text{Valor}_B = \\text{Valor}_A (\\mathrm{INPC}_B / \\mathrm{INPC}_A)\\). Y para comparar salarios en el tiempo se divide el salario nominal entre \\(\\mathrm{INPC}/100\\). Como muestra Autoevaluación 19, si el ingreso sube +10% y el INPC +3%, el poder adquisitivo sube +6.8% (\\(1.10/1.03 - 1\\)), no +7%.</p>' +
          '<p>En créditos, la tasa real ex post \\(r = \\frac{1+i}{1+\\pi}-1\\) cae (y puede ser negativa) si la inflación sorprende al alza: ganan deudores y pierden acreedores. Además, Stefanie Stantcheva documenta que los ciudadanos detestan la inflación porque sus ingresos nominales tardan más en ajustarse que los precios del supermercado.</p>',
        keyTakeaway: 'Divide por (1 + inflación) para obtener salarios o tasas reales exactas; nunca restes porcentajes grandes ni confundas ilusiones nominales.',
      },
    ],
    points: [
      '<strong>Laspeyres, sesgos y contraste con Deflactor:</strong> sobreestima por sustitución, bienes nuevos y calidad. Consumo importado → INPC; maquinaria nacional → Deflactor.',
      '<strong>Ponderadores e inflación compuesta (Tarea 7 Probs. 3 y 4):</strong> \\(\\text{Aporte}_j = w_{j,0} \\cdot \\pi_j\\). Y 12 meses a +0.42% mensual dan \\((1.0042)^{12} - 1 = 5.16\\%\\) (mayor que \\(12\\times 0.42 = 5.04\\%\\)).',
      '<strong>Deflactación, Fisher y Stantcheva (Vídeo U4):</strong> \\(\\text{Valor}_B = \\text{Valor}_A (\\mathrm{INPC}_B/\\mathrm{INPC}_A)\\); \\(r = \\frac{1+i}{1+\\pi} - 1\\). En Autoeval. 19 P5 (+10% ingreso con INPC 100→103), el ingreso real sube +6.8% (de 30.00 a 32.04).',
    ],
    graphGuide: {
      axes: 'Eje horizontal (\\(X\\)): meses o años. Eje vertical (\\(Y\\)): nivel del INPC (año base = 100) o variación anual (%) frente a tasa nominal \\(i\\) y meta de Banxico (3% ± 1 pp).',
      curves: 'Cuando las tasas mensuales positivas persisten, la trayectoria del nivel de precios es ligeramente convexa (crecimiento compuesto). La distancia entre la tasa nominal \\(i\\) y la inflación \\(\\pi\\) aproxima la tasa real \\(r\\); si \\(\\pi\\) cruza arriba de \\(i\\), la tasa real pasa a territorio negativo.',
      shifts: 'Un choque externo temporal de energéticos o alimentos salta el INPC total sin mover necesariamente de inmediato la inflación subyacente ni el Deflactor interno.',
    },
    classNote:
      '<strong>De tus apuntes de clase (pág. 5 — Índice de Laspeyres):</strong><br>' +
      '• Fórmula de clase: \\(\\mathrm{INPC}_t = \\frac{\\sum q_{i0}\\cdot P_{it}}{\\sum q_{i0}\\cdot P_{i0}}\\times 100\\).<br>' +
      '• <strong>Canasta del pizarrón (verificada):</strong> Tortillas 30 kg ($20 → $22: $600 → $660), Gasolina 20 L ($24 → $25: $480 → $500), Transporte <strong>40</strong> viajes (en el apunte dice 10 por lapsus; $10 → $11 da exactamente $400 → $440). Total canasta: <strong>$1,480 → $1,600</strong> (\\(\\mathrm{INPC}_1 = 108.11\\), inflación = 8.11%).',
    formulaRole: 'Laspeyres con ponderadores, Inflación compuesta, Salario real y Fisher exacto',
    formulaTex: '$$\\mathrm{INPC}_t = 100\\frac{\\sum q_{i0} P_{it}}{\\sum q_{i0} P_{i0}} \\qquad \\pi_{\\text{anual}} = \\prod_{k=1}^{12}(1 + m_k) - 1 \\qquad r = \\frac{1+i}{1+\\pi} - 1$$',
    formulas: [
      {
        name: 'INPC (Laspeyres) y ponderadores de contribución (Tarea 7 P3c)',
        when: 'Para identificar qué bien pesa más, cuál sube más y cuál aporta más a la inflación',
        tex: '$$\\begin{gathered} \\mathrm{INPC}_t = 100 \\cdot \\frac{\\sum q_{i0} P_{it}}{\\sum q_{i0} P_{i0}}, \\qquad w_{j,0} = \\frac{q_{j,0} P_{j,0}}{C_0} \\\\[6pt] \\pi_{\\text{total}} = \\sum_j w_{j,0} \\cdot \\pi_j \\end{gathered}$$',
        variables: [
          { sym: '\\(q_{j,0}\\)', desc: 'Cantidad fija del bien j en la canasta base' },
          { sym: '\\(w_{j,0}\\)', desc: 'Ponderador o peso en el gasto total del año base' },
          { sym: '\\(\\pi_j\\)', desc: 'Variación porcentual propia del precio del bien j' },
        ],
        mathLang:
          'Multiplica la fracción del gasto base destinada al bien \\(j\\) por su inflación porcentual para descomponer exactamente la inflación agregada en puntos porcentuales (pp).',
        interpretation:
          'Permite detectar por qué un bien de consumo diario (ej. tortillas) domina el impacto sobre el costo de vida frente a bienes con mayor alza porcentual pero menor proporción del presupuesto.',
        example:
          'Tarea 7: Tortillas (39.3% peso × 9.52% = 3.75 pp), Gasolina (27.0% × 12.5% = 3.37 pp), Transporte (33.7% × 11.11% = 3.75 pp) → suma = 10.86%.',
        watchOut: 'La inflación entre \\(t-1\\) y \\(t\\) es \\((\\mathrm{INPC}_t - \\mathrm{INPC}_{t-1})/\\mathrm{INPC}_{t-1}\\); solo puedes restar directamente los puntos del índice cuando \\(\\mathrm{INPC}_{t-1} = 100\\).',
      },
      {
        name: 'Inflación anual compuesta vs. suma de variaciones mensuales',
        when: 'Para trabajar con el Boletín INEGI del INPC mensual (Tarea 7 Prob. 4)',
        tex: '$$\\pi_{\\text{anual}} = \\left[\\prod_{k=1}^{12} (1 + m_k)\\right] - 1 > \\sum_{k=1}^{12} m_k \\quad (\\text{si } m_k > 0)$$',
        variables: [
          { sym: '\\(m_k\\)', desc: 'Tasa de inflación mensual del mes k (en decimal)' },
          { sym: '\\(\\pi_{\\text{anual}}\\)', desc: 'Inflación acumulada en 12 meses consecutivos' },
        ],
        mathLang:
          'Cada inflación mensual se aplica sobre un nivel de precios ya aumentado el mes anterior (compounding geométrico).',
        interpretation:
          'La diferencia respecto a la suma simple es pequeña cuando las tasas mensuales son bajas, pero se amplifica rápidamente ante episodios inflacionarios moderados o altos.',
        example:
          'Con datos INEGI sep 2026 (INPC = 146.075, mensual 0.42%): 12 meses constantes a +0.42% NO dan \\(12 \\times 0.42 = 5.04\\%\\), sino \\((1.0042)^{12} - 1 = 5.16\\%\\).',
        watchOut: 'Convierte porcentajes a decimales (0.42% → 0.0042) antes de elevar a la potencia 12.',
      },
      {
        name: 'Deflactación histórica y Salario Real (Sr. Índice)',
        when: 'Para comparar precios antiguos con actuales o calcular el poder adquisitivo real',
        tex: '$$\\text{Valor}_B = \\text{Valor}_A \\cdot \\frac{\\mathrm{INPC}_B}{\\mathrm{INPC}_A}, \\qquad W_{\\text{real}} = \\frac{W_{\\text{nom}}}{\\mathrm{INPC}/100}$$',
        variables: [
          { sym: '\\(\\text{Valor}_A\\)', desc: 'Cifra nominal observada en el año antiguo A ($)' },
          { sym: '\\(\\mathrm{INPC}_A, \\mathrm{INPC}_B\\)', desc: 'Nivel del índice de precios en los años A y B' },
          { sym: '\\(W_{\\text{real}}\\)', desc: 'Salario valuado a precios constantes del año base ($ base)' },
        ],
        mathLang:
          'Multiplica una cifra antigua por la razón de índices para traerla a pesos actuales; divide el salario nominal entre el índice base 1 para volver al año base.',
        interpretation:
          'Si el salario nominal sube menos en % que el INPC, el salario real cae: puedes comprar menos canastas que antes aunque tu recibo muestre una cifra mayor.',
        example:
          'Autoevaluación 19 P5: si el ingreso sube de $3,000 (INPC=100) a $3,300 (INPC=103), el ingreso real pasa de 30.00 a \\(3,300/103 = 32.04\\) (+6.8%).',
        watchOut: 'Asegúrate de multiplicar por (INPC_destino / INPC_origen) cuando trasladas dinero hacia otra época.',
      },
      {
        name: 'Ecuación exacta de Fisher (tasa real vs. nominal)',
        when: 'Para hallar tasas reales exactas cuando la inflación no es despreciable',
        tex: '$$r = \\frac{1+i}{1+\\pi} - 1 \\approx i - \\pi$$',
        variables: [
          { sym: '\\(r\\)', desc: 'Tasa de interés real exacta (en poder de compra)' },
          { sym: '\\(i\\)', desc: 'Tasa de interés nominal pactada en el contrato' },
          { sym: '\\(\\pi\\)', desc: 'Tasa de inflación efectiva o esperada del periodo' },
        ],
        mathLang:
          'Divide el factor de retorno monetario \\((1+i)\\) entre el factor de encarecimiento de la canasta \\((1+\\pi)\\) y resta 1.',
        interpretation:
          'Cuando \\(\\pi > i\\) inesperadamente, \\(r < 0\\): los ahorradores pierden poder de compra y los deudores pagan sus créditos con pesos abaratados.',
        example:
          'Con \\(i = 20\\%\\) y \\(\\pi = 25\\%\\), \\(r = \\frac{1.20}{1.25} - 1 = -4.0\\%\\) (la resta simple daba −5.0%). Con \\(i = 30\\%\\) y \\(\\pi = 25\\%\\), \\(r = +4.0\\%\\).',
        watchOut: 'Siempre que una pregunta pida la tasa real EXACTA (especialmente con tasas de 2 dígitos), usa el cociente, nunca \\(i - \\pi\\).',
      },
    ],
    combinationNote:
      '<strong>Regla de examen:</strong> en tablas INPC de 3 años recuerda dividir entre \\(\\mathrm{INPC}_{t-1}\\); en boletines mensuales compuestos multiplica factores \\((1 + m_k)\\); y para comparar choques externos vs. locales aplica el filtro: consumo importado → INPC; capital nacional → Deflactor.',
    pluralNote:
      '<strong>Banxico Educa (2024b) &amp; S. Stantcheva (Vídeo U4):</strong> Banxico monitorea la inflación subyacente (excluye agropecuarios y energéticos volátiles) porque la población siente fuerte aversión a las alzas de precios básicos cotidianos.',
    coreLink: { label: 'CORE 2.0 Macro · §4.2–4.3 y Stantcheva', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'inpc-fisher',
    visual: {
      image: './assets/fig-exam-banxico.jpg',
      photoBadge: 'Banxico Educa · Tarea 7',
      photoTitle: 'Laspeyres, ponderadores y composición mensual',
      photoCaption: 'El peso en el gasto del año base define cuánto mueve cada producto a la inflación agregada.',
      chart: 'inpc-vs-deflactor',
    },
  },
];
