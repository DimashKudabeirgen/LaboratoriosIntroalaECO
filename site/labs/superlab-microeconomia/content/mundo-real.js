/**
 * superlab-microeconomia/content/mundo-real.js
 * Entrenador "Mundo Real -> Modelo" (5 casos reales de tus fuentes: Harford + Tareas CIDE 2, 4, 5 y Bloque E).
 */

export const CASOS_MUNDO_REAL = [
  {
    id: 'huevo-influenza',
    blockId: 'B',
    color: '#34d399',
    shortTitle: 'Huevo e Influenza Aviar',
    sourceTag: 'Bloque B · Tarea 2 P3 · México',
    headline: 'Brote de influenza aviar reduce la parvada nacional de gallinas mientras sube el precio del pollo',
    context:
      'En el mercado del huevo (\\(Q_d = 480 - 8P\\), \\(Q_s = 120 + 4P\\)), un brote sanitario sacrifica gallinas ponedoras al mismo tiempo que el pollo (proteína sustituta) se encarece.',
    visual: { chart: 'inegi-huevo-inpc' },
    steps: [
      {
        short: 'Modelo correcto',
        prompt: 'Paso 1: ¿Qué herramienta analítica captura mejor este fenómeno simultáneo?',
        options: [
          'Estática comparativa de oferta y demanda con doble desplazamiento simultáneo.',
          'Frontera de posibilidades de producción con ventaja absoluta.',
          'Teorema de Coase para externalidades bilaterales.',
        ],
        answer: 0,
        explanation:
          'Hay dos choques exógenos sobre un mercado competitivo de bienes relacionados: caída en capacidad productiva (oferta) y subida de precio de un sustituto (demanda).',
      },
      {
        short: 'Curvas y dirección',
        prompt: 'Paso 2: ¿Qué le ocurre a las curvas en el mercado del HUEVO?',
        options: [
          'Movimiento a lo largo de la oferta hacia abajo y desplazamiento de demanda a la izquierda.',
          'La oferta se desplaza a la izquierda (menos gallinas) y la demanda se desplaza a la derecha (pollo más caro).',
          'Solo se desplaza la oferta a la derecha porque los productores suben el precio.',
        ],
        answer: 1,
        explanation:
          'Menor parvada reduce la cantidad ofrecida a cada precio (\\(O\\) ← izquierda). Como el pollo es sustituto, su mayor precio hace que las familias busquen más huevo a cualquier precio (\\(D\\) → derecha).',
      },
      {
        short: 'Efecto en equilibrio',
        prompt: 'Paso 3: Sin hacer todavía cuentas, ¿qué predice la teoría pura sobre \\(P^*\\) y \\(Q^*\\)?',
        options: [
          'Sube \\(Q^*\\) con seguridad y \\(P^*\\) queda ambiguo.',
          'Sube \\(P^*\\) con seguridad y el efecto sobre \\(Q^*\\) es ambiguo (depende de qué choque sea mayor).',
          'Tanto \\(P^*\\) como \\(Q^*\\) caen con seguridad.',
        ],
        answer: 1,
        explanation:
          'Ambos desplazamientos empujan \\(P^*\\) hacia arriba, pero \\(O\\) ← reduce \\(Q^*\\) mientras \\(D\\) → eleva \\(Q^*\\). En la Tarea 2 P3 los dos choques eran iguales en magnitud (\\(-60\\) y \\(+60\\)), así que \\(Q^*\\) regresa a 240 mientras \\(P^*\\) salta de $30 a $40.',
      },
    ],
    empiricalData:
      'INEGI (INPC — genérico "huevo" y "pollo") + reportes sanitarios del SENASICA (SADER) permiten verificar precios mensuales y volumen sacrificado.',
    counterArgument:
      'Explicación alternativa: si el alza del huevo ocurriera sin caída en inventarios de gallinas, podría deberse a aumento en costos de alimento balanceado (maíz/soya importados) o concentración en distribuidores mayoristas. El dato decisivo son los inventarios avícolas y el precio internacional del maíz.',
    simPreset: { simId: 'market', dShift: 15, sShift: 15, t: 0 },
  },
  {
    id: 'aranceles-2026',
    blockId: 'C',
    color: '#fbbf24',
    shortTitle: 'Aranceles DOF 2026 (Autos)',
    sourceTag: 'Bloque C · Tarea 4 P5 · México 2026',
    headline: 'México impone aranceles de hasta 50% a países sin tratado; importaciones de autos chinos caen 31.1%',
    context:
      'El decreto del 29 de diciembre de 2025 gravó 1,463 fracciones arancelarias (autos terminados al 50% y ~60% del valor gravado corresponde a insumos intermedios).',
    visual: {
      image: './assets/fig-micro-comercio.jpg',
      photoBadge: 'DOF 2026 — Aduanas México',
      photoTitle: 'Impacto de aranceles en autos e insumos',
      photoCaption: 'Gravar insumos intermedios traslada costos hacia la manufactura exportadora mexicana.',
    },
    steps: [
      {
        short: 'Modelo correcto',
        prompt: 'Paso 1: ¿Cuál es el punto de partida estándar para analizar esta medida en un país pequeño?',
        options: [
          'Comercio internacional con precio mundial \\(P_w < P_{\\text{aut}}\\) y arancel específico/ad valorem \\(\\tau\\).',
          'Modelo de bien público no rival y no excluible.',
          'Curva de Lorenz de distribución del ingreso.',
        ],
        answer: 0,
        explanation:
          'México importa autos y componentes a precio internacional \\(P_w\\); el arancel eleva el precio interno por encima de \\(P_w\\) y contrae importaciones.',
      },
      {
        short: 'Ganadores y perdedores',
        prompt: 'Paso 2: ¿Quiénes ganan y quiénes pierden de forma concreta en el mercado de autos?',
        options: [
          'Ganan todos los mexicanos porque queda más dinero en el país.',
          'Ganan armadoras instaladas en México (sin arancel) y el fisco; pierden hogares compradores de autos accesibles y exportadores que usan insumos gravados.',
          'Solo pierden las empresas chinas; los consumidores mexicanos no pagan nada.',
        ],
        answer: 1,
        explanation:
          'El arancel eleva el precio interno: aumenta \\(\\EP\\) doméstico y \\(\\Rec\\), pero \\(\\Delta \\EC\\) cae más de lo que suman esas ganancias (dos triángulos de \\(\\PIE\\)), y gravar insumos sube costos de exportadores mexicanos.',
      },
      {
        short: 'Dos fuentes de PIE',
        prompt: 'Paso 3: ¿Qué miden los dos triángulos de pérdida irrecuperable del arancel?',
        options: [
          'El primero mide sobreproducción interna a mayor costo que \\(P_w\\); el segundo mide consumo valioso que se deja de realizar.',
          'Uno mide la recaudación del gobierno y el otro las utilidades de los exportadores.',
          'Ambos miden únicamente la caída en salarios.',
        ],
        answer: 0,
        explanation:
          'Exacto: triángulo izquierdo = recursos desviados a producir localmente unidades que costaban menos importar; triángulo derecho = consumidores con \\(\\text{DAP} > P_w\\) expulsados del mercado.',
      },
    ],
    empiricalData:
      'Secretaría de Economía / INEGI (Registro Administrativo de la Industria Automotriz de Vehículos Ligeros — RAIAVL) y Balanza Comercial de Mercancías (Banxico/INEGI).',
    counterArgument:
      'Mejor argumento a favor (steelman): evitar triangulación que ponga en riesgo las reglas de origen del T-MEC o mitigar subsidios industriales extranjeros. Evidencia decisiva: seguimiento de precios finales de autos de entrada, empleo neto en plantas mexicanas y costos de exportación de manufacturas que importan esos insumos.',
    simPreset: { simId: 'trade', tau: 6, pw: 40 },
  },
  {
    id: 'ieps-edulcorantes',
    blockId: 'D',
    color: '#fb7185',
    shortTitle: 'IEPS Edulcorantes 2026',
    sourceTag: 'Bloque D · Tarea 5 P6 · Salud Pública',
    headline: 'Desde enero de 2026, el IEPS grava con $1.50/L las bebidas con edulcorantes añadidos',
    context:
      'La autoridad argumenta que se trata de un impuesto pigouviano justificado para proteger la salud pública. ¿Realmente cumple las condiciones de Pigou?',
    visual: {
      image: './assets/fig-micro-pigou.jpg',
      photoBadge: 'SHCP — IEPS 2026',
      photoTitle: 'Externalidad real vs. internalidad fiscal',
      photoCaption: 'Antes de llamar "pigouviano" a un impuesto, separa el daño a terceros del costo propio del consumidor.',
    },
    steps: [
      {
        short: 'Distinción conceptual',
        prompt: 'Paso 1: ¿Cuál es la distinción conceptual fina clave que exige el estándar CIDE en este caso?',
        options: [
          'Separar ventaja absoluta de ventaja comparativa.',
          'Distinguir entre externalidad (daño a terceros), externalidad fiscal (gasto en IMSS/ISSSTE) e internalidad (daño futuro que el propio consumidor subestima).',
          'Separar PIB nominal de PIB real.',
        ],
        answer: 1,
        explanation:
          'Beber refresco no contamina a terceros como el humo de ladrilleras; la justificación pigouviana requiere demostrar una externalidad fiscal real en salud pública o una internalidad por sesgo de información/autocontrol.',
      },
      {
        short: 'Efecto en sustitución',
        prompt: 'Paso 2: Si antes las bebidas con edulcorantes eran el sustituto libre de impuesto del refresco azucarado, ¿qué efecto colateral puede generar gravarlas igual?',
        options: [
          'Reduce el incentivo relativo a sustituir azúcar por versiones sin calorías, pudiendo elevar el consumo de azúcar si no hay agua potable accesible.',
          'Garantiza automáticamente una mejora de Pareto para todos los hogares.',
          'Hace que la demanda de bebidas se vuelva perfectamente elástica.',
        ],
        answer: 0,
        explanation:
          'Los precios relativos guían los incentivos (Principio 4): al encarecer el sustituto sin azúcar, disminuye la brecha de precio frente al refresco azucarado.',
      },
    ],
    empiricalData:
      'Colchero et al. (2017, Salud Pública de México) + ENSANUT (INSP) + ENIGH (INEGI) para medir elasticidades por decil y sustitución calórica neta.',
    counterArgument:
      'Argumento a favor: evidencia emergente de efectos metabólicos de ciertos edulcorantes y recaudación etiquetable a agua potable/salud. Dato decisivo: ensayo longitudinal o panel de compras (tipo Kantar/ENIGH) midiendo si el consumo total de azúcar añadida subió o bajó tras gravar edulcorantes.',
    simPreset: { simId: 'externality', ext: 10, tax: 10 },
  },
  {
    id: 'gas-lp-cofece',
    blockId: 'E',
    color: '#a78bfa',
    shortTitle: 'Cártel Gas LP vs. Techo',
    sourceTag: 'Bloque E · Tarea P8 · COFECE',
    headline: 'COFECE multó con $2,400 millones a un cártel de Gas LP; el gobierno también aplicó precios máximos semanales',
    context:
      'Ocho de cada diez hogares mexicanos cocinan con gas LP. Ante un mercado con historial de colusión, ¿conviene fijar precios máximos o sancionar y fomentar entrada?',
    visual: { chart: 'mankiw-cost-curves' },
    steps: [
      {
        short: 'Diagnóstico estructural',
        prompt: 'Paso 1: En un cártel que actúa como monopolio coordinado, ¿por qué el precio es alto?',
        options: [
          'Porque restringen la cantidad ofrecida para cobrar \\(P > CMg\\) (poder de mercado y colusión).',
          'Porque el gas LP es un bien público no excluible.',
          'Porque los costos marginales son siempre cero.',
        ],
        answer: 0,
        explanation:
          'Un cártel coludido imita el resultado del monopolio: reduce oferta, eleva precio sobre el costo marginal y genera \\(\\PIE\\) más transferencia de consumidores a distribuidores.',
      },
      {
        short: 'Techo vs. competencia',
        prompt: 'Paso 2: ¿Cuál es el riesgo principal en el largo plazo de mantener un precio máximo rígido por debajo de costos competitivos?',
        options: [
          'Desincentiva la entrada de nuevos competidores, reduce inversión en mantenimiento/seguridad y puede causar desabasto o mercados negros.',
          'Elimina por sí solo las barreras de entrada y vuelve el mercado competitivo.',
          'Aumenta el excedente del productor en el corto plazo.',
        ],
        answer: 0,
        explanation:
          'Aunque en el corto plazo un techo calibrado por encima de \\(CMg\\) puede quitar rentas monopólicas, si se fija muy bajo o persiste, frena la inversión y la entrada (Bloques B y E).',
      },
    ],
    empiricalData:
      'Expedientes públicos de COFECE (daño estimado: $13,392 millones, 2007–2019), precios semanales de la CRE/CNE y número de permisos activos de distribución.',
    counterArgument:
      'Mejor argumento a favor del techo temporal: la política de competencia tarda años en litigios y los hogares de menores ingresos tienen demanda muy inelástica al gas LP hoy. Evidencia decisiva: evolución de márgenes respecto al precio internacional Mont Belvieu, quejas por desabasto/cilindros incompletos y tasa de entrada de nuevos distribuidores.',
    simPreset: { simId: 'firm', mode: 'monopoly' },
  },
  {
    id: 'harford-cafe',
    blockId: 'E',
    color: '#38bdf8',
    shortTitle: '¿Por qué es caro el café? (Harford)',
    sourceTag: 'Bloque A/E · Tim Harford Cap. 1–2',
    headline: '¿Por qué pagas el triple por un capuchino junto a la estación de metro que dos cuadras más lejos?',
    context:
      'Tim Harford (<em>El economista camuflado</em>) analiza cómo la escasez de ubicaciones privilegiadas y la discriminación de precios explican el precio de tu café diario.',
    visual: {
      image: './assets/fig-micro-mercado.jpg',
      photoBadge: 'Tim Harford — Cap. 1–2',
      photoTitle: 'El café junto a la estación: renta de escasez',
      photoCaption: 'No es caro por la renta; la renta es cara porque miles de viajeros dispuestos a pagar pasan por esa puerta.',
    },
    steps: [
      {
        short: 'Causa vs. efecto',
        prompt: 'Paso 1: Según el sentido común, "el café es caro porque la renta del local es cara". ¿Qué dice el modelo económico de escasez (David Ricardo / Harford)?',
        options: [
          'Es exactamente al revés: la renta del local es cara PORQUE la ubicación escasa permite cobrar caro y atraer mucho flujo de clientes.',
          'El precio del café depende únicamente del salario del barista.',
          'Las cafeterías fijan precios aleatorios sin mirar elasticidades.',
        ],
        answer: 0,
        explanation:
          'El poder de escasez de la tierra/ubicación (renta ricardiana) es capturado por el propietario del local: los altos precios y ventas en la salida del metro determinan cuánto están dispuestas a pujar las cafeterías por esa renta.',
      },
      {
        short: 'Discriminación de precios',
        prompt: 'Paso 2: ¿Por qué las cafeterías ofrecen café americano sencillo barato pero cobran un sobreprecio gigante por añadir jarabe o leche especial?',
        options: [
          'Porque el jarabe cuesta 10 veces más que el grano de café.',
          'Autoselección (discriminación de precios de segundo grado): separa a clientes sensibles al precio de clientes dispuestos a pagar más.',
          'Por regulación gubernamental de precios máximos.',
        ],
        answer: 1,
        explanation:
          'El costo marginal de un toque de saborizante es mínimo; sirve como señal para identificar a consumidores con demanda más inelástica y extraer mayor excedente sin perder a los compradores sensibles al precio.',
      },
    ],
    empiricalData:
      'Observación directa de precios de renta comercial por m² en corredores de alta afluencia vs. calles secundarias y menús diferenciados.',
    counterArgument:
      'Matiz de costos reales: parte de la diferencia también refleja marca, ambiente (wifi, espacio de trabajo) y consistencia sanitaria. Dato decisivo: comparar precios del mismo café para llevar (sin uso de mesa) en dos ubicaciones con rentas distintas.',
    simPreset: { simId: 'firm', mode: 'monopoly' },
  },
];
