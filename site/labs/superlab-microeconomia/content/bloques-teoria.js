/**
 * superlab-microeconomia/content/bloques-teoria.js
 * Capa de contenido puro (100% alineado a Syllabus_Otono_2026, Mankiw, CORE 2.0 Micro y Chang).
 */

export const MICRO_BLOCKS = [
  { id: 'A', short: 'Bloque A · Herramientas', label: 'Bloque A · Palo de Hockey, FPP y Ventaja Comparativa', color: '#38bdf8' },
  { id: 'B', short: 'Bloque B · Mercados', label: 'Bloque B · Oferta, Demanda, Elasticidad y Controles', color: '#34d399' },
  { id: 'C', short: 'Bloque C · Bienestar', label: 'Bloque C · Excedentes, Impuestos y Comercio', color: '#fbbf24' },
  { id: 'D', short: 'Bloque D · Sector Público', label: 'Bloque D · Externalidades, Bienes Públicos y Ostrom', color: '#fb7185' },
  { id: 'E', short: 'Bloque E · Empresa', label: 'Bloque E · Costos, Competencia, Monopolio y Monopsonio', color: '#a78bfa' },
  { id: 'F', short: 'Bloque F · Distribución', label: 'Bloque F · Desigualdad, Pobreza y Movilidad en México', color: '#f472b6' },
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
    points: [
      '<strong>Palo de hockey y escala logarítmica:</strong> en escala lineal el crecimiento reciente parece explosivo; en <em>escala logarítmica</em>, una tasa de crecimiento constante es una recta y la pendiente refleja la tasa de crecimiento. Regla del 70: años para duplicar \\(\\approx 70 / g\\).',
      '<strong>FPP recta vs. cóncava:</strong> una FPP lineal supone costo de oportunidad constante; una FPP cóncava hacia el origen refleja <em>costo de oportunidad creciente</em> porque los recursos son especializados.',
      '<strong>Positivo vs. normativo:</strong> un enunciado positivo describe hechos contrastables con datos; uno normativo involucra juicios de valor ("debería").',
    ],
    formulaRole: 'Costo de oportunidad, términos de intercambio y crecimiento compuesto',
    formulaTex: '$$\\mathrm{CO}_A(X) = \\frac{Y_{\\max, A}}{X_{\\max, A}} \\qquad \\mathrm{CO}_A(X) < P_X < \\mathrm{CO}_B(X)$$',
    formulas: [
      {
        name: 'Costo de oportunidad en FPP lineal',
        when: 'Para identificar quién tiene ventaja comparativa en el bien X',
        tex: '$$\\mathrm{CO}_A(X) = \\left|\\frac{\\Delta Y}{\\Delta X}\\right| = \\frac{Y_{\\max, A}}{X_{\\max, A}}$$',
        mathLang:
          'Es el valor absoluto de la pendiente de la FPP: cuántas unidades del bien \\(Y\\) sacrifica el agente \\(A\\) para liberar recursos y producir 1 unidad adicional del bien \\(X\\).',
        example:
          'Si Norte produce máximo 300 t de maíz o 60 t de café, su costo de oportunidad de 1 t de café es \\(300 / 60 = 5\\) t de maíz. Si Sur produce 200 t de maíz o 100 t de café, su costo es \\(200 / 100 = 2\\) t de maíz: Sur tiene ventaja comparativa en café.',
      },
      {
        name: 'Rango de precios mutuamente beneficiosos',
        when: 'Para demostrar que el comercio permite consumir fuera de la FPP',
        tex: '$$\\mathrm{CO}_{\\text{vendedor}}(X) < P_X < \\mathrm{CO}_{\\text{comprador}}(X)$$',
        mathLang:
          'El precio relativo de intercambio \\(P_X\\) (en unidades de \\(Y\\) por cada unidad de \\(X\\)) debe ubicarse estrictamente entre los costos de oportunidad de ambos socios comerciales.',
        example:
          'Con \\(\\mathrm{CO}_{\\text{Sur}} = 2\\) y \\(\\mathrm{CO}_{\\text{Norte}} = 5\\), cualquier precio \\(P_{\\text{café}} \\in (2, 5)\\) —por ejemplo \\(3.5\\) t de maíz por 1 t de café— hace ganar a Sur (cobra 3.5 > 2) y a Norte (paga 3.5 < 5).',
      },
      {
        name: 'Regla del 70 (crecimiento compuesto)',
        when: 'Para estimar en cuántos años se duplica el PIB per cápita',
        tex: '$$t_{\\text{duplicación}} \\approx \\frac{70}{g\\%}$$',
        mathLang:
          'Aproximación logarítmica de \\((1+g)^t = 2\\) usando \\(\\ln(2) \\approx 0.693\\): divide 70 entre la tasa anual porcentual \\(g\\).',
        example:
          'Si una economía crece al \\(2\\%\\) anual duplica su ingreso en \\(70/2 = 35\\) años; si crece al \\(7\\%\\) anual, lo duplica en apenas \\(10\\) años.',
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
    tags: ['Sesiones 5–9', 'Mankiw Caps. 4–6', 'CORE Micro §7.5 y §8'],
    title: 'Oferta, demanda, elasticidad, controles e incidencia',
    coreIdea:
      '<strong>Error #1 del curso:</strong> un cambio en el precio del propio bien produce un <em>movimiento a lo largo</em> de la curva; cualquier otro determinante provoca un <em>desplazamiento</em> de toda la curva.',
    points: [
      '<strong>Estática comparativa en 3 pasos:</strong> (1) ¿oferta, demanda o ambas?, (2) ¿hacia qué dirección?, (3) nuevo \\((Q^*, P^*)\\). Con choques simultáneos, una variable tiene dirección segura y la otra queda ambigua.',
      '<strong>Elasticidad precio e ingreso total:</strong> \\(IT = P \\cdot Q\\). Si la demanda es <em>inelástica</em> (\\(|\\varepsilon_d| < 1\\)), subir \\(P\\) eleva \\(IT\\) (y una buena cosecha puede reducir el ingreso agrícola); si es <em>elástica</em> (\\(|\\varepsilon_d| > 1\\)), subir \\(P\\) reduce \\(IT\\).',
      '<strong>Controles de precios e incidencia:</strong> un techo de precio solo es restrictivo por debajo de \\(P^*\\) (genera escasez y racionamiento no monetario). En impuestos, paga más el lado más inelástico sin importar a quién cobre la ley.',
    ],
    formulaRole: 'Elasticidad puntual, método del punto medio, ingreso total e incidencia fiscal',
    formulaTex: '$$|\\varepsilon_d| = \\left|\\frac{dQ_d}{dP}\\right|\\frac{P}{Q} \\qquad \\frac{\\Delta P_c}{t} = \\frac{\\varepsilon_s}{\\varepsilon_s + |\\varepsilon_d|}$$',
    formulas: [
      {
        name: 'Elasticidad precio puntual (con derivada)',
        when: 'Cuando tienes la ecuación explícita de la demanda Q(P)',
        tex: '$$|\\varepsilon_d| = \\left|\\frac{dQ_d}{dP}\\right| \\cdot \\frac{P}{Q}$$',
        mathLang:
          'Multiplica la sensibilidad absoluta \\(|dQ_d/dP|\\) por la razón \\(P/Q\\). Aunque la recta tenga pendiente constante, la elasticidad cambia en cada punto: es mayor en precios altos y menor cerca del eje horizontal.',
        example:
          'Si \\(Q_d = 100 - 2P\\) y evaluamos en \\(P = 20\\), entonces \\(Q = 60\\) y \\(|dQ_d/dP| = 2\\). Por tanto \\(|\\varepsilon_d| = 2 \\cdot (20/60) = 0.67 < 1\\) (tramo inelástico).',
      },
      {
        name: 'Elasticidad por método del punto medio (arco)',
        when: 'Cuando solo te dan dos observaciones (P₁, Q₁) y (P₂, Q₂)',
        tex: '$$\\varepsilon_{\\text{arco}} = \\frac{(Q_2 - Q_1) / \\bar{Q}}{(P_2 - P_1) / \\bar{P}} = \\frac{\\Delta Q / \\frac{Q_1 + Q_2}{2}}{\\Delta P / \\frac{P_1 + P_2}{2}}$$',
        mathLang:
          'Divide el cambio porcentual de la cantidad entre el cambio porcentual del precio usando el promedio como base, garantizando el mismo resultado ya sea al subir o al bajar el precio.',
        example:
          'Si el precio sube de $10 a $12 (\\(\\bar{P}=11\\)) y la cantidad baja de 100 a 90 (\\(\\bar{Q}=95\\)), entonces \\(\\varepsilon = (-10/95)/(2/11) \\approx -0.58\\): demanda inelástica.',
      },
      {
        name: 'Fracción del impuesto que pagan los compradores',
        when: 'Para predecir quién absorbe la carga económica de un impuesto unitario t',
        tex: '$$\\begin{gathered} \\frac{\\Delta P_c}{t} = \\frac{\\varepsilon_s}{\\varepsilon_s + |\\varepsilon_d|} \\\\[6pt] P_c - P_v = t \\end{gathered}$$',
        mathLang:
          'La proporción de la cuña fiscal \\(t\\) que recae sobre el consumidor aumenta cuanto más elástica es la oferta (\\(\\varepsilon_s\\)) y cuanto más inelástica es la demanda (menor \\(|\\varepsilon_d|\\)).',
        example:
          'Con \\(|\\varepsilon_d| = 0.5\\) (gasolina inelástica) y \\(\\varepsilon_s = 1.5\\), los compradores pagan \\(1.5 / (1.5 + 0.5) = 75\\%\\) del impuesto; ante \\(t = \\$4\\), \\(P_c\\) sube \\(\\$3\\) y \\(P_v\\) baja \\(\\$1\\).',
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
    tags: ['Sesiones 10–12', 'Mankiw Caps. 7–9', 'CORE §8.5 y §8.12', 'Chang Cap. 12'],
    title: 'Excedentes, eficiencia vs. equidad, impuestos y aranceles',
    coreIdea:
      'El equilibrio competitivo maximiza el excedente total (\\(\\EC + \\EP\\)), pero <strong>eficiencia de Pareto no implica justicia</strong>. Tanto un impuesto distorsivo como un arancel destruyen intercambios mutuamente beneficiosos (\\(\\PIE\\)).',
    points: [
      '<strong>Cuadre de bienestar fiscal:</strong> \\(\\Delta \\EC + \\Delta \\EP + \\Delta \\Rec = -\\PIE\\), donde \\(\\PIE = \\frac{1}{2} t (Q^* - Q_t) \\propto t^2\\) (duplicar el impuesto cuadruplica la pérdida de eficiencia).',
      '<strong>Apertura comercial (país pequeño):</strong> si \\(P_w < P_{\\text{aut}}\\), el país importa (ganan consumidores, pierden productores, sube \\(\\ET\\)). Si \\(P_w > P_{\\text{aut}}\\), exporta (ganan productores, pierden consumidores, sube \\(\\ET\\)).',
      '<strong>Arancel \\(\\tau\\):</strong> eleva el precio interno a \\(P_w + \\tau\\) y crea <strong>dos triángulos de pérdida</strong>: sobreproducción interna ineficiente y subconsumo.',
    ],
    formulaRole: 'Excedentes, cuadre contable fiscal y pérdida irrecuperable por arancel',
    formulaTex: '$$\\Delta \\EC + \\Delta \\EP + \\Rec = -\\PIE \\qquad \\PIE_{\\text{arancel}} = \\frac{1}{2}\\tau(Q_{s,1} - Q_{s,0}) + \\frac{1}{2}\\tau(Q_{d,0} - Q_{d,1})$$',
    formulas: [
      {
        name: 'Excedentes del consumidor y del productor (curvas lineales)',
        when: 'Para medir bienestar monetario en equilibrio libre o con impuesto',
        tex: '$$\\begin{gathered} \\EC = \\tfrac{1}{2}(P_{\\max} - P_c) Q \\\\[6pt] \\EP = \\tfrac{1}{2}(P_v - P_{\\min}) Q \\end{gathered}$$',
        mathLang:
          'Áreas de triángulos entre la curva de demanda y el precio pagado (\\(\\EC\\)), y entre el precio recibido y la curva de oferta (\\(\\EP\\)), integradas de \\(0\\) hasta la cantidad transada \\(Q\\).',
        example:
          'Si \\(P_{\\max}=100\\), \\(P_{\\min}=10\\), \\(P^*=55\\) y \\(Q^*=45\\), entonces \\(\\EC = \\frac{1}{2}(45)(45) = \\$1,012.5\\) y \\(\\EP = \\$1,012.5\\) (\\(\\ET = \\$2,025\\)).',
      },
      {
        name: 'Pérdida irrecuperable (PIE) y cuadre fiscal exacto',
        when: 'Para comprobar que tus cálculos de bienestar no tienen errores aritméticos',
        tex: '$$\\begin{gathered} \\PIE = \\tfrac{1}{2} t (Q^* - Q_t) \\\\[6pt] \\Delta \\EC + \\Delta \\EP + \\Rec = -\\PIE \\end{gathered}$$',
        mathLang:
          'La \\(\\PIE\\) es el área del triángulo perdido por las \\(Q^* - Q_t\\) unidades que ya no se comercian. La suma algebraica de cambios en \\(\\EC\\), \\(\\EP\\) y recaudación siempre debe cuadrar exactamente con \\(-\\PIE\\).',
        example:
          'Con \\(t = \\$10\\) la cantidad cae de 45 a 40: \\(\\Rec = 10 \\times 40 = \\$400\\) y \\(\\PIE = \\frac{1}{2}(10)(5) = \\$25\\). Si \\(\\Delta\\EC = -212.5\\) y \\(\\Delta\\EP = -212.5\\), verifica: \\(-212.5 - 212.5 + 400 = -25\\) ✓.',
      },
      {
        name: 'Pérdida de bienestar de un arancel (dos triángulos)',
        when: 'En país pequeño importador con precio mundial Pw y arancel τ',
        tex: '$$\\PIE_{\\text{arancel}} = \\underbrace{\\frac{1}{2}\\tau(Q_{s,1} - Q_{s,0})}_{\\text{sobreproducción}} + \\underbrace{\\frac{1}{2}\\tau(Q_{d,0} - Q_{d,1})}_{\\text{subconsumo}}$$',
        mathLang:
          'Suma de dos ineficiencias: recursos gastados en producir internamente más caro que \\(P_w\\) (izquierda) más consumidores expulsados cuyo valor excedía \\(P_w\\) (derecha).',
        example:
          'En Tarea 4 P3 (Acero, \\(P_w=40\\), \\(\\tau=5\\)): \\(Q_s\\) sube de 70 a 85 (\\(+15\\)) y \\(Q_d\\) cae de 120 a 110 (\\(-10\\)). Así \\(\\PIE = \\frac{1}{2}(5)(15) + \\frac{1}{2}(5)(10) = 37.5 + 25 = \\$62.5\\).',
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
    tags: ['Sesiones 13–14', 'Mankiw Caps. 10–11', 'CORE §4.6 y §10'],
    title: 'Externalidades, Pigou, Coase, bienes públicos y Ostrom',
    coreIdea:
      'Cuando existen costos o beneficios sobre terceros no compensados, el mercado falla: sobreproduce externalidades negativas y subproduce positivas. Un <strong>impuesto pigouviano igual al daño marginal externo elimina la ineficiencia</strong>.',
    points: [
      '<strong>Óptimo social con externalidad negativa:</strong> \\(CMg_S = CMg_P + e\\). Fijar \\(t = e\\) lleva a \\(Q_{\\text{opt}}\\), pero sobre-gravar (ej. \\(t = 2e\\)) destruye tanto bienestar como no intervenir.',
      '<strong>Teorema de Coase:</strong> sin costos de transacción, la negociación privada alcanza eficiencia sin importar quién tenga el derecho de propiedad (aunque sí cambia la distribución). Con muchos afectados (ej. 40 familias), los costos de transacción hacen fallar a Coase.',
      '<strong>Matriz exclusión × rivalidad y Elinor Ostrom:</strong> no confundas "operado por el gobierno" con "bien público" (no excluible y no rival). Los recursos comunes (rivales, no excluibles) sufren sobreuso, pero Ostrom demostró que comunidades con reglas claras, monitoreo y sanciones graduadas pueden gestionarlos.',
    ],
    formulaRole: 'Costo marginal social, impuesto pigouviano óptimo y bienestar neto',
    formulaTex: '$$CMg_S(Q) = CMg_P(Q) + e \\qquad t^* = e \\text{ en } Q_{\\text{opt}}$$',
    formulas: [
      {
        name: 'Costo marginal social e impuesto pigouviano óptimo',
        when: 'Cuando la producción genera un daño externo e por unidad a terceros',
        tex: '$$\\begin{gathered} \\mathrm{CMg}_S(Q) = \\mathrm{CMg}_P(Q) + e \\\\[6pt] P_d(Q_{\\text{opt}}) = \\mathrm{CMg}_S(Q_{\\text{opt}}) \\end{gathered}$$',
        mathLang:
          'Al sumar el daño marginal externo \\(e\\) al costo privado \\(\\mathrm{CMg}_P\\), se obtiene el verdadero costo para la sociedad. Igualarlo con la demanda (beneficio marginal social) determina \\(Q_{\\text{opt}}\\).',
        example:
          'En Ladrilleras (Tarea 5 P1): \\(P_d = 100 - 0.5Q\\), \\(\\mathrm{CMg}_P = 20 + 0.5Q\\) y daño \\(e = \\$10\\). Sin impuesto \\(Q_m = 80\\); con \\(\\mathrm{CMg}_S = 30 + 0.5Q\\), el óptimo cae a \\(Q_{\\text{opt}} = 70\\) y el impuesto óptimo es \\(t^* = \\$10\\).',
      },
      {
        name: 'Bienestar social neto con externalidad',
        when: 'Para comparar libre mercado, impuesto óptimo t = e y sobre-impuesto t > e',
        tex: '$$W(Q_t) = \\EC + \\EP + \\Rec - e \\cdot Q_t$$',
        mathLang:
          'El bienestar social suma excedentes privados más recaudación fiscal y <strong>resta el daño total</strong> \\(e \\cdot Q_t\\) sufrido por los vecinos.',
        example:
          'En Ladrilleras: sin impuesto \\(W(80) = 1600 + 1600 + 0 - 800 = \\$2,400\\). Con \\(t = \\$10\\) (\\(Q=70\\)), \\(W(70) = 1225 + 1225 + 700 - 700 = \\$2,450\\) (ganancia neta de \\(+\\$50\\)).',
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
    tags: ['Sesiones 15–17', 'Mankiw Caps. 13–15', 'CORE §7.3–7.8', 'COFECE'],
    title: 'Costos, competencia perfecta, monopolio y monopsonio',
    coreIdea:
      'En competencia perfecta la firma toma el precio (\\(P = CMg\\)) y a largo plazo tiene beneficio económico cero. Con poder de mercado, el monopolista restringe cantidad donde \\(IMg = CMg < P\\) creando \\(\\PIE\\); el monopsonista contrata menos empleo y paga menor salario.',
    points: [
      '<strong>Geometría de costos:</strong> \\(CMg = \\Delta CT / \\Delta Q = w / PMg\\). El \\(CMg\\) siempre corta al \\(CVMe\\) y al \\(CMe\\) exactamente en sus mínimos (escala eficiente).',
      '<strong>Cierre CP vs. salida LP:</strong> en corto plazo el costo fijo es hundido; la firma sigue operando con pérdidas siempre que \\(P \\ge CVMe_{\\min}\\). En largo plazo sale si \\(P < CMe_{\\min}\\).',
      '<strong>Monopolio, Lerner, Monopsonio e IHH:</strong> con demanda lineal \\(P = a - bQ\\), \\(IMg = a - 2bQ\\). Margen de Lerner: \\((P - CMg)/P = 1/|\\varepsilon_d|\\). En monopsonio laboral (\\(CMg_L > w\\)), un salario mínimo moderado puede <em>aumentar</em> el empleo. Concentración: \\(\\text{IHH} = \\sum s_i^2\\).',
    ],
    formulaRole: 'Óptimo del monopolista, índice de Lerner, cierre de planta e IHH',
    formulaTex: '$$IMg(Q_m) = CMg(Q_m) \\qquad \\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|} \\qquad \\mathrm{IHH} = \\sum_{i=1}^n s_i^2$$',
    formulas: [
      {
        name: 'Regla de oro del monopolio (con demanda lineal)',
        when: 'Para encontrar cantidad óptima Qm y precio Pm de una firma con poder de mercado',
        tex: '$$\\begin{gathered} P(Q) = a - bQ \\\\[6pt] \\mathrm{IMg}(Q) = a - 2bQ = \\mathrm{CMg}(Q) \\end{gathered}$$',
        mathLang:
          'El ingreso marginal tiene el mismo intercepto \\(a\\) que la demanda inversa pero exactamente el <strong>doble de pendiente</strong> (\\(-2b\\)). Igualar \\(\\mathrm{IMg} = \\mathrm{CMg}\\) da \\(Q_m\\); luego sustituyes \\(Q_m\\) en la <em>demanda</em> para leer \\(P_m\\).',
        example:
          'En Bloque E P3 (Autobuses): \\(P = 90 - 2Q\\) y \\(\\mathrm{CMg} = 10\\). Entonces \\(\\mathrm{IMg} = 90 - 4Q = 10 \\Rightarrow Q_m = 20\\), y el precio en demanda es \\(P_m = 90 - 2(20) = \\$50\\) (vs. competencia \\(Q_c = 40, P_c = \\$10\\)).',
      },
      {
        name: 'Índice de Lerner (poder de mercado)',
        when: 'Para medir el margen porcentual sobre el costo marginal',
        tex: '$$L = \\frac{P_m - \\mathrm{CMg}}{P_m} = \\frac{1}{|\\varepsilon_d|}$$',
        mathLang:
          'Mide qué fracción del precio es margen puro sobre el costo marginal. Varía de \\(0\\) (competencia perfecta) hacia \\(1\\) y es inversamente proporcional a la elasticidad de demanda.',
        example:
          'En el ejemplo de autobuses (\\(P_m = 50, \\mathrm{CMg} = 10\\)): \\(L = (50 - 10)/50 = 0.80\\) (80% de margen), lo que implica que en ese punto \\(|\\varepsilon_d| = 1/0.8 = 1.25 > 1\\) (un monopolista nunca opera en tramo inelástico).',
      },
      {
        name: 'Índice Herfindahl-Hirschman (IHH)',
        when: 'Para evaluar concentración de mercado (estándar COFECE)',
        tex: '$$\\mathrm{IHH} = \\sum_{i=1}^n s_i^2 \\quad (s_i \\in [0, 100])$$',
        mathLang:
          'Suma de los cuadrados de las cuotas de mercado porcentuales \\(s_i\\) de todas las empresas. Va de cercano a 0 (atomizado) hasta 10,000 (monopolio puro).',
        example:
          'Si 3 empresas tienen cuotas de 50%, 30% y 20%: \\(\\mathrm{IHH} = 50^2 + 30^2 + 20^2 = 2500 + 900 + 400 = 3,800\\) (mercado altamente concentrado, por encima del umbral regulatorio de 2,500).',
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
    points: [
      '<strong>Curva de Lorenz, Gini y Factor CORE:</strong> \\(G_{\\text{Lorenz}} = \\frac{A}{A+B} = 2A\\), mientras \\(G_{\\text{CORE}} = G_{\\text{Lorenz}}\\cdot\\frac{n}{n-1}\\). En 2024 INEGI reporta <strong>0.391</strong> (hogares; vs. 0.450 contable sin transferencias) y Banco Mundial <strong>42.6</strong> (por persona). El Gini es invariante a escala (impuestos proporcionales no lo cambian) y calla sobre distancias absolutas (Lustig 2020).',
      '<strong>Pobreza INEGI 2024–2026:</strong> pobreza bajó de 36.3% a <strong>29.6%</strong> (extrema 5.3%), pero subió <em>vulnerables por carencias</em> a <strong>32.2%</strong> y 48.2% carece de seguridad social. Líneas urbanas sep 2026: LPI $4,951.66 y LPEI $2,590.61 (deben coexistir 3+ carencias para pobreza extrema).',
      '<strong>Movilidad, selección y 3 filosofías:</strong> corregir por selección positiva eleva la brecha salarial de género observada en México de 6.1% a <strong>26%</strong> (Arceo-Gómez &amp; Campos-Vázquez 2014). Para redistribuir contrasta <strong>Utilitarismo</strong> y <strong>Rawls maximin</strong> (sustantivos) frente al <strong>Libertarismo de Nozick</strong> (procedimental).',
    ],
    formulaRole: 'Coeficiente de Gini (Lorenz vs. CORE) e incidencia fiscal redistributiva',
    formulaTex: '$$G_{\\text{Lorenz}} = \\frac{A}{A + B} = 2A \\qquad G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}$$',
    formulas: [
      {
        name: 'Coeficiente de Gini por trapecios y corrección CORE',
        when: 'Para resumir la concentración del ingreso y evitar comparar fórmulas incompatibles',
        tex: '$$G_{\\text{Lorenz}} = \\frac{A}{A + B} = 2A, \\qquad G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}$$',
        mathLang:
          'Razón entre el área \\(A\\) (brecha entre la diagonal de 45° y la curva de Lorenz) y el triángulo inferior (0.5). Si comparas un estudio de \\(n=10\\) grupos hecho con CORE (0.43) con INEGI, ajusta \\(0.43 \\times 9/10 = 0.387\\).',
        example:
          'Con 5 hogares (2, 3, 5, 6, 24): \\(B = 0.265 \\Rightarrow A = 0.235 \\Rightarrow G = 0.47\\). En México ENIGH 2024, \\(G = 0.391\\) por hogares.',
      },
      {
        name: 'Efecto redistributivo y propiedades del Gini',
        when: 'Para evaluar si impuestos + transferencias reducen realmente la desigualdad',
        tex: '$$\\Delta G_{\\text{fiscal}} = G_{\\text{mercado}} - G_{\\text{disponible}}$$',
        mathLang:
          'Un impuesto proporcional no altera el Gini; los impuestos progresivos o transferencias focalizadas sí lo reducen (Lustig 2020), aunque contabilidad no equivale a causalidad conductual.',
        example:
          'En la OCDE promedio \\(G\\) baja de \\(0.47\\) a \\(0.31\\); en México ENIGH 2024 las transferencias mueven el cálculo contable de \\(0.450\\) a \\(0.391\\).',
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
