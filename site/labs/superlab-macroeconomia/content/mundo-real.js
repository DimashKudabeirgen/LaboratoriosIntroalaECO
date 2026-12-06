/**
 * superlab-macroeconomia/content/mundo-real.js
 * 4 casos reales de Mexico para entrenar "Mundo Real -> Modelo Macro".
 */

export const CASOS_MACRO_REAL = [
  {
    id: 'choque-petroleo-inpc',
    blockId: 'J',
    color: '#fb7185',
    shortTitle: 'Choque Petrolero y Estanflación',
    sourceTag: 'Bloques G y J · Macroeconomía de Corto Plazo',
    headline: 'El precio internacional del petróleo se dispara 60%, encareciendo combustibles importados y fletes',
    context:
      'En una economía importadora neta de gasolinas refinadas, el salto en energía golpea simultáneamente los costos logísticos de las empresas y el bolsillo de las familias.',
    visual: { chart: 'banxico-inflacion-tasa' },
    steps: [
      {
        short: 'INPC vs. Deflactor',
        prompt: 'Paso 1: Ante un encarecimiento de gasolina importada, ¿qué índice de precios sube más de inmediato?',
        options: [
          'El Deflactor del PIB, porque mide únicamente bienes importados.',
          'El INPC, porque refleja una canasta de consumo que incluye combustibles importados, mientras el Deflactor solo incluye producción doméstica.',
          'Ninguno de los dos, porque la energía no entra en cuentas nacionales.',
        ],
        answer: 1,
        explanation:
          'Distinción clásica de examen (Mankiw Cap. 24): el INPC captura bienes de consumo importados; el deflactor refleja precios de bienes producidos dentro del país.',
      },
      {
        short: 'Curva OA–DA',
        prompt: 'Paso 2: En el modelo OA–DA, ¿qué curva se desplaza y cómo se llama el fenómeno resultante?',
        options: [
          'La OACP se desplaza hacia la izquierda: sube el nivel de precios (\\(P\\)) y cae la producción (\\(Y\\)) — <strong>estanflación</strong>.',
          'La DA se desplaza a la derecha generando auge sin inflación.',
          'La OALP se desplaza a la derecha.',
        ],
        answer: 0,
        explanation:
          'Mayores costos de energía elevan los costos de producción a cada nivel de producto: \\(OACP\\) ← izquierda → recesión con inflación simultánea (estanflación).',
      },
      {
        short: 'Dilema Banxico',
        prompt: 'Paso 3: Si el Banco Central decide <em>acomodar</em> el choque bajando tasas para recuperar \\(Y\\), ¿cuál es el costo?',
        options: [
          'Reduce la inflación inmediatamente a cero.',
          'Desplaza la DA a la derecha, recupera \\(Y\\) más rápido, pero consolida un nivel de precios e inflación aún más altos.',
          'Mueve la OALP hacia la izquierda permanentemente.',
        ],
        answer: 1,
        explanation:
          'Ese es el dilema clásico de los choques adversos de oferta: la política monetaria solo mueve la DA, no puede bajar inflación y subir producción al mismo tiempo.',
      },
    ],
    empiricalData:
      'INEGI (INPC subyacente vs. no subyacente — energéticos), Banco de México (Informe Trimestral de Inflación) y precios internacionales WTI/Brent (EIA/FRED).',
    counterArgument:
      'Matiz de política mexicana: el estímulo fiscal al IEPS de combustibles amortigua el traspaso al INPC en el corto plazo, pero reduce ingresos tributarios (ampliando el déficit público y presionando el mercado de fondos prestables). Dato decisivo: recaudación neta de IEPS gasolinas (SHCP) vs. inflación no subyacente.',
    simPreset: { simId: 'oadas', daShift: 0, oaShift: -18 },
  },
  {
    id: 'deficit-crowding-out',
    blockId: 'H',
    color: '#34d399',
    shortTitle: 'Déficit Público y Tasas',
    sourceTag: 'Bloque H · Fondos Prestables · México',
    headline: 'El gobierno amplía su déficit fiscal en 2 puntos del PIB para financiar gasto corriente y subsidios',
    context:
      'El gasto público crece más rápido que la recaudación tributaria, obligando a Hacienda a emitir más bonos (CETES / Bonos M) en el mercado financiero.',
    visual: {
      image: './assets/fig-macro-pib.jpg',
      photoBadge: 'SHCP — Fondos prestables',
      photoTitle: 'Déficit fiscal vs. inversión productiva privada',
      photoCaption: 'Cuando el sector público absorbe ahorro nacional, sube la tasa real r y se posponen proyectos de capital.',
    },
    steps: [
      {
        short: 'Modelo correcto',
        prompt: 'Paso 1: En el largo plazo (economía cerrada), ¿qué mercado explica el impacto sobre la tasa de interés real y la inversión privada?',
        options: [
          'El mercado de fondos prestables (oferta = ahorro nacional \\(S\\), demanda = inversión \\(I\\)).',
          'La frontera de posibilidades de producción de dos bienes.',
          'El modelo de monopolio natural regulado.',
        ],
        answer: 0,
        explanation:
          'El ahorro nacional es \\(S = S_{\\text{priv}} + (T - G)\\); un mayor déficit hace más negativo el ahorro público.',
      },
      {
        short: 'Desplazamiento',
        prompt: 'Paso 2: ¿Qué curva se desplaza en el mercado de fondos prestables y qué pasa con \\(r\\) e \\(I\\)?',
        options: [
          'Aumenta la demanda de fondos prestables y baja la tasa de interés real.',
          'La oferta de fondos prestables (ahorro nacional) se desplaza a la izquierda → <strong>sube la tasa real \\(r\\)</strong> → <strong>cae la inversión privada \\(I\\)</strong> (<em>crowding out</em>).',
          'La oferta de fondos se desplaza a la derecha porque el gobierno emite bonos.',
        ],
        answer: 1,
        explanation:
          'Trampa clásica: que el gobierno pida prestado reduce el ahorro nacional disponible para inversión privada, encareciendo el financiamiento (↑\\(r\\)) y desplazando proyectos privados (↓\\(I\\)).',
      },
    ],
    empiricalData:
      'SHCP (Requerimientos Financieros del Sector Público — RFSP), Banxico (tasas reales de Udibonos/CETES) e INEGI (Inversión Fija Bruta privada).',
    counterArgument:
      'Contra-argumento (Equivalencia Ricardiana y gasto en infraestructura): si los hogares ahorran más previendo impuestos futuros, \\(S_{\\text{priv}}\\) compensa parte del déficit; y si el déficit financia infraestructura productiva complementaria (puertos, energía), puede atraer (<em>crowd-in</em>) inversión privada. Dato decisivo: tasa de ahorro privado y composición inversión vs. gasto corriente en SHCP.',
    simPreset: { simId: 'loanable', deficit: 18 },
  },
  {
    id: 'banxico-tasa-inflacion',
    blockId: 'I',
    color: '#fbbf24',
    shortTitle: 'Banxico Sube la Tasa Objetivo',
    sourceTag: 'Bloques I y J · Política Monetaria',
    headline: 'Con inflación subyacente en 5.2%, la Junta de Gobierno de Banxico restringe la liquidez y sube la tasa objetivo',
    context:
      'Ante presiones persistentes de demanda y expectativas de inflación por encima del techo de 4%, el banco central adopta una postura restrictiva.',
    visual: {
      image: './assets/fig-macro-banxico.jpg',
      photoBadge: 'Banco de México — Junta de Gobierno',
      photoTitle: 'Ciclo restrictivo para anclar el INPC',
      photoCaption: 'Subir la tasa objetivo enfría el crédito y aprecia el tipo de cambio para enfriar la Demanda Agregada.',
      chart: 'banxico-inflacion-tasa',
    },
    steps: [
      {
        short: 'Instrumento OMA',
        prompt: 'Paso 1: En el modelo del mercado de dinero, ¿qué operación de mercado abierto equivale a contraer la oferta monetaria?',
        options: [
          'Vender bonos al público/bancos para retirar liquidez (\\(OM\\) ← izquierda), elevando la tasa de interés \\(i\\).',
          'Comprar bonos para inyectar dinero en la economía.',
          'Reducir el coeficiente de reservas obligatorias a cero.',
        ],
        answer: 0,
        explanation:
          'Al vender bonos, los bancos entregan dinero a Banxico: cae la oferta monetaria y sube el costo de oportunidad de mantener dinero (\\(i\\)).',
      },
      {
        short: 'Transmisión a DA',
        prompt: 'Paso 2: ¿Cómo llega esa mayor tasa de interés a frenar la inflación en el modelo OA–DA y en economía abierta?',
        options: [
          'Encarece el crédito (↓\\(I\\), ↓\\(C\\) duradero) y atrae capitales apreciando el tipo de cambio (↓\\(XN\\)) → <strong>DA se desplaza a la izquierda</strong>.',
          'Aumenta la inversión privada y desplaza la DA a la derecha.',
          'Aumenta directamente la productividad de las fábricas en el corto plazo.',
        ],
        answer: 0,
        explanation:
          'Los canales de transmisión (crédito, tipo de cambio y expectativas) enfrían la Demanda Agregada, moderando presiones de precios.',
      },
    ],
    empiricalData:
      'Banco de México (Tasa objetivo de fondeo interbancario, Encuesta de Expectativas de Especialistas y tipo de cambio FIX).',
    counterArgument:
      'Límite de la política monetaria: si la inflación proviene principalmente de cuellos de botella externos o sequías agrícolas (oferta) y no de exceso de demanda, subir tasas frena la actividad económica con un rezago de 4 a 8 trimestres antes de ver el efecto pleno en precios.',
    simPreset: { simId: 'money', oma: -16, reservePct: 10 },
  },
  {
    id: 'desempleo-informalidad-mx',
    blockId: 'H',
    color: '#22d3ee',
    shortTitle: 'Desempleo 2.7% vs. Informalidad 55%',
    sourceTag: 'Bloque H · ENOE · Mercado Laboral México',
    headline: 'INEGI reporta tasa de desempleo abierto de 2.7% en México, pero 54.8% de los ocupados trabaja en la informalidad',
    context:
      'Un analista concluye que "el mercado laboral mexicano está en pleno empleo saludable porque su desempleo es menor que el de Francia o España".',
    visual: { chart: 'inegi-enoe-informal' },
    steps: [
      {
        short: 'Diagnóstico crítico',
        prompt: 'Paso 1: ¿Por qué una tasa de desempleo abierto muy baja en México NO prueba por sí sola buena salud laboral?',
        options: [
          'Porque al no existir un seguro de desempleo federal amplio, las personas que pierden empleo formal se refugian en autoempleo precario o informalidad (cuentan como "ocupados" en la ENOE).',
          'Porque los trabajadores informales siempre se contabilizan como desempleados.',
          'Porque la ENOE no entrevista a hogares urbanos.',
        ],
        answer: 0,
        explanation:
          'Quien vende en la calle unas horas a la semana cuenta como ocupado para la OIT/ENOE; además, los trabajadores <em>desalentados</em> salen de la PEA y bajan artificialmente la tasa.',
      },
      {
        short: 'Consecuencia macro',
        prompt: 'Paso 2: Según La Porta & Shleifer (2014) y el Syllabus, ¿qué implica una alta informalidad para el crecimiento de largo plazo?',
        options: [
          'Las firmas informales suelen ser diminutas, con bajo acceso a crédito/tecnología y productividad mucho menor, frenando el crecimiento del PIB per cápita y estrechando la base fiscal.',
          'Aumenta automáticamente la recaudación del ISR.',
          'Elimina el desempleo estructural de largo plazo.',
        ],
        answer: 0,
        explanation:
          'La productividad agregada cae cuando una gran fracción del trabajo permanece atrapada en micronegocios de baja escala sin seguridad social ni financiamiento.',
      },
    ],
    empiricalData:
      'INEGI (ENOE — Tasa de Desocupación, Tasa de Informalidad Laboral TIL1 y Tasa de Subocupación).',
    counterArgument:
      'Matiz importante: la informalidad funciona como colchón social ante choques recesivos cuando no hay seguro de desempleo; eliminarla por pura sanción sin reformar costos no salariales ni calidad de servicios públicos agravaría la pobreza. Dato decisivo: transiciones trimestrales formal ↔ informal en el panel de la ENOE.',
    simPreset: { simId: 'open', nomFx: 18, pLocal: 112, pForeign: 105 },
  },
];
