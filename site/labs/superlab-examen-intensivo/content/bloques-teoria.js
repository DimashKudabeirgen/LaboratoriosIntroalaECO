/**
 * superlab-examen-intensivo/content/bloques-teoria.js
 * Edicion Oficial CIDE v2 — 100% alineado a las 7 sesiones evaluadas + los 6 nuevos recursos:
 *   - Lectura_Desigualdad_y_Pobreza.pdf (INEGI 2025/2026, 2 Ginis, trapecios, seleccion positiva, 3 filosofias)
 *   - apuntes_eco.pdf (5 pags manuscritas: Mankiw vs CORE, IP vs IMg, Q=100 IMg=-92, monopsonio, UMA, Paasche vs Laspeyres)
 *   - BloqueG_autoevaluacion_sesion19.pdf & BloqueG_tarea_sesion19.pdf (cociente vs resta, ponderadores, inflacion compuesta)
 *   - Examen_Parcial2_VersionA/B_Soluciones.pdf (criterios indispensables de credito completo)
 */

export const EXAM_BLOCKS = [
  { id: 'E1', short: 'E1 · Públicos y Comunes', label: 'E1 · Bienes Públicos, Congestionables y Recursos Comunes (Ostrom)', color: '#34d399' },
  { id: 'E2', short: 'E2 · Costos y Competencia', label: 'E2 · Costos de Producción, Mankiw vs. CORE y Competencia Perfecta', color: '#38bdf8' },
  { id: 'E3', short: 'E3 · Monopolio y Monopsonio', label: 'E3 · Monopolio, Lerner, Monopsonio e IHH (COFECE)', color: '#a78bfa' },
  { id: 'E4', short: 'E4 · Desigualdad y Pobreza', label: 'E4 · Lorenz/Gini, Pobreza INEGI 2025–26, Movilidad y 3 Filosofías', color: '#f472b6' },
  { id: 'E5', short: 'E5 · Medición del PIB', label: 'E5 · 3 Enfoques del PIB, Nominal vs. Real, Deflactor (Paasche) y Cociente', color: '#22d3ee' },
  { id: 'E6', short: 'E6 · INPC y Fisher', label: 'E6 · Canasta INPC (Laspeyres), Ponderadores, Compuesta y Fisher', color: '#fbbf24' },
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
    points: [
      '<strong>Matriz CORE §10.7 (Solucionarios Parcial 2A/2B):</strong> el transporte público operado por el Estado es <em>excluible</em> (cobra pasaje) y <em>parcialmente rival</em> en hora pico → cae en <strong>bienes públicos congestionables</strong> (junto con parques, bibliotecas y autopistas de cuota), NO en bienes públicos puros. Al revés, saber que lavarse las manos evita infecciones es un bien público puro aunque no lo provea el Estado. Y una carretera sin casetas es bien público con poco tráfico (Periférico 11 a.m.) pero <em>recurso de acceso abierto</em> cuando se congestiona (8 a.m.).',
      '<strong>Provisión eficiente de bienes públicos (suma vertical):</strong> como el consumo no es rival, el beneficio marginal social es la <em>suma vertical</em> de disposiciones marginales a pagar: \\(\\sum_i \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg}\\). El mercado privado subprovee por el incentivo del <strong>polizón (free-rider)</strong>.',
      '<strong>Recursos comunes y Ostrom (§4.6):</strong> en una pesquería \\(F(n) = An - n^2\\), las lanchas entran mirando el ingreso <em>medio</em> (\\(\\mathrm{IMe} = c\\)) y no el <em>marginal social</em> (\\(\\mathrm{IMg} = c\\)). Elinor Ostrom demostró 8 principios de diseño para que comunidades autogobernadas eviten la tragedia sin privatizar ni estatizar.',
    ],
    formulaRole: 'Regla de Samuelson (suma vertical), acceso libre vs. óptimo común y licencia',
    formulaTex: '$$\\sum_{i=1}^{N} \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg} \\qquad \\mathrm{IMg}(n^*) = c \\qquad \\tau^* = \\mathrm{IMe}(n^*) - c$$',
    formulas: [
      {
        name: 'Condición de eficiencia para bienes públicos (Suma vertical)',
        when: 'Para hallar la cantidad óptima de cámaras, alumbrado o defensa',
        tex: '$$\\sum_{i=1}^{N} \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg}(Q^*)$$',
        mathLang:
          'Todos los ciudadanos disfrutan simultáneamente la misma cantidad \\(Q\\); por eso sumas verticalmente sus valoraciones marginales e igualas al costo marginal.',
        example:
          'Tarea 5 (3 vecinos con \\(\\mathrm{BMg} = 30-5n,\\; 25-5n,\\; 20-5n\\), cámara = $35): la 2.ª cámara aporta \\(20+15+10 = \\$45 > \\$35\\) y la 3.ª \\(15+10+5 = \\$30 < \\$35\\) → óptimo = 2 cámaras.',
      },
      {
        name: 'Acceso libre vs. Óptimo social en Recursos Comunes (Lago)',
        when: 'Para calcular sobreexplotación en acceso abierto y cantidad óptima',
        tex: '$$\\begin{gathered} \\text{Acceso libre: } \\mathrm{IMe}(n_{\\text{libre}}) = \\frac{F(n)}{n} = c \\\\[6pt] \\text{Óptimo social: } \\mathrm{IMg}(n^*) = F\'(n^*) = c \\end{gathered}$$',
        mathLang:
          'Con acceso abierto entran usuarios mientras la captura promedio cubra el costo privado \\(c\\); el óptimo detiene la entrada cuando la captura marginal iguala \\(c\\).',
        example:
          'Con \\(F(n) = 24n - n^2\\) y \\(c = 4\\): acceso libre \\(24 - n = 4 \\Rightarrow n = 20\\) (ganancia = 0); óptimo \\(24 - 2n = 4 \\Rightarrow n^* = 10\\) (ganancia = $100 mil).',
      },
      {
        name: 'Licencia o cuota pigouviana sobre el recurso común',
        when: 'Para hacer coincidir el equilibrio de acceso libre con el óptimo n*',
        tex: '$$\\tau^* = \\mathrm{IMe}(n^*) - c$$',
        mathLang:
          'Fija la licencia igual a la externalidad de congestión en el óptimo, elevando el costo privado a \\(c + \\tau^*\\).',
        example:
          'Con \\(n^* = 10\\), \\(\\mathrm{IMe}(10) = 14\\) → licencia óptima \\(\\tau^* = 14 - 4 = 10\\) mil por lancha (recauda $100 mil = ganancia social total).',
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
    tags: ['Jue 15 & Mar 20 oct', 'Mankiw Caps. 13–14', 'CORE Micro §7.3–7.4, §8.4', 'Apuntes pág. 1–2'],
    title: 'Costos de producción, Mankiw vs. CORE y mercados competitivos',
    coreIdea:
      'La función de producción de corto plazo \\(Q(L)\\) es cóncava (\\(PMg_L\\) decreciente con capital \\(K\\) fijo), lo que vuelve crecientes a los costos totales. La empresa maximiza donde el beneficio marginal es cero (\\(\\pi_{mg} = P - CMg = 0 \\implies P = CMg\\)) en el tramo creciente de \\(CMg\\).',
    points: [
      '<strong>Notación de pizarrón (Apuntes pág. 1):</strong> \\(CTP = CT/Q\\), \\(CVP = CV/Q\\), \\(CFP = CF/Q\\) (siempre decreciente) y \\(CMg = \\Delta CV / \\Delta Q = \\Delta CT / \\Delta Q\\) (porque \\(\\Delta CF = 0\\)). Que \\(CMg\\) esté subiendo <em>no</em> hace subir de inmediato a \\(CTP\\) mientras \\(CMg < CTP\\).',
      '<strong>Ingreso promedio vs. Ingreso marginal:</strong> \\(IP = \\frac{P\\cdot Q}{Q} = P\\) se cumple <em>siempre</em>, sea o no competitiva la firma. En cambio \\(IMg = \\frac{\\Delta IT}{\\Delta Q} = P\\) vale <em>solo</em> para empresas competitivas precio-aceptantes.',
      '<strong>Corto vs. Largo Plazo (Apuntes pág. 2):</strong> en corto plazo \\(K\\) está fijo y solo cierras temporalmente si \\(P < \\min CVP\\). En largo plazo \\(Q = f(L, K)\\) permite variar el capital y elegir la planta óptima sobre la envolvente de \\(CTP_{LP}\\), con libre entrada llevando el precio a \\(\\min CTP_{LP}\\) (\\(\\pi_{\\text{econ}} = 0\\)).',
    ],
    classNote:
      '<strong>¿Qué caracteriza a un mercado competitivo? (Apuntes pág. 1 — Mankiw vs. CORE Econ):</strong><br>' +
      '<table class="class-note-table"><thead><tr><th>Criterio</th><th>Mankiw</th><th>CORE Econ</th></tr></thead><tbody>' +
      '<tr><td>1. Precio único</td><td>Tomadores de precios</td><td>✓ Igual</td></tr>' +
      '<tr><td>2. Muchos compradores y vendedores</td><td>Libre entrada y salida al mercado</td><td>✓ Igual</td></tr>' +
      '<tr><td>3. Externalidades / bienes</td><td>Bienes homogéneos (+/−)</td><td>Exige <strong>sin externalidades</strong></td></tr>' +
      '<tr><td>4. Contratos</td><td>No lo enfatiza explícitamente</td><td>Exige <strong>contratos completos</strong></td></tr>' +
      '</tbody></table>',
    formulaRole: 'Beneficio económico, costos promedio/marginales y reglas de cierre',
    formulaTex: '$$\\pi_{\\text{econ}} = IT - (C_{\\text{exp}} + C_{\\text{imp}}) \\qquad CMg = \\frac{\\Delta CV}{\\Delta Q} = \\frac{w}{PMg_L} \\qquad P = CMg \\ge \\min CVP$$',
    formulas: [
      {
        name: 'Beneficio económico vs. beneficio contable',
        when: 'Para decidir si conviene permanecer en una industria en el largo plazo',
        tex: '$$\\begin{gathered} \\pi_{\\text{cont}} = IT - C_{\\text{exp}} \\\\[6pt] \\pi_{\\text{econ}} = \\pi_{\\text{cont}} - C_{\\text{imp}} \\end{gathered}$$',
        mathLang:
          'Resta el costo de oportunidad del tiempo del dueño y del capital invertido (costos implícitos).',
        example:
          'Cocina económica (Tarea Bloque E): \\(IT = 1,500\\), \\(C_{\\text{exp}} = 1,150\\), \\(C_{\\text{imp}} = 300 + 40 = 340 \\Rightarrow \\pi_{\\text{econ}} = +10 > 0\\) (conviene seguir).',
      },
      {
        name: 'Familia de curvas de costos y escala eficiente',
        when: 'Para relacionar CTP, CVP, CFP y CMg en corto y largo plazo',
        tex: '$$\\begin{gathered} CTP = \\frac{CT}{Q} = CFP + CVP, \\qquad CMg = \\frac{\\Delta CV}{\\Delta Q} = \\frac{w}{PMg_L} \\\\[6pt] \\text{Escala eficiente: } CMg = \\min CTP \\end{gathered}$$',
        mathLang:
          '\\(CMg\\) corta tanto a \\(CVP\\) como a \\(CTP\\) exactamente en sus mínimos.',
        example:
          'Fábrica de ladrillos (\\(CF = 72, CV = q^3 - 10q^2 + 40q\\)): \\(\\min CVP = 15\\) en \\(q = 5\\) y escala eficiente \\(\\min CTP = 28\\) en \\(q = 6\\).',
      },
      {
        name: 'Regla competitiva (πmg = 0) y cierre temporal vs. salida',
        when: 'Para encontrar cantidad óptima y umbral de operación',
        tex: '$$\\pi_{mg} = P - CMg = 0 \\implies P = CMg \\quad (\\text{con pendiente positiva y } P \\ge \\min CVP)$$',
        mathLang:
          'Si \\(P < \\min CVP\\), cada unidad pierde más que su costo variable y conviene cerrar (perdiendo solo \\(CF\\)). En largo plazo sale si \\(P < \\min CTP\\).',
        example:
          'Con \\(\\min CVP = 15\\) y \\(\\min CTP = 28\\): a \\(P = 20\\) opera en corto plazo (pierde $47 mil < $72 mil de \\(CF\\)); a \\(P = 12\\) cierra.',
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
    tags: ['Jue 22 oct', 'Mankiw Cap. 15', 'CORE Micro §7.6–7.8, §7.12', 'Apuntes pág. 3–4 · COFECE'],
    title: 'Monopolio, poder de mercado, monopsonio laboral e IHH',
    coreIdea:
      'En monopolio el precio está limitado por la demanda \\(D: P = f(Q)\\) y \\(Q\\) se determina igualando \\(IMg = CMg\\). Como vender una unidad extra obliga a bajar el precio de <em>todas</em> las anteriores, \\(IMg\\) tiene el doble de pendiente que la demanda y puede volverse incluso muy negativo.',
    points: [
      '<strong>Monopolio, PIE y Regla de Lerner:</strong> con \\(P = a - bQ\\), \\(IMg = a - 2bQ\\). En \\(Q_m\\) cumple \\(\\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|}\\), reduce el \\(EC\\) y genera una pérdida irrecuperable de eficiencia (\\(\\mathrm{PIE}\\)). Un monopolio natural (costos fijos altísimos → solo una firma es rentable) pierde dinero si se regula a \\(P = CMg\\).',
      '<strong>Monopsonio laboral (Apuntes pág. 4):</strong> un comprador único de trabajo enfrenta una oferta laboral creciente \\(w(L)\\), por lo que su costo marginal \\(CMg_L\\) <em>crece el doble de rápido</em>. Iguala \\(CMg_L = VPMg_L\\) (demanda laboral), contratando menos empleo (\\(L_m < L^*\\)) y pagando salario menor (\\(w_m < w^*\\)).',
      '<strong>Política de competencia (COFECE 2018 &amp; IHH):</strong> mide concentración con \\(\\mathrm{IHH} = \\sum s_i^2\\) (incremento de fusión horizontal: \\(\\Delta \\mathrm{IHH} = 2\\cdot s_1\\cdot s_2\\)), sanciona colusiones (como Gas LP) y vigila plataformas digitales (Ej. 7.6).',
    ],
    classNote:
      '<strong>De tus apuntes de clase (págs. 3–4):</strong><br>' +
      '• <strong>Por qué \\(IMg < P\\) (ejemplo numérico de clase):</strong> si vendes \\(Q_0 = 100\\) a \\(P_0 = 9\\) (\\(IT = 900\\)), y para vender \\(Q_1 = 101\\) debes bajar el precio a \\(P_1 = 8\\) para las 101 unidades (\\(IT = 808\\)), entonces <strong>\\(IMg = 808 - 900 = -92\\)</strong>.<br>' +
      '• <strong>¿Qué hace el planificador central benevolente "contra" el monopolio?</strong> (1) <em>Regularlo</em> vía políticas de competencia: regular precios, colusiones y fusiones (especialmente horizontales); (2) <em>que el Estado se lo quede</em> en monopolios naturales; o (3) <em>no hacer nada</em>.',
    formulaRole: 'Monopolio lineal, Margen de Lerner, Monopsonio e IHH',
    formulaTex: '$$IMg = a - 2bQ = CMg \\qquad \\frac{P - CMg}{P} = \\frac{1}{|\\varepsilon_d|} \\qquad \\mathrm{IHH} = \\sum_i s_i^2$$',
    formulas: [
      {
        name: 'Equilibrio del monopolio lineal y Pérdida de Eficiencia (PIE)',
        when: 'Para hallar Qm, Pm, beneficio y PIE frente a competencia perfecta',
        tex: '$$\\begin{gathered} P = a - bQ \\implies IMg = a - 2bQ \\\\[6pt] IMg(Q_m) = CMg, \\qquad \\mathrm{PIE} = \\frac{1}{2}(P_m - CMg)(Q_c - Q_m) \\end{gathered}$$',
        mathLang:
          'Obtén \\(Q_m\\) con \\(IMg = CMg\\) y sube a la demanda \\(P(Q_m)\\) para fijar \\(P_m\\).',
        example:
          'Autobuses (Tarea Bloque E): \\(P = 90 - 2Q, CMg = 10, CF = 200\\) → \\(90 - 4Q = 10 \\Rightarrow Q_m = 20, P_m = 50, \\pi = 600\\), con \\(\\mathrm{PIE} = 400\\).',
      },
      {
        name: 'Regla del margen de Lerner y elasticidad',
        when: 'Para vincular poder de mercado con la elasticidad de demanda',
        tex: '$$L = \\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|}$$',
        mathLang:
          'Nunca opera en el tramo inelástico porque ahí \\(IMg < 0\\).',
        example:
          'Con \\(P_m = 50, CMg = 10\\): \\(L = 0.80 \\Rightarrow |\\varepsilon_d| = 1.25\\).',
      },
      {
        name: 'Índice IHH y Monopsonio laboral (CMgL = VPMgL)',
        when: 'Para evaluar fusiones horizontales o poder de compra laboral',
        tex: '$$\\begin{gathered} \\mathrm{IHH} = \\sum_{i=1}^n s_i^2, \\qquad \\Delta\\mathrm{IHH}_{\\text{fusión}} = 2 \\cdot s_1 \\cdot s_2 \\\\[6pt] w = \\alpha + \\beta L \\implies CMg_L = \\alpha + 2\\beta L = VPMg_L \\end{gathered}$$',
        mathLang:
          'En monopsonio la pendiente de \\(CMg_L\\) es el doble que la de \\(w(L)\\).',
        example:
          'Empacadora (Tarea 5 Prob. 5): \\(w = 80 + 2L \\Rightarrow CMg_L = 80 + 4L = 320 - 2L \\Rightarrow L_m = 40, w_m = 160\\) (menor que \\(L^* = 60, w^* = 200\\)).',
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
    points: [
      '<strong>Medición oficial INEGI 2025–2026:</strong> combina ingreso frente a <strong>LPI</strong> (urbana sep 2026: <strong>$4,951.66</strong>; rural: $3,553.70) y <strong>LPEI</strong> (urbana: <strong>$2,590.61</strong>; rural: $1,940.96) con <strong>6 carencias sociales</strong>. Entre 2022 y 2024 la pobreza bajó de 36.3% a <strong>29.6%</strong> (extrema 5.3%), pero subió <em>vulnerables por carencias</em> a <strong>32.2%</strong> y casi medio país (<strong>48.2%</strong>) carece de seguridad social. <em>Trampa clave:</em> ingreso &lt; LPEI con solo 1 carencia es pobreza <strong>moderada</strong> (extrema exige 3+ carencias).',
      '<strong>Dos Ginis oficiales y fórmula discreta:</strong> usando trapecios, \\(G_{\\text{Lorenz}} = 2A = 1 - 2B\\). CORE (§5.12) divide entre pares distintos \\(n(n-1)/2\\), por lo que \\(\\mathrm{Gini}_{\\text{CORE}} = \\mathrm{Gini}_{\\text{Lorenz}} \\cdot \\frac{n}{n-1}\\). En México (2024), INEGI reporta <strong>0.391</strong> (por hogares; era 0.450 antes de transferencias —pero <em>contabilidad no es causalidad</em>) y el Banco Mundial reporta <strong>42.6</strong> (por persona). Ambos son ciertos, solo usan unidades distintas.',
      '<strong>Movilidad, brecha de género y 3 filosofías:</strong> según CEEY ESRU-EMOVI 2023, 50 de 100 nacidos en el quintil más bajo no salen de él y solo 2 llegan al más alto. En discriminación laboral, corregir por selección positiva de participación femenina en México eleva la brecha salarial observada de 6.1% a <strong>26%</strong> (Arceo-Gómez &amp; Campos-Vázquez 2014). Para decidir qué redistribuir, Mankiw Cap. 20 contrasta <strong>Utilitarismo</strong>, <strong>Rawls (maximin / velo de ignorancia)</strong> y <strong>Libertarismo de Nozick</strong> (equidad procedimental).',
    ],
    formulaRole: 'Gini por trapecios de Lorenz, factor CORE n/(n−1) y las 3 propiedades',
    formulaTex: '$$G_{\\text{Lorenz}} = \\frac{A}{A + B} = 2A \\qquad G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}$$',
    formulas: [
      {
        name: 'Coeficiente de Gini por trapecios discretos (Lectura §2.3)',
        when: 'Para calcular el Gini exacto desde ingresos ordenados por hogares o deciles',
        tex: '$$\\begin{gathered} B = \\frac{1}{n} \\sum_{k=1}^{n} \\frac{L_{k-1} + L_k}{2} \\\\[6pt] A = 0.5 - B \\implies G_{\\text{Lorenz}} = 2A = 1 - 2B \\end{gathered}$$',
        mathLang:
          'Cada grupo aporta \\(1/n\\) de ancho horizontal y altura acumulada promedio \\((L_{k-1}+L_k)/2\\) sobre el ingreso total.',
        example:
          '5 hogares (1, 2, 3, 4, 10; total = 20): acumuladas \\(L = 0.05, 0.15, 0.30, 0.50, 1.00\\). \\(B = \\frac{1}{5}(0.025+0.10+0.225+0.40+0.75) = 0.30 \\Rightarrow A = 0.20 \\Rightarrow G = 0.40\\).',
      },
      {
        name: 'Relación exacta Gini CORE vs. Gini de Lorenz',
        when: 'Para nunca comparar cifras calculadas con fórmulas distintas en encuestas o municipios pequeños',
        tex: '$$G_{\\text{CORE}} = G_{\\text{Lorenz}} \\cdot \\frac{n}{n - 1}$$',
        mathLang:
          'CORE usa la diferencia media entre pares (\\(n(n-1)/2\\)), mientras el área de Lorenz equivale a dividir entre \\(n^2\\). Si comparas un municipio de \\(n = 10\\) grupos con Gini CORE 0.43 frente al nacional (Lorenz), primero corrige: \\(0.43 \\times \\frac{9}{10} = 0.387\\).',
        example:
          'Con 3 personas (2, 4, 12): \\(G_{\\text{CORE}} = 5/9 \\approx 0.556\\) y \\(G_{\\text{Lorenz}} = 10/27 \\approx 0.370\\); el cociente es \\(3/2 = n/(n-1)\\) ✓.',
      },
      {
        name: 'Las 3 propiedades del Gini y la paradoja de Lustig (2020)',
        when: 'Para predecir sin hacer cuentas si el Gini sube, baja o queda igual tras impuestos/transferencias',
        tex: '$$\\begin{gathered} G(\\lambda x) = G(x) \\;\\text{(impuesto proporcional no lo cambia)} \\\\[6pt] G(x + c) < G(x) \\;\\text{(sumar monto fijo } c > 0 \\text{ lo baja)} \\end{gathered}$$',
        mathLang:
          'Un impuesto proporcional (ej. 20% parejo) NO cambia el Gini; un impuesto progresivo o suma igual para todos SÍ lo baja. Además, el Gini mide <em>proporciones</em> y calla sobre distancias absolutas (en Chile bajó el Gini mientras creció 50% la distancia absoluta → protestas 2019, Lustig 2020).',
        example:
          'En los 5 hogares (1,2,3,4,10): si duplicas todo, sigue en 0.40; si cobras impuesto progresivo (0,0,10,20,30%), baja a \\(88/265 \\approx 0.33\\); si sumas +2 mil a todos, baja a \\(4/15 \\approx 0.27\\).',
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
    tags: ['Mar 3 nov', 'Mankiw Cap. 23', 'CORE Macro §3.2–3.4', 'Tarea 7 · Autoeval. 19 · Apuntes pág. 4–5'],
    title: 'Medición del producto (PIB), Valor Añadido, Deflactor (Paasche) y Cociente',
    coreIdea:
      'El <strong>PIB</strong> es una variable de <strong>flujo</strong> territorial que puede calcularse exactamente por tres caminos (Gasto, Valor Añadido e Ingreso). Para medir crecimiento real desde el PIB nominal y el deflactor hay que <strong>dividir mediante cociente</strong>, nunca restar tasas cuando la variación es grande.',
    points: [
      '<strong>Tres enfoques equivalentes (Tarea 7 Prob. 1 &amp; Ampliación 3.3):</strong> Gasto \\(Y = C + I + G + (X - M)\\), Valor Añadido \\(\\sum(\\text{Valor bruto}_i - \\text{Insumos}_i)\\) e Ingreso (salarios, rentas, intereses, beneficios). Sumar las ventas brutas de los sectores comete doble conteo por el monto exacto de los insumos intermedios.',
      '<strong>PIB Nominal vs. Real y Deflactor como Índice de Paasche (Apuntes pág. 5):</strong> \\(\\mathrm{PIB}_N = \\sum P_t Q_t\\) y \\(\\mathrm{PIB}_R = \\sum P_0 Q_t\\). El Deflactor usa cantidades <em>corrientes</em> \\(q_{it}\\) (canasta variable tipo Paasche), por lo que \\(D_t = 100 \\cdot \\frac{\\sum P_{it} q_{it}}{\\sum P_{i0} q_{it}}\\).',
      '<strong>Error frecuente oficial (Autoevaluación 19 &amp; Tarea 7 Prob. 2e):</strong> nunca obtengas el crecimiento real restando porcentajes (ej. \\(7.8\\% - 15.9\\% = -8.1\\%\\) es <em>incorrecto</em>). Debes pasar del nominal al real dividiendo entre \\(D_t/100\\) y luego tomar cociente: \\((1 + g_{\\text{nom}})/(1 + \\pi^{\\text{Def}}) - 1 = (1.0781/1.1586) - 1 = -6.94\\%\\).',
    ],
    classNote:
      '<strong>De tus apuntes de clase (págs. 4–5):</strong><br>' +
      '• <strong>¿Flujo o acervo?</strong> Flujo. ¿Los salarios de mexicanos en el extranjero son parte del PIB? <strong>No</strong> (cuentan en el <strong>PNB</strong>).<br>' +
      '• <strong>UMA (Unidad de Medida y Actualización):</strong> se actualiza cada año con la inflación acumulada del año anterior (se usa para becas, multas y obligaciones).<br>' +
      '• <strong>Ejemplo de pizarrón (Pan, Año 1 base vs. Año 2):</strong> Año 1: \\(\\$3.00\\times 100 = 300\\). Año 2: \\(\\$3.30\\times 110\\) → \\(\\mathrm{PIB}_N = 363\\) (+21%), \\(\\mathrm{PIB}_R = 330\\) (+10%), Deflactor \\(= (363/330)\\times 100 = 110\\) (+10%).<br>' +
      '• <strong>Alerta de verificación en pág. 5:</strong> en tu apunte el denominador de Paasche tiene escrito \\(\\sum P_{i0} q_{i0}\\), pero en el Deflactor (Paasche) el denominador correcto usa <strong>\\(q_{it}\\)</strong> (cantidades del año \\(t\\)), como en \\(3 \\times 110 = 330\\); fijar \\(q_{i0}\\) es el INPC de Laspeyres.',
    formulaRole: '3 enfoques, Índice de Paasche (Deflactor) y cociente exacto real',
    formulaTex: '$$D_t = 100 \\cdot \\frac{\\sum P_{it} q_{it}}{\\sum P_{i0} q_{it}} \\qquad \\mathrm{PIB}_{R,t} = \\frac{\\mathrm{PIB}_{N,t}}{D_t / 100} \\qquad 1 + g_{\\text{real}} = \\frac{1 + g_{\\text{nom}}}{1 + \\pi^{\\text{Def}}}$$',
    formulas: [
      {
        name: 'Tres enfoques equivalentes del PIB (Tarea 7 Prob. 1)',
        when: 'Para verificar cuentas por sectores y detectar el doble conteo de insumos',
        tex: '$$\\begin{gathered} Y = C + I + G + (X - M) \\\\[6pt] \\mathrm{PIB}_{\\text{VA}} = \\sum_i (\\text{Ventas}_i - \\text{Insumos}_i), \\qquad \\text{Doble conteo} = \\sum \\text{Insumos} \\end{gathered}$$',
        mathLang:
          'Solo resta los insumos intermedios a las ventas brutas de cada sector para evitar contar dos veces bienes intermedios.',
        example:
          'Tarea 7: Agricultura (500−200=300), Manufactura (800−450=350), Servicios (300−50=250) → PIB = 900. Ventas brutas = 1,600 (doble conteo = 700). Gasto: \\(600+180+150+(260-290)=900\\) ✓.',
      },
      {
        name: 'Deflactor del PIB (Índice de Paasche) e inflación interna',
        when: 'Para construir el índice implícito de precios domésticos con cantidades corrientes q_it',
        tex: '$$\\begin{gathered} D_t = 100 \\cdot \\frac{\\mathrm{PIB}_{N,t}}{\\mathrm{PIB}_{R,t}} = 100 \\cdot \\frac{\\sum P_{it} q_{it}}{\\sum P_{i0} q_{it}} \\\\[6pt] \\pi_t^{\\text{Def}} = \\frac{D_t - D_{t-1}}{D_{t-1}} \\times 100 \\end{gathered}$$',
        mathLang:
          'Las cantidades cambian cada año según lo producido (canasta variable Paasche).',
        example:
          'Pan y café (Tarea 7 Prob. 2): Año 1 \\(= 2,880\\); Año 2 nominal \\(= 3,105\\) (+7.81%), real \\(= 2,680\\) → \\(D_2 = 100(3105/2680) = 115.86\\) (inflación = 15.86%).',
      },
      {
        name: 'Crecimiento real exacto por cociente (nunca por resta)',
        when: 'Para pasar de crecimiento nominal y deflactor a crecimiento real exacto',
        tex: '$$g_{\\text{real}} = \\frac{\\mathrm{PIB}_{R,t}}{\\mathrm{PIB}_{R,t-1}} - 1 = \\frac{1 + g_{\\text{nom}}}{1 + \\pi^{\\text{Def}}} - 1$$',
        mathLang:
          'Cuando el cambio de precios o producto es grande, el término cruzado \\(g_{\\text{real}} \\cdot \\pi\\) importa: usa siempre el cociente exacto.',
        example:
          'En Pan y Café (Tarea 7): el alumno que resta \\(7.81\\% - 15.86\\% = -8.05\\%\\) se equivoca; el cociente exacto es \\(2680/2880 - 1 = -6.94\\%\\). Y en Autoevaluación 19 P2: \\(\\mathrm{PIB}_N\\) 2000→2240 (+12%) con \\(D_2=112\\) da \\(\\mathrm{PIB}_{R,2} = 2240/1.12 = 2000\\) → crecimiento real = 0%.',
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
    points: [
      '<strong>Laspeyres, sesgos y contraste con Deflactor:</strong> al fijar \\(q_{i0}\\), sobreestima el costo de vida por sesgo de sustitución, nuevos bienes y calidad. Además, bienes de consumo <em>importados</em> (ej. gasolina/trigo) mueven al INPC y no al Deflactor, mientras maquinaria <em>nacional</em> mueve al Deflactor y no al INPC.',
      '<strong>Ponderadores e inflación compuesta (Tarea 7 Probs. 3 y 4):</strong> un bien que sube mucho de precio en % puede aportar <em>menos</em> a la inflación total que otro con mayor ponderador en el gasto base: \\(\\text{Contribución}_j = w_{j,0} \\cdot \\pi_j\\). Y con 12 meses al 0.42% mensual, la inflación anual compuesta es \\((1.0042)^{12} - 1 = 5.16\\%\\) (mayor que \\(12\\times 0.42 = 5.04\\%\\)).',
      '<strong>Deflactación, Fisher y Stantcheva (Vídeo U4):</strong> para comparar entre épocas usa \\(\\text{Valor}_B = \\text{Valor}_A (\\mathrm{INPC}_B/\\mathrm{INPC}_A)\\). Tasa real exacta: \\(r = \\frac{1+i}{1+\\pi} - 1\\). En Autoevaluación 19 (Pregunta 5), si el ingreso sube +10% ($3,000 → $3,300) pero el INPC pasa de 100 a 103, el ingreso real sube de 30.00 a 32.04 (+6.8%, NO +7% exacto).',
    ],
    classNote:
      '<strong>De tus apuntes de clase (pág. 5 — Índice de Laspeyres):</strong><br>' +
      '• Fórmula de clase: \\(\\mathrm{INPC}_t = \\frac{\\sum q_{i0}\\cdot P_{it}}{\\sum q_{i0}\\cdot P_{i0}}\\times 100\\).<br>' +
      '• <strong>Canasta del pizarrón (verificada):</strong> Tortillas 30 kg ($20 → $22: $600 → $660), Gasolina 20 L ($24 → $25: $480 → $500), Transporte <strong>40</strong> viajes (en el apunte dice 10 por lapsus; $10 → $11 da exactamente $400 → $440). Total canasta: <strong>$1,480 → $1,600</strong> (\\(\\mathrm{INPC}_1 = 108.11\\), inflación = 8.11%).',
    formulaRole: 'Laspeyres con ponderadores, Inflación compuesta y Fisher exacto',
    formulaTex: '$$\\mathrm{INPC}_t = 100\\frac{\\sum q_{i0} P_{it}}{\\sum q_{i0} P_{i0}} \\qquad \\pi_{\\text{anual}} = \\prod_{k=1}^{12}(1 + m_k) - 1 \\qquad r = \\frac{1+i}{1+\\pi} - 1$$',
    formulas: [
      {
        name: 'INPC (Laspeyres) como suma ponderada de inflaciones individuales',
        when: 'Para identificar qué bien pesa más, cuál sube más y cuál aporta más a la inflación (Tarea 7 P3c)',
        tex: '$$\\begin{gathered} w_{j,0} = \\frac{q_{j,0} P_{j,0}}{C_0} \\\\[6pt] \\pi_{\\text{total}} = \\sum_j w_{j,0} \\cdot \\pi_j \\end{gathered}$$',
        mathLang:
          'Cada ponderador \\(w_{j,0}\\) es la proporción del gasto en el bien \\(j\\) durante el año base. La contribución del bien \\(j\\) es su peso por su propia variación porcentual.',
        example:
          'Tarea 7 (Tortillas 39.3% del gasto y sube 9.52% → aporta 3.75 pp; Gasolina 27.0% y sube 12.5% → aporta 3.37 pp; Transporte 33.7% y sube 11.11% → aporta 3.75 pp): aunque la gasolina subió más en %, tortillas y transporte aportaron más a la inflación total (10.86%).',
      },
      {
        name: 'Inflación anual compuesta vs. suma de variaciones mensuales',
        when: 'Para trabajar con el Boletín INEGI del INPC mensual (Tarea 7 Prob. 4)',
        tex: '$$\\pi_{\\text{anual}} = \\left[\\prod_{k=1}^{12} (1 + m_k)\\right] - 1 > \\sum_{k=1}^{12} m_k \\quad (\\text{si } m_k > 0)$$',
        mathLang:
          'Cada inflación mensual se aplica sobre un índice acumulado ya más alto que el del mes previo (efecto interés compuesto sobre precios).',
        example:
          'Con datos INEGI sep 2026 (INPC = 146.075, mensual 0.42%): 12 meses constantes a +0.42% NO dan \\(12 \\times 0.42 = 5.04\\%\\), sino \\((1.0042)^{12} - 1 = 5.16\\%\\).',
      },
      {
        name: 'Deflactación (Sr. Índice), Salario Real y Ecuación Exacta de Fisher',
        when: 'Para convertir cifras históricas, evaluar poder de compra y hallar tasas reales exactas',
        tex: '$$\\begin{gathered} \\text{Valor}_B = \\text{Valor}_A \\cdot \\frac{\\mathrm{INPC}_B}{\\mathrm{INPC}_A}, \\qquad W_{\\text{real}} = \\frac{W_{\\text{nom}}}{\\mathrm{INPC}/100} \\\\[6pt] r = \\frac{1+i}{1+\\pi} - 1 \\approx i - \\pi \\end{gathered}$$',
        mathLang:
          'Cuando \\(\\pi > i\\) inesperadamente, la tasa real ex post es negativa: gana el deudor y pierde el acreedor.',
        example:
          'Autoevaluación 19 P5: si el ingreso sube de $3,000 (INPC=100) a $3,300 (INPC=103), el ingreso real en unidades del índice sube de 30 a 32.04 (+6.8%).',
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
