/**
 * superlab-examen-intensivo/content/mundo-real.js
 * 6 casos practicos paso a paso "Mundo Real -> Modelo" (uno por bloque E1-E6) calibrados con cifras oficiales 2024-2026.
 */

export const CASOS_EXAM_REAL = [
  {
    id: 'lago-acuifero-ostrom',
    blockId: 'E1',
    color: '#34d399',
    shortTitle: 'Acuífero / Lago Abierto y Periférico',
    sourceTag: 'E1 · Bienes Públicos y Comunes · Parcial 2A/2B · Tarea 5 Prob. 5',
    headline: 'Una laguna abierta rinde F(n) = 24n − n² (c = 4), el gobierno opera el transporte público, y el Periférico sin casetas pasa de fluido (11 a.m.) a congestionado (8 a.m.)',
    context:
      'En exámenes del CIDE se confunde "público = operado por el gobierno", o se ignora cómo la congestión transforma un bien no rival en un recurso común sobreexplotado.',
    visual: { chart: 'mankiw-goods-matrix' },
    steps: [
      {
        short: 'Clasificación Parcial 2A/2B',
        prompt: 'Paso 1: Según CORE §10.7 y los solucionarios del Parcial 2, ¿cómo se clasifican correctamente (a) el transporte público estatal y (b) el Periférico sin casetas a las 11 a.m. vs. 8 a.m.?',
        options: [
          'Transporte público = bien público congestionable (es excluible por tarifa y parcialmente rival en hora pico); Periférico sin casetas = bien público a las 11 a.m. (no rival) y recurso de acceso abierto a las 8 a.m. (rival).',
          'Ambos son bienes públicos puros porque los administra el Estado.',
          'Ambos son recursos comunes independientemente del nivel de tráfico.',
        ],
        answer: 0,
        explanation:
          'Elemento indispensable de la rúbrica oficial: la clasificación depende de exclusión y rivalidad (y la rivalidad depende del nivel de uso), nunca de quién provee el bien.',
      },
      {
        short: 'Acceso libre vs. óptimo',
        prompt: 'Paso 2: Con \\(F(n) = 24n - n^2\\) y costo \\(c = 4\\) por lancha en el lago, ¿cuántas lanchas entran en acceso libre, cuántas en el óptimo social y qué licencia por lancha logra ese óptimo?',
        options: [
          'Acceso libre = 10, óptimo = 20, licencia = 4.',
          'Acceso libre = 20 (\\(24-n=4\\)), óptimo = 10 (\\(24-2n=4\\)), licencia óptima \\(\\tau^* = 10\\) mil (ganancia sube de 0 a 100 mil).',
          'Acceso libre = 24, óptimo = 12, licencia = 12.',
        ],
        answer: 1,
        explanation:
          'En acceso libre se disipa toda la renta común (\\(n=20\\)); la licencia iguala la externalidad en el óptimo (\\(\\mathrm{IMe}(10) - 4 = 10\\)).',
      },
    ],
    empiricalData:
      'Solucionarios oficiales Parcial 2A/2B (reactivos I.1) y estudio de gobernanza local de recursos de Elinor Ostrom (CORE §4.6).',
    counterArgument:
      'Alternativa de Ostrom vs. Sandel: frente a licencias monetarias o privatización, una cooperativa con límites de membresía, monitoreo mutuo y sanciones graduales logra evitar la sobrepesca sin exacerbar exclusiones por dinero.',
    simPreset: { simId: 'comunes', lakeA: 24, boatCost: 4, license: 10 },
  },
  {
    id: 'ladrillera-cierre-lp',
    blockId: 'E2',
    color: '#38bdf8',
    shortTitle: 'Cierre Temporal vs. Salida Competitiva',
    sourceTag: 'E2 · Empresa Competitiva · Tarea Bloque E Prob. 2 · Apuntes págs. 1–2',
    headline: 'Una ladrillera tiene CF = 72, CV(q) = q³ − 10q² + 40q (mín CVP = 15; mín CTP = 28). El precio cae a $20 y el socio exige cerrar de inmediato',
    context:
      'Confundir costos fijos hundidos con costos evitables en el corto plazo lleva a tomar malas decisiones de cierre; en largo plazo cambia el ajuste cuando todos los insumos (K y L) son variables.',
    visual: { chart: 'mankiw-cost-curves' },
    steps: [
      {
        short: 'Decisión a $20',
        prompt: 'Paso 1: Con precio $20 (entre \\(\\min CVP = 15\\) y \\(\\min CTP = 28\\)), ¿qué le conviene en el corto plazo?',
        options: [
          'Cerrar temporalmente y perder −$72 mil.',
          'Seguir operando donde \\(P = CMg\\) (q = 5): pierde $47 mil, recuperando $25 mil hacia el costo fijo ya hundido.',
          'Subir su precio individual a $30 para no perder.',
        ],
        answer: 1,
        explanation:
          'Solo cierra temporalmente en corto plazo si \\(P < \\min CVP = 15\\). Además recuerda la distinción de tus apuntes: \\(IP = P\\) vale siempre, pero \\(IMg = P\\) vale únicamente en competencia perfecta.',
      },
      {
        short: 'Mankiw vs. CORE y Largo Plazo',
        prompt: 'Paso 2: Si el precio cayera a $12, ¿qué haría hoy? ¿Y qué añade CORE Econ a los supuestos de Mankiw sobre mercados competitivos?',
        options: [
          'A $12 sigue produciendo; CORE agrega libre entrada.',
          'A $12 < 15 cierra temporalmente; en largo plazo (variando capital K) la libre entrada lleva el precio a $28. CORE añade además ausencia de externalidades y contratos completos.',
          'CORE solo exige un precio único.',
        ],
        answer: 1,
        explanation:
          'Tabla exacta de tus apuntes (pág. 1): CORE suma a Mankiw los supuestos de contratos completos y cero externalidades.',
      },
    ],
    empiricalData:
      'INEGI Estudio sobre la Demografía de los Negocios (EDN 2019–2023, Tarea Bloque E Prob. 6) y notas de clase sobre envolvente de largo plazo \\(Q = f(L,K)\\).',
    counterArgument:
      'Matiz de datos reales (Prob. 6e): muchos microemprendimientos mexicanos entre 2021 y 2023 nacieron no por beneficios económicos extraordinarios (\\(\\pi_{\\text{econ}} > 0\\)), sino como respuesta al desempleo formal tras choques macro.',
    simPreset: { simId: 'empresa-mono', aMono: 90, bMono: 2, mcMono: 20 },
  },
  {
    id: 'gaslp-cofece-fusion',
    blockId: 'E3',
    color: '#a78bfa',
    shortTitle: 'Cártel, Monopsonio e IHH (COFECE)',
    sourceTag: 'E3 · Monopolio y Competencia · Tarea 5 Probs. 3, 5, 7, 8 · Apuntes págs. 3–4',
    headline: 'Telefonía móvil (cuotas 60%, 18%, 12%): fusionar el 2.º y 3.er operador sube el IHH en +432 pts; mientras un monopsonio laboral en provincia paga w < w*',
    context:
      'Tanto en el mercado de bienes (IMg con doble pendiente negativa, ej. IMg = −92 en apuntes) como en el laboral (CMgL doble pendiente), el poder de mercado restringe cantidades.',
    visual: {
      image: './assets/fig-exam-publicos.jpg',
      photoBadge: 'COFECE · Apuntes pág. 4',
      photoTitle: 'Concentración IHH, colusión y monopsonio',
      photoCaption: 'La autoridad evalúa fusiones horizontales (ΔIHH = 2·s₁·s₂), persigue cárteles o regula monopolios naturales.',
      chart: 'monopsonio-laboral',
    },
    steps: [
      {
        short: 'Planificador central e IHH',
        prompt: 'Paso 1: En telefonía móvil (18% y 12% buscan fusionarse), ¿en cuánto sube el IHH y cuáles son las 3 opciones del planificador central ante un monopolio (Apuntes pág. 3)?',
        options: [
          'El IHH sube +432 puntos (\\(2 \\times 18 \\times 12\\)). El planificador puede: (1) regular precios, colusiones y fusiones horizontales; (2) propiedad estatal en monopolios naturales; o (3) no hacer nada.',
          'Sube +30 puntos y siempre hay que privatizar el agua potable.',
          'Sube +216 puntos y nunca se regulan las fusiones horizontales.',
        ],
        answer: 0,
        explanation:
          'Atajo exacto \\(2s_1s_2\\) para fusiones horizontales en mercados ya concentrados (IHH > 1,800).',
      },
      {
        short: 'Monopsonio laboral',
        prompt: 'Paso 2: Si el único empleador de un pueblo enfrenta oferta \\(w = 80 + 2L\\) y \\(VPMg_L = 320 - 2L\\), ¿por qué fija \\(L_m = 40 < L^* = 60\\) y \\(w_m = 160 < w^* = 200\\)?',
        options: [
          'Porque al subir el salario para contratar a alguien más debe subirlo a todos los empleados previos, haciendo que \\(CMg_L = 80 + 4L\\) crezca el doble de rápido que la oferta laboral.',
          'Porque en monopsonio la demanda laboral tiene pendiente positiva.',
          'Porque el salario mínimo de $200 siempre destruye empleo en monopsonio.',
        ],
        answer: 0,
        explanation:
          'Por eso un salario mínimo moderado hasta $200 aplana \\(CMg_L\\) y puede aumentar tanto el empleo como el salario.',
      },
    ],
    empiricalData:
      'COFECE (2018; sanción de >$2,400M al cártel de Gas LP 2022) e IFT cuotas móviles 2025 (Tarea Bloque E Prob. 7).',
    counterArgument:
      'Matiz de evidencia empírica (Prob. 5d): aunque en monopsonio el salario mínimo moderado eleva empleo, observar que el empleo no cayó en datos agregados (Prob. 7) no prueba por sí solo monopsonio sin controlar por otros determinantes.',
    simPreset: { simId: 'empresa-mono', aMono: 90, bMono: 2, mcMono: 10 },
  },
  {
    id: 'desigualdad-mx-redistr',
    blockId: 'E4',
    color: '#f472b6',
    shortTitle: 'Dos Ginis 2024, INEGI Pobreza y Selección',
    sourceTag: 'E4 · Lectura Oficial 2026 · ENIGH 2024 · INEGI 118/25 · Arceo-Gómez & Campos-Vázquez',
    headline: 'En 2024 el INEGI publica Gini de 0.391 (hogares) y pobreza de 29.6% (con 32.2% vulnerables por carencias), mientras el Banco Mundial reporta 42.6 para México',
    context:
      'Además, desde julio de 2025 el INEGI reemplazó al desaparecido CONEVAL en la medición oficial de pobreza, y las brechas salariales observadas esconden fuerte selección laboral.',
    visual: { chart: 'core-lorenz-gini' },
    steps: [
      {
        short: 'Dos Ginis y Pobreza INEGI',
        prompt: 'Paso 1: ¿Por qué INEGI (0.391) y Banco Mundial (42.6) difieren en el mismo año 2024, y qué pasó con los grupos de pobreza INEGI entre 2022 y 2024?',
        options: [
          'INEGI ordena hogares por ingreso del hogar, mientras el Banco Mundial mide ingreso por persona armonizado (ambos son ciertos). Entre 2022 y 2024 la pobreza cayó de 36.3% a 29.6%, pero vulnerables por carencias subió a 32.2% (48.2% sin seguridad social).',
          'Uno de los dos cometió un error de suma al pasar de CONEVAL a INEGI.',
          'Al subir 20% todos los ingresos desaparecería automáticamente la carencia de seguridad social.',
        ],
        answer: 0,
        explanation:
          'Lección central de la Lectura: un indicador no es su nombre, es su fórmula y unidad de análisis; además cruzar la línea monetaria no elimina carencias como seguridad social.',
      },
      {
        short: 'Selección positiva y 3 filosofías',
        prompt: 'Paso 2: ¿Por qué corregir por participación laboral en México sube la brecha de género de 6.1% a 26% (Arceo-Gómez & Campos-Vázquez 2014), y cómo juzgaría el Libertarismo vs. Rawls una pensión universal?',
        options: [
          'Porque las mujeres que participan en el mercado asalariado tienen selección positiva (rasgos asociados a salarios más altos). Rawls apoya la pensión si mejora al peor situado (maximin); el Libertarismo (Nozick) critica financiarla con impuestos coactivos.',
          'Porque participan solo las mujeres de menor escolaridad; y el Libertarismo exige igualar todos los ingresos finales.',
          'Porque los impuestos proporcionales reducen el Gini a la mitad.',
        ],
        answer: 0,
        explanation:
          'Al corregirse el sesgo de selección se revela la brecha potencial completa; Rawls es equidad sustantiva y Nozick equidad procedimental.',
      },
    ],
    empiricalData:
      'INEGI ENIGH 2024 (Gini 0.391 con transferencias vs. 0.450 contable sin ellas), INEGI Comunicado 118/25, Banco Mundial SI.POV.GINI (42.6), CEEY ESRU-EMOVI 2023 y Arceo-Gómez & Campos-Vázquez (2014).',
    counterArgument:
      'Alerta metodológica de la Lectura ("contabilidad no es causalidad"): restar transferencias de los ingresos actuales (0.450 vs. 0.391) ignora cómo cambiarían la oferta laboral o el apoyo privado familiar sin ellas; y el Gini sigue sin captar distancias absolutas crecientes (Lustig 2020).',
    simPreset: { simId: 'lorenz', giniExp: 2.35, redistrib: 14 },
  },
  {
    id: 'pib-valor-fred',
    blockId: 'E5',
    color: '#22d3ee',
    shortTitle: '3 Sectores, Pan/Café y Cociente Exacto',
    sourceTag: 'E5 · Tarea 7 Probs. 1–2 · Autoevaluación 19 · Apuntes pág. 5',
    headline: 'Agricultura ($500 ventas, $200 insumos), Manufactura ($800, $450) y Servicios ($300, $50) suman $1,600 brutos; y en Pan/Café el PIB nominal sube +7.81% mientras el Deflactor sube +15.86%',
    context:
      'Un estudiante resta tasas (7.81% − 15.86% = −8.05%) para hallar el crecimiento real, olvidando el error frecuente de restar cuando hay que dividir.',
    visual: {
      image: './assets/fig-exam-pib.jpg',
      photoBadge: 'Tarea 7 · Autoeval. 19',
      photoTitle: 'Dividir por cociente y evitar doble conteo',
      photoCaption: 'La resta aproximada de tasas falla cuando la inflación y el cambio nominal son amplios.',
      chart: 'pib-nominal-vs-real',
    },
    steps: [
      {
        short: 'Valor añadido y doble conteo',
        prompt: 'Paso 1: En los tres sectores de Tarea 7 Prob. 1 (ventas brutas = $1,600), ¿cuánto vale el PIB por valor añadido y cuánto es el doble conteo?',
        options: [
          'PIB = $1,600 y doble conteo = $0.',
          'PIB = $900 ($300 + $350 + $250), exactamente igual a C+I+G+X−M (600+180+150+260−290 = 900); el doble conteo de las ventas brutas fue de $700 (suma de insumos intermedios).',
          'PIB = $700 y doble conteo = $900.',
        ],
        answer: 1,
        explanation:
          'Los tres enfoques dan $900 porque los $700 de insumos ya están dentro del producto final de la etapa siguiente.',
      },
      {
        short: 'Cociente vs. Resta (Tarea 7 Prob. 2e)',
        prompt: 'Paso 2: En Pan y Café (PIB real año 1 = 2,880; PIB real año 2 = 2,680; nominal +7.81% y deflactor +15.86%), ¿cuál es el crecimiento real verdadero y por qué falla la resta?',
        options: [
          'Es −8.05% porque la resta siempre es exacta.',
          'Es −6.94% (= 2680/2880 − 1 = 1.0781/1.1586 − 1). La resta falla cuando las tasas son grandes porque omite el producto cruzado (g_real · π) de la identidad multiplicativa.',
          'Es +7.81% porque los precios no se descuentan.',
        ],
        answer: 1,
        explanation:
          'Regla de oro de la Autoevaluación 19 y Tarea 7: para hallar PIB real y crecimiento real desde valores nominales, divide entre el deflactor (×100).',
      },
    ],
    empiricalData:
      'Tarea 7 Bloque G (Sesión 19), Autoevaluación Sesión 19 (Pregunta 2) y St. Louis Fed / FRED (Ejercicio 3.4 CORE).',
    counterArgument:
      'Pregunta de ensayo (Tarea 7 Prob. 5): el PIB per cápita real se correlaciona con salud e ingresos, pero no debe ser la única meta porque oculta desigualdad (Gini), carencias sociales, trabajo de cuidados no pagado y degradación ecológica.',
    simPreset: { simId: 'pib-deflactor', pm: 3.3, qm: 110, pl: 5.5, ql: 40 },
  },
  {
    id: 'inpc-stantcheva-fisher',
    blockId: 'E6',
    color: '#fbbf24',
    shortTitle: 'Ponderadores INPC, Compuesta y Fisher',
    sourceTag: 'E6 · Tarea 7 Probs. 3–4 · INEGI Boletín 619/26 · Stantcheva Vídeo U4',
    headline: 'En sep 2026 INEGI reporta INPC = 146.075 (mensual +0.42%, anual +3.45%); mientras en una canasta sube más la gasolina (+12.5%) pero pesan más tortillas (39.3%) y transporte (33.7%)',
    context:
      'Quien mira la variación mensual de 0.42% suele multiplicarla por 12 (5.04%) en lugar de componer factores, o asume que el bien que más subió fue el que más infló la canasta.',
    visual: {
      image: './assets/fig-exam-comercio.jpg',
      photoBadge: 'INEGI 619/26 · Banxico Educa',
      photoTitle: 'Ponderadores del gasto e inflación compuesta',
      photoCaption: 'La inflación total es la suma ponderada de cada bien, y en el tiempo los precios se capitalizan multiplicativamente.',
      chart: 'fisher-salario-real',
    },
    steps: [
      {
        short: 'Ponderadores (Tarea 7 Prob. 3c)',
        prompt: 'Paso 1: En la canasta Tortillas (25kg×$21→$23, +9.52%, peso 39.3%), Gasolina (15L×$24→$27, +12.5%, peso 27.0%) y Transporte (50×$9→$10, +11.11%, peso 33.7%), ¿cuál bien sube más y cuáles aportan más a la inflación total de 10.86%?',
        options: [
          'La gasolina sube más (+12.5%), pero tortillas (+3.75 pp) y transporte (+3.75 pp) aportan cada uno más a la inflación total que la gasolina (+3.37 pp) porque pesan más en el gasto base.',
          'La gasolina aporta más simplemente por tener el porcentaje más alto.',
          'Todos aportan exactamente un tercio.',
        ],
        answer: 0,
        explanation:
          'Contribución en puntos porcentuales = ponderador base (w₀) × variación del bien: Tortillas ($50/$1335 = 3.75%), Transporte ($50/$1335 = 3.75%), Gasolina ($45/$1335 = 3.37%).',
      },
      {
        short: 'Inflación compuesta y Fisher',
        prompt: 'Paso 2: Si la inflación mensual es 0.42% durante 12 meses seguidos, ¿la inflación anual es 5.04% o un poco mayor? Y si \\(i = 10\\%\\) con esa inflación, ¿cuál es la tasa real exacta?',
        options: [
          'Es exactamente 5.04% por suma lineal.',
          'Es un poco mayor: \\((1.0042)^{12} - 1 = 5.16\\%\\) porque cada mes compone sobre el nivel ya elevado del mes anterior. Y con \\(i = 10\\%\\), \\(r = 1.10/1.0516 - 1 = 4.60\\%\\).',
          'Es menor que 5.04% porque los porcentajes se dividen.',
        ],
        answer: 1,
        explanation:
          'Confirmación directa de Tarea 7 Prob. 4(a) y (d): multiplicar factores \\(\\prod(1+m_k)-1\\) supera la suma simple cuando las variaciones mensuales son positivas.',
      },
    ],
    empiricalData:
      'INEGI Boletín 619/26 (sep 2026: INPC 146.075, mensual 0.42%, anual 3.45%), Banxico Educa (2024b) y S. Stantcheva (Vídeo U4 CORE).',
    counterArgument:
      'Nota periodística realista (Tarea 7 Prob. 4e): una inflación anual de 3.45% significa que la canasta cuesta 3.45% más que hace un año; NO significa que los precios hayan bajado (solo suben más lento si baja desde 4.5%) ni garantiza que todos los hogares vivan igual la misma tasa.',
    simPreset: { simId: 'inpc-fisher', dImp: 12, dCap: 4, wNom: 10800, iRate: 10, piRate: 5.2 },
  },
];
