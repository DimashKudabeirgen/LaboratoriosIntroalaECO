/**
 * superlab-examen-intensivo/content/mundo-real.js
 * 6 casos practicos paso a paso "Mundo Real -> Modelo" (uno por cada bloque E1-E6 del examen).
 */

export const CASOS_EXAM_REAL = [
  {
    id: 'lago-acuifero-ostrom',
    blockId: 'E1',
    color: '#34d399',
    shortTitle: 'Acuífero / Lago Abierto y Ostrom',
    sourceTag: 'E1 · Bienes Públicos y Comunes · Tarea 5 Prob. 5',
    headline: 'Una laguna costera de acceso libre rinde F(n) = 24n − n² (en miles de pesos) con costo c = 4 por lancha; mientras tanto la alerta sísmica protege a millones sin cobrar entrada',
    context:
      'En acceso libre cada pescador decide solo mirando su ganancia privada; sin reglas ni cuotas, el recurso se satura hasta que la renta total del lago desaparece.',
    visual: { chart: 'mankiw-goods-matrix' },
    steps: [
      {
        short: 'Clasificación exacta',
        prompt: 'Paso 1: Según Mankiw Cap. 11 y CORE §10.7, ¿cómo se clasifican correctamente (a) la laguna sin cooperativa y (b) la señal de alerta sísmica?',
        options: [
          'Laguna abierta = recurso común (no excluible, rival); alerta sísmica = bien público puro (no excluible, no rival).',
          'Ambos son bienes públicos porque están disponibles para todo el mundo.',
          'Laguna abierta = bien club; alerta sísmica = bien privado porque es operada por ingenieros.',
        ],
        answer: 0,
        explanation:
          'En la laguna la pesca de una lancha reduce lo disponible para las demás (rivalidad); en la alerta sísmica que alguien escuche la señal no impide que otros también la reciban.',
      },
      {
        short: 'Acceso libre vs. óptimo',
        prompt: 'Paso 2: Con \\(F(n) = 24n - n^2\\) y costo \\(c = 4\\), ¿cuántas lanchas entran en acceso libre, cuántas en el óptimo social y qué licencia por lancha logra ese óptimo?',
        options: [
          'Acceso libre = 10, óptimo = 20, licencia = 4.',
          'Acceso libre = 20 (\\(24-n=4\\)), óptimo = 10 (\\(24-2n=4\\)), licencia óptima \\(\\tau^* = 10\\) mil (ganancia sube de 0 a 100 mil).',
          'Acceso libre = 24, óptimo = 12, licencia = 12.',
        ],
        answer: 1,
        explanation:
          'Con acceso libre \\(\\mathrm{IMe} = 24 - n = 4 \\Rightarrow n = 20\\). En el óptimo \\(\\mathrm{IMg} = 24 - 2n = 4 \\Rightarrow n^* = 10\\), donde \\(\\mathrm{IMe}(10) = 14\\), así que una licencia de \\(14 - 4 = 10\\) induce exactamente 10 lanchas.',
      },
    ],
    empiricalData:
      'CONAGUA (sobreexplotación de acuíferos del Valle de México y Bajío) y casos empíricos de pesquerías autogobernadas analizados por Elinor Ostrom (CORE §4.6).',
    counterArgument:
      'Alternativa institucional de Ostrom: en lugar de una licencia fiscal externa, los pescadores pueden formar una cooperativa que aplica los principios de Ostrom: límites de membresía claros, reglas locales adaptadas al ciclo biológico y sanciones graduales entre pares.',
    simPreset: { simId: 'comunes', lakeA: 24, boatCost: 4, license: 10 },
  },
  {
    id: 'ladrillera-cierre-lp',
    blockId: 'E2',
    color: '#38bdf8',
    shortTitle: 'Cierre Temporal vs. Salida Competitiva',
    sourceTag: 'E2 · Empresa Competitiva · Tarea Bloque E Prob. 2',
    headline: 'Una fábrica de ladrillos tiene CF = 72 y CV(q) = q³ − 10q² + 40q (mín CVMe = 15; mín CMe = 28). Repentinamente el precio de mercado cae a $20',
    context:
      'Un socio propone cerrar la fábrica de inmediato ("porque a $20 perdemos dinero por debajo de CMe = 28"). Otra socia argumenta que cerrar sería todavía peor.',
    visual: { chart: 'mankiw-cost-curves' },
    steps: [
      {
        short: 'Decisión a $20',
        prompt: 'Paso 1: Si el precio en el corto plazo es $20 (entre \\(\\min CVMe = 15\\) y \\(\\min CMe = 28\\)), ¿qué le conviene hacer a la fábrica?',
        options: [
          'Cerrar temporalmente y producir q = 0 porque tiene pérdidas contables.',
          'Seguir produciendo donde P = CMg: aunque pierde dinero, a q = 5 pierde $47 mil, que es MEJOR que cerrar y perder todo el costo fijo de $72 mil.',
          'Subir su propio precio a $35 aunque sus competidores vendan a $20.',
        ],
        answer: 1,
        explanation:
          'Los $72 mil de costo fijo son hundidos en el corto plazo. Como \\(P = 20 > \\min CVMe = 15\\), cada millar aporta $5 hacia el costo fijo, reduciendo la pérdida de −72 a −47.',
      },
      {
        short: 'Largo plazo',
        prompt: 'Paso 2: Si el precio bajara a $12, ¿qué haría hoy? Y si hubiera libre entrada en largo plazo, ¿a qué precio convergería la industria?',
        options: [
          'A $12 sigue operando; en largo plazo P = 15.',
          'A $12 < 15 cierra temporalmente en corto plazo; y en largo plazo con libre entrada el precio de equilibrio converge al mínimo CMe ($28).',
          'En largo plazo cada fábrica cobra lo que quiera sin entrar ni salir rivales.',
        ],
        answer: 1,
        explanation:
          'En el largo plazo ningún costo es fijo: con beneficio económico negativo salen empresas hasta que sube el precio a \\(\\min CMe = 28\\), donde \\(\\pi_{\\text{econ}} = 0\\).',
      },
    ],
    empiricalData:
      'INEGI Estudio sobre la Demografía de los Negocios (EDN 2019–2023, Problema 6 de Tarea Bloque E): entrada, cierre temporal y salida definitiva de mipymes mexicanas.',
    counterArgument:
      'Matiz empírico (Problema 6e de tu Tarea): en México muchos micronegocios nacieron entre 2021 y 2023 no por beneficios económicos extraordinarios (\\(\\pi_{\\text{econ}} > 0\\)), sino como autoempleo de subsistencia tras la pérdida de empleos formales; el dato clave para distinguir ambos motores es el ingreso relativo frente al salario formal alternativo.',
    simPreset: { simId: 'empresa-mono', aMono: 90, bMono: 2, mcMono: 20 },
  },
  {
    id: 'gaslp-cofece-fusion',
    blockId: 'E3',
    color: '#a78bfa',
    shortTitle: 'Cártel, Fusión IHH y Poder de Mercado',
    sourceTag: 'E3 · Monopolio, COFECE & IHH · Tarea 5 Probs. 3, 7, 8',
    headline: 'En telefonía móvil (cuotas s₁ = 60%, s₂ = 18%, s₃ = 12%, resto 10%), la segunda y tercera operadoras proponen fusionarse; paralelamente COFECE sanciona un cártel de gas LP',
    context:
      'Los directivos aseguran que la fusión "solo une a dos competidores pequeños". Al mismo tiempo, las familias exigen precios máximos legales para frenar abusos.',
    visual: {
      image: './assets/fig-exam-publicos.jpg',
      photoBadge: 'COFECE · Competencia económica',
      photoTitle: 'Poder de mercado, IHH y remedios regulatorios',
      photoCaption: 'La regla ΔIHH = 2·s₁·s₂ evalúa rápidamente cuánto concentra una fusión antes de autorizarla.',
    },
    steps: [
      {
        short: 'Atajo IHH',
        prompt: 'Paso 1: Usando el atajo exacto \\(\\Delta \\mathrm{IHH} = 2 \\cdot s_1 \\cdot s_2\\), ¿en cuántos puntos sube el índice si se fusionan dos competidores con 18% y 12% de mercado?',
        options: [
          '+30 puntos.',
          '+432 puntos (\\(2 \\times 18 \\times 12\\)), elevando un mercado que ya superaba el umbral de 1,800 (\\(60^2 = 3,600\\)).',
          '+216 puntos.',
        ],
        answer: 1,
        explanation:
          'Como \\((s_1 + s_2)^2 - (s_1^2 + s_2^2) = 2s_1s_2\\), la concentración sube en \\(2(18)(12) = 432\\) puntos.',
      },
      {
        short: 'Cártel vs. precios máximos',
        prompt: 'Paso 2: Frente a un historial de colusión como el del gas LP en México (Problema 8 Tarea 5), ¿qué compara el análisis económico entre precios máximos vs. sanción + apertura?',
        options: [
          'Fijar precios máximos por debajo del equilibrio crea escasez/racionamiento y reduce incentivos de entrada, mientras sancionar la colusión y facilitar nuevos competidores ataca la raíz del poder de mercado.',
          'Los precios máximos siempre eliminan los cárteles sin afectar el abasto.',
          'Un monopolista maximiza bienestar social cuando P > CMg.',
        ],
        answer: 0,
        explanation:
          'Los controles de precios reducen la oferta y generan filas o desabasto; promover entrada y multar acuerdos colusorios restaura \\(P \\to CMg\\).',
      },
    ],
    empiricalData:
      'COFECE (2018; multa de 2,400 millones al cártel de gas LP en 2022) e IFT (cuotas de telefonía móvil, Problema 7 de Tarea Bloque E).',
    counterArgument:
      'Mejor argumento a favor de topes temporales: en bienes esenciales con demanda muy inelástica (8 de cada 10 hogares cocinan con gas LP) y donde la entrada de nuevos ductos o terminales tarda años, un techo bien calibrado por encima del costo competitivo (\\(P_{\\text{max}} \\ge CMg\\)) puede transferir rentas monopólicas inmediatas mientras madura la competencia —el dato clave es la evolución de inventarios y desabasto regional.',
    simPreset: { simId: 'empresa-mono', aMono: 90, bMono: 2, mcMono: 10 },
  },
  {
    id: 'desigualdad-mx-redistr',
    blockId: 'E4',
    color: '#f472b6',
    shortTitle: 'Gini en México vs. OCDE y Trabajo Forzoso',
    sourceTag: 'E4 · Desigualdad y Pobreza · Esquivel (2015) · Lustig (2020) · CORE §5.6',
    headline: 'Antes de impuestos y transferencias, el Gini de mercado en México (~0.46) es similar al de varios países europeos (~0.47); pero tras la acción fiscal Europa baja a ~0.30 y México apenas a ~0.43',
    context:
      'Quienes observan solo la desigualdad final suelen asumir que todo se debe al mercado laboral, ignorando cuánto corrige (o deja de corregir) el sistema fiscal.',
    visual: { chart: 'core-lorenz-gini' },
    steps: [
      {
        short: 'Lectura de Gini y Lorenz',
        prompt: 'Paso 1: En la Curva de Lorenz, ¿qué explica la brecha entre México (G ≈ 0.43) y el promedio OCDE (G ≈ 0.31)?',
        options: [
          'La curva de Lorenz de México está más alejada de la diagonal de 45° (mayor área A), reflejando una redistribución fiscal débil y alta concentración en el 1% superior (Esquivel 2015).',
          'Significa que en la OCDE el 10% más pobre gana lo mismo que el 10% más rico.',
          'Significa que el PIB nominal de México es mayor al de toda la OCDE.',
        ],
        answer: 0,
        explanation:
          'Cuanto mayor es el área entre la línea de igualdad perfecta y la curva de Lorenz, mayor es el coeficiente de Gini.',
      },
      {
        short: 'Multidimensionalidad e historia',
        prompt: 'Paso 2: Según CONEVAL, Lustig (2020) y CORE §5.6 ("larga sombra del trabajo forzoso"), ¿por qué medir solo el PIB per cápita o solo ingresos corrientes es insuficiente?',
        options: [
          'Porque la pobreza es multidimensional (salud, educación, seguridad social, vivienda, servicios, alimentación) y las brechas actuales cargan legados históricos de baja movilidad social.',
          'Porque el PIB siempre sobreestima el salario real.',
          'Porque las transferencias focalizadas nunca reducen el coeficiente de Gini.',
        ],
        answer: 0,
        explanation:
          'Combinar ingresos con carencias sociales y contexto histórico explica por qué el crecimiento agregado por sí solo no elimina la pobreza extrema.',
      },
    ],
    empiricalData:
      'CONEVAL (Medición Multidimensional de la Pobreza), ENIGH–INEGI, Gerardo Esquivel (2015) y Nora Lustig (2020).',
    counterArgument:
      'Trade-off fiscal en economías con alta informalidad: elevar tasas marginales sin combatir evasión ni mejorar la calidad de escuelas y clínicas públicas puede incentivar informalidad sin mejorar la movilidad social; la evidencia decisiva es el análisis de incidencia fiscal neta (impuestos pagados vs. transferencias en especie y efectivo por decil).',
    simPreset: { simId: 'lorenz', giniExp: 2.5, redistrib: 12 },
  },
  {
    id: 'pib-valor-fred',
    blockId: 'E5',
    color: '#22d3ee',
    shortTitle: 'Valor Añadido, FRED y Límites del PIB',
    sourceTag: 'E5 · Medición del PIB · Mankiw Cap. 23 · Ampliación 3.3 · Ej. 3.4 FRED',
    headline: 'Una cadena productiva suma $830 en facturas brutas (trigo $120 → harina $260 → pan $450); mientras un analista en FRED reporta un auge del 14% usando el PIB nominal',
    context:
      'Confundir ventas brutas con valor añadido o series nominales con reales en FRED lleva a exagerar tanto el tamaño de la economía como su crecimiento físico.',
    visual: {
      image: './assets/fig-exam-pib.jpg',
      photoBadge: 'St. Louis Fed (2020) · CORE Ej. 3.4',
      photoTitle: 'Separando producción física de inflación',
      photoCaption: 'Valor añadido elimina doble conteo; PIB real a precios constantes revela el crecimiento verdadero.',
      chart: 'pib-nominal-vs-real',
    },
    steps: [
      {
        short: 'Valor añadido',
        prompt: 'Paso 1: ¿Cuál es el aporte real al PIB de la cadena trigo ($120) → harina ($260) → pan ($450) y cómo se compara con la Renta Nacional (Ampliación 3.3)?',
        options: [
          'Aporta $830 porque cada empresa emitió una factura.',
          'Aporta $450 (suma de valores añadidos $120 + $140 + $190), idéntico al gasto final y a la suma de salarios + beneficios de las tres etapas.',
          'Aporta $380 que es la suma de insumos intermedios.',
        ],
        answer: 1,
        explanation:
          'Los tres enfoques del PIB (Gasto, Valor Añadido e Ingreso) arrojan el mismo resultado ($450) sin contar dos veces el trigo o la harina.',
      },
      {
        short: 'FRED y bienestar',
        prompt: 'Paso 2: Si el PIB nominal sube 14% pero el PIB real (GDPC1 en FRED) sube solo 2.5%, ¿qué ocurrió? ¿Qué omite ese PIB real respecto al bienestar?',
        options: [
          'Casi todo el salto fue inflación interna (Deflactor ~+11.2%). Además, el PIB omite el ocio, el trabajo doméstico no remunerado, la contaminación ambiental y la distribución.',
          'Significa que se exportó 14% más de petróleo.',
          'El PIB incluye el trabajo de cuidados en casa pero omite el gasto público.',
        ],
        answer: 0,
        explanation:
          'Para comparar prosperidad en FRED hay que usar series reales per cápita y complementar con indicadores ambientales y distributivos.',
      },
    ],
    empiricalData:
      'Federal Reserve Bank of St. Louis (FRED: nominal GDP vs. real GDPC1, video 2020) e INEGI (Sistema de Cuentas Nacionales).',
    counterArgument:
      'Valor práctico del PIB a pesar de sus límites: aunque no mide calidad ambiental ni trabajo no remunerado, un PIB real per cápita mayor se asocia estrechamente con menor mortalidad infantil, mayor esperanza de vida y mejor cobertura educativa.',
    simPreset: { simId: 'pib-deflactor', pm: 3.5, qm: 110, pl: 6.5, ql: 45 },
  },
  {
    id: 'inpc-stantcheva-fisher',
    blockId: 'E6',
    color: '#fbbf24',
    shortTitle: 'Gasolina Importada, Stantcheva y Fisher',
    sourceTag: 'E6 · INPC, Deflactor y Fisher · Banxico Educa (2024b) · Vídeo U4 S. Stantcheva',
    headline: 'Sube 25% la gasolina importada que compran las familias, tu salario nominal sube 6% cuando la inflación es 9%, y firmaste un crédito al 8% nominal',
    context:
      'Los hogares sienten que su esfuerzo laboral no alcanza y confunden rendimientos nominales con tasas reales después de inflación.',
    visual: {
      image: './assets/fig-exam-comercio.jpg',
      photoBadge: 'Banxico Educa · Mankiw Cap. 24',
      photoTitle: 'Bienes importados, costo de vida y tasas reales',
      photoCaption: 'Los choques externos al consumidor mueven el INPC aunque no formen parte del Deflactor doméstico.',
      chart: 'fisher-salario-real',
    },
    steps: [
      {
        short: 'INPC vs. Deflactor',
        prompt: 'Paso 1: Ante el alza de la gasolina importada que compran los hogares (mientras la maquinaria nacional no sube), ¿qué índice refleja el choque?',
        options: [
          'El INPC (mide consumo familiar incluyendo bienes importados), mientras el Deflactor del PIB permanece sin efecto directo.',
          'Solo el Deflactor del PIB.',
          'Ambos caen porque las familias sustituyen gasolina.',
        ],
        answer: 0,
        explanation:
          'Es la regla espejo clásica (CORE Ej. 4.3): bienes importados de consumo afectan al INPC; maquinaria de capital nacional afecta al Deflactor.',
      },
      {
        short: 'Salario real y Fisher',
        prompt: 'Paso 2: Con salario nominal +6%, inflación 9% y tasa nominal de crédito 8%, ¿qué ocurre en términos reales y qué explica Stantcheva?',
        options: [
          'El salario real cae (−2.75%); la tasa real exacta del crédito es −0.92% (gana el deudor). Stantcheva explica que la gente resiente la inflación como pérdida injusta frente a su esfuerzo.',
          'El salario real sube +6% y gana el banco acreedor.',
          'El INPC subestima el costo de vida por el sesgo de sustitución.',
        ],
        answer: 0,
        explanation:
          'Dividiendo por índices de precios: \\(1.06/1.09 - 1 = -2.75\\%\\) salarial y \\(1.08/1.09 - 1 = -0.92\\%\\) real en el crédito.',
      },
    ],
    empiricalData:
      'Banco de México (Banxico Educa 2024b: INPC subyacente vs. no subyacente) y encuesta comparativa de Stefanie Stantcheva (CORE Vídeo U4).',
    counterArgument:
      'Matiz de indexación: si los salarios o contratos de deuda estuvieran indexados automáticamente al INPC (o en UDIS), ni el trabajador perdería −2.75% real ni el acreedor perdería frente a una inflación sorpresiva.',
    simPreset: { simId: 'inpc-fisher', dImp: 25, dCap: 0, wNom: 10600, iRate: 8, piRate: 9 },
  },
];
