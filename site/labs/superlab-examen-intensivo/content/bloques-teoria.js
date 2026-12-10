/**
 * superlab-examen-intensivo/content/bloques-teoria.js
 * Cobertura rigurosa de las 7 sesiones exactas evaluadas (Mar 13 oct -> Jue 5 nov, Syllabus CIDE O2026):
 *   E1: Bienes publicos y recursos comunes (Mar 13 oct | Mankiw Cap. 11 | CORE §10.6-10.7, §4.6 | Ostrom | Sandel)
 *   E2: Costos de produccion I-II y mercados competitivos (Jue 15 & Mar 20 oct | Mankiw Caps. 13-14 | CORE §7.3-7.4, §8.4 | Simon, Walras)
 *   E3: Monopolio, poder de mercado, monopsonio y competencia (Jue 22 oct | Mankiw Cap. 15 | CORE §7.6-7.8, §7.12 | Cournot, Robinson, COFECE)
 *   E4: Desigualdad y pobreza (Mar 27 oct | Mankiw Caps. 19-20 | CORE Micro §5.11-5.12, Macro §2.2 | Esquivel, Lustig)
 *   E5: Medicion del producto - PIB (Mar 3 nov | Mankiw Cap. 23 | CORE Macro §3.2-3.4 | Ampliacion 3.3, Ej. 3.4 FRED, St. Louis Fed)
 *   E6: Medicion del costo de vida - INPC y Fisher (Jue 5 nov | Mankiw Cap. 24 | CORE Macro §4.2-4.3 | Stantcheva Video U4, Ej. 4.1-4.3, Banxico Educa)
 */

export const EXAM_BLOCKS = [
  { id: 'E1', short: 'E1 · Públicos y Comunes', label: 'E1 · Bienes Públicos, Polizón y Recursos Comunes (Ostrom)', color: '#34d399' },
  { id: 'E2', short: 'E2 · Costos y Competencia', label: 'E2 · Costos de Producción, Cierre y Competencia Perfecta', color: '#38bdf8' },
  { id: 'E3', short: 'E3 · Monopolio y Poder', label: 'E3 · Monopolio, Lerner, Monopsonio e IHH (COFECE)', color: '#a78bfa' },
  { id: 'E4', short: 'E4 · Desigualdad y Pobreza', label: 'E4 · Lorenz, Gini, CONEVAL y Políticas Redistributivas', color: '#f472b6' },
  { id: 'E5', short: 'E5 · Medición del PIB', label: 'E5 · Anatomía del PIB, Valor Añadido, Nominal vs. Real y Deflactor', color: '#22d3ee' },
  { id: 'E6', short: 'E6 · INPC y Fisher', label: 'E6 · Canasta INPC, Sesgos, Deflactor vs. INPC, Salario Real y Fisher', color: '#fbbf24' },
];

export const TEORIA_EXAM = [
  {
    blockId: 'E1',
    color: '#34d399',
    sessions: 'Mar 13 oct',
    tags: ['Mar 13 oct', 'Mankiw Cap. 11', 'CORE Micro §10.6–10.7, §4.6', 'E. Ostrom · Vídeo U10 M. Sandel'],
    title: 'Bienes públicos, problema del polizón y tragedia de los comunes',
    coreIdea:
      'Un bien NO es público por el hecho de que lo provea el gobierno (trampa #1 del Parcial 2A): su naturaleza económica se define únicamente por dos rasgos físicos e institucionales —<strong>excluibilidad</strong> y <strong>rivalidad en el consumo</strong>— que determinan si aparece el problema del <em>polizón</em> o la <em>tragedia de los comunes</em>.',
    points: [
      '<strong>Matriz 2×2 (Mankiw Cap. 11 &amp; CORE §10.7):</strong> <em>Privados</em> (excluibles, rivales); <em>Bienes club</em> (excluibles, no rivales, ej. autopista vacía o streaming); <em>Recursos comunes</em> (no excluibles, rivales, ej. acuífero de CDMX o pesquería abierta); <em>Bienes públicos</em> (no excluibles, no rivales, ej. alerta sísmica o alumbrado público).',
      '<strong>Provisión eficiente de bienes públicos (suma vertical):</strong> como el consumo no es rival, el beneficio marginal social de una unidad adicional es la <em>suma vertical</em> de los beneficios individuales: \\(\\mathrm{BMg}_{\\text{social}}(Q) = \\sum_i \\mathrm{BMg}_i(Q) = \\mathrm{CMg}\\). El mercado privado subprovee por el incentivo del <strong>polizón (free-rider)</strong>.',
      '<strong>Tragedia de los Comunes vs. Ostrom (§4.6):</strong> en un recurso común como un lago con captura \\(F(n) = An - n^2\\), los pescadores entran mirando el ingreso <em>medio</em> (\\(\\mathrm{IMe} = c\\)) en vez del <em>marginal social</em> (\\(\\mathrm{IMg} = c\\)), sobreexplotando el recurso. <strong>Elinor Ostrom</strong> demostró con 8 principios de diseño (límites claros, monitoreo, sanciones graduales, autogobierno) que las comunidades pueden evitar la tragedia sin privatizar ni estatizar.',
    ],
    formulaRole: 'Regla de Samuelson (suma vertical), acceso libre vs. óptimo común y licencia',
    formulaTex: '$$\\sum_{i=1}^{N} \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg} \\qquad \\mathrm{IMg}(n^*) = c \\qquad \\tau^* = \\mathrm{IMe}(n^*) - c$$',
    formulas: [
      {
        name: 'Condición de eficiencia para bienes públicos (Suma vertical de Samuelson)',
        when: 'Para hallar la cantidad socialmente óptima de cámaras, alumbrado o parques',
        tex: '$$\\sum_{i=1}^{N} \\mathrm{BMg}_i(Q^*) = \\mathrm{CMg}(Q^*)$$',
        mathLang:
          'A diferencia de bienes privados (suma horizontal de cantidades al mismo precio), en un bien público todos disfrutan la misma cantidad \\(Q\\); por eso sumas las disposiciones marginales a pagar de cada ciudadano e igualas al costo marginal.',
        example:
          'Tarea 5 (3 vecinos con \\(\\mathrm{BMg} = 30-5n,\\; 25-5n,\\; 20-5n\\) y cámara a $35): suma \\(= 75 - 15n\\). Igualando \\(75 - 15n = 35\\) da \\(n = 2.67\\): verificando discreto, la 2ª cámara aporta \\(20+15+10=45 > 35\\) ✓ y la 3ª \\(15+10+5=30 < 35\\) ✗ → óptimo = 2 cámaras (por cuenta propia nadie instalaría alguna).',
      },
      {
        name: 'Acceso libre vs. Óptimo social en Recursos Comunes (Lago de pesca)',
        when: 'Para calcular sobreexplotación en acceso abierto y la cantidad eficiente de usuarios',
        tex: '$$\\begin{gathered} \\text{Acceso libre: } \\mathrm{IMe}(n_{\\text{libre}}) = \\frac{F(n)}{n} = c \\\\[6pt] \\text{Óptimo social: } \\mathrm{IMg}(n^*) = F\'(n^*) = c \\end{gathered}$$',
        mathLang:
          'Bajo acceso libre entra una lancha mientras la captura promedio cubra su costo privado \\(c\\), disipando la renta común. El óptimo detiene la entrada cuando el ingreso marginal neto social cae por debajo de \\(c\\).',
        example:
          'Con \\(F(n) = 24n - n^2\\) y costo \\(c = 4\\): acceso libre \\(24 - n = 4 \\Rightarrow n_{\\text{libre}} = 20\\) (ganancia = 0). Óptimo \\(24 - 2n = 4 \\Rightarrow n^* = 10\\) (ganancia social máxima \\(= 24(10) - 100 - 40 = 100\\) mil).',
      },
      {
        name: 'Licencia o cuota pigouviana sobre el recurso común',
        when: 'Para internalizar la congestión/externalidad sobre un bien de acceso abierto',
        tex: '$$\\tau^* = \\mathrm{IMe}(n^*) - c$$',
        mathLang:
          'La licencia eleva el costo privado efectivo hasta \\(c + \\tau^*\\) de modo que en el equilibrio de acceso libre solo sea rentable entrar hasta \\(n^*\\).',
        example:
          'En el lago anterior, para que entren exactamente \\(n^* = 10\\) lanchas, con \\(n = 10\\) la captura media vale \\(24 - 10 = 14\\). La licencia óptima es \\(\\tau^* = 14 - 4 = 10\\) mil por lancha (recauda \\(10 \\times 10 = 100\\) mil = ganancia eficiente completa).',
      },
    ],
    combinationNote:
      '<strong>Trampa de examen (Parcial 2A + Vídeo M. Sandel):</strong> un transporte público operado por el Estado sigue siendo un bien <em>excluible</em> (tiene torniquete/tarifa) y <em>rival</em> en hora pico (congestión) → es un bien privado o impuro, NO un bien público puro. Además, Michael Sandel (Vídeo U10) advierte que mercantilizar ciertos bienes cívicos (filas médicas, permisos de emisión sin límite moral, votos) puede corromper normas sociales no monetarias.',
    pluralNote:
      '<strong>Elinor Ostrom (CORE §4.6):</strong> frente al dilema binario de "o lo privatizas o lo controla el Estado", la evidencia de comunidades pesqueras, bosques y sistemas de riego demuestra gobernanza policéntrica estable mediante reglas claras, monitoreo mutuo y sanciones graduales.',
    coreLink: { label: 'CORE 2.0 Micro · §10.6–10.7 y §4.6', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'comunes',
    visual: { chart: 'mankiw-goods-matrix' },
  },
  {
    blockId: 'E2',
    color: '#38bdf8',
    sessions: 'Jue 15 & Mar 20 oct',
    tags: ['Jue 15 & Mar 20 oct', 'Mankiw Caps. 13–14', 'CORE Micro §7.3–7.4, §8.4', 'H. Simon · L. Walras'],
    title: 'Costos de producción, beneficio económico y mercados competitivos',
    coreIdea:
      'Los economistas incluyen <strong>costos explícitos + implícitos (costo de oportunidad)</strong> al medir el beneficio. Cuando el precio en competencia perfecta cae, en el corto plazo solo cierras si \\(P < \\min \\mathrm{CVMe}\\) (porque los costos fijos son hundidos); en el largo plazo con libre entrada el precio converge al mínimo de \\(\\mathrm{CMe}\\) con beneficio económico cero.',
    points: [
      '<strong>Producto marginal y costos:</strong> por rendimientos decrecientes, \\(PMg_L\\) cae y el costo marginal sube: \\(CMg = \\frac{w}{PMg_L}\\). Geometría clave: <em>CMg siempre corta a CMe y a CVMe en sus puntos mínimos</em> (¡pero que CMg suba no implica que CMe suba inmediatamente mientras \\(CMg < CMe\\)!).',
      '<strong>Competencia perfecta (Ampliación 8.4):</strong> precio-aceptante (\\(P = IMg = IMe\\)), produce donde \\(P = CMg(q)\\) en el tramo creciente. Beneficio: \\(\\pi = IT - CT = (P - CMe)\\cdot q\\).',
      '<strong>Cierre temporal CP vs. Salida LP (Mankiw Cap. 14):</strong> en el corto plazo la curva de oferta es el tramo de \\(CMg \\ge \\min CVMe\\). Aunque pierdas dinero (\\(CVMe < P < CMe\\)), te conviene seguir produciendo para abonar parte de los costos fijos ya hundidos. En el largo plazo todos los costos son variables → entra quien tenga \\(P > \\min CMe\\) y sale quien tenga \\(P < \\min CMe\\).',
    ],
    formulaRole: 'Beneficio económico, relación CMg–PMg, escala eficiente y reglas de cierre',
    formulaTex: '$$\\pi_{\\text{econ}} = IT - (C_{\\text{exp}} + C_{\\text{imp}}) \\qquad CMg = \\frac{w}{PMg_L} \\qquad P = CMg \\ge \\min CVMe$$',
    formulas: [
      {
        name: 'Beneficio económico vs. beneficio contable',
        when: 'Para decidir si a un dueño le conviene seguir operando su negocio a largo plazo',
        tex: '$$\\begin{gathered} \\pi_{\\text{cont}} = IT - \\text{Costos explícitos} \\\\[6pt] \\pi_{\\text{econ}} = \\pi_{\\text{cont}} - \\text{Costos implícitos} \\end{gathered}$$',
        mathLang:
          'Los costos implícitos incluyen el salario al que renunció la dueña en otro trabajo y el rendimiento que su capital invertido habría ganado en otro uso seguro.',
        example:
          'Cocina económica (Tarea Bloque E): \\(IT = 1,500\\), \\(C_{\\text{exp}} = 1,150 \\Rightarrow \\pi_{\\text{cont}} = 350\\). Renunció a sueldo de 300 y 10% sobre 400 (\\(40\\)): \\(C_{\\text{imp}} = 340\\). \\(\\pi_{\\text{econ}} = 350 - 340 = +10 > 0\\) (sí le conviene; si fuera 0 gana lo justo de su mejor alternativa).',
      },
      {
        name: 'Familia de curvas de costos y escala eficiente',
        when: 'Para construir tablas de costos y hallar la cantidad mínima de costo medio',
        tex: '$$\\begin{gathered} CT = CF + CV, \\qquad CMe = \\frac{CT}{q} = CFMe + CVMe \\\\[6pt] CMg = \\frac{\\Delta CT}{\\Delta q} = \\frac{w}{PMg_L}, \\qquad \\text{Escala eficiente: } CMg = \\min CMe \\end{gathered}$$',
        mathLang:
          'Mientras \\(CMg < CMe\\), cada unidad nueva cuesta menos que el promedio acumulado y hace bajar a \\(CMe\\); cuando \\(CMg > CMe\\), lo hace subir.',
        example:
          'Fábrica de ladrillos: \\(CF = 72, CV = q^3 - 10q^2 + 40q\\). Igualando \\(CMg = CMe\\) se halla escala eficiente en \\(q = 6\\) con \\(\\min CMe = 28\\); y \\(\\min CVMe = 15\\) en \\(q = 5\\). En largo plazo con libre entrada, \\(P_{LP} = 28\\).',
      },
      {
        name: 'Regla de producción y umbral de cierre (Corto vs. Largo Plazo)',
        when: 'Para decidir cuántas unidades ofrecer o si cerrar temporalmente ante una caída de precios',
        tex: '$$\\text{Producir en CP: } P = CMg(q) \\;\\text{ si }\\; P \\ge \\min CVMe \\qquad \\text{Salir en LP si } P < \\min CMe$$',
        mathLang:
          'Si \\(P < \\min CVMe\\), cada unidad ni siquiera cubre los salarios/insumos variables por unidad, por lo que conviene cerrar y perder solo \\(CF\\).',
        example:
          'En la fábrica de ladrillos (\\(\\min CVMe = 15\\), \\(\\min CMe = 28\\)): si \\(P = 20\\), conviene seguir produciendo (pierde menos que \\(-72\\)); si \\(P = 12 < 15\\), cierra temporalmente y produce \\(q = 0\\).',
      },
    ],
    combinationNote:
      '<strong>Trampa CIDE (Tarea 5 Prob. 1d):</strong> "Cada vez que el CMg sube, el CMe sube" es <strong>FALSO</strong>. Si con 2 cocineras el CMg ya está subiendo (ej. pasa de $5.00 a $6.67 por comida) pero sigue por debajo del CMe previo ($7.43), entonces al pasar a 3 cocineras el CMe todavía <em>baja</em> a $8.00 sólo cuando CMg rebasa al CMe.',
    pluralNote:
      '<strong>Herbert Simon (CORE §6.1) &amp; León Walras (§8.10):</strong> las empresas reales deciden con racionalidad limitada dentro de jerarquías organizacionales, mientras Walras formalizó cómo los precios relativos vacían simultáneamente mercados competitivos en equilibrio general.',
    coreLink: { label: 'CORE 2.0 Micro · §7.3–7.4 y §8.4', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'empresa-mono',
    visual: { chart: 'mankiw-cost-curves' },
  },
  {
    blockId: 'E3',
    color: '#a78bfa',
    sessions: 'Jue 22 oct',
    tags: ['Jue 22 oct', 'Mankiw Cap. 15', 'CORE Micro §7.6–7.8, §7.12', 'Cournot · Robinson · COFECE (2018)'],
    title: 'Monopolio, poder de mercado, monopsonio e índice IHH (COFECE)',
    coreIdea:
      'A diferencia de la empresa competitiva, un monopolista enfrenta toda la demanda del mercado: para vender una unidad adicional debe bajar el precio de <em>todas</em> las unidades anteriores, por lo que \\(IMg < P\\). Maximiza donde \\(IMg = CMg\\), cobra \\(P_m > CMg\\) y genera una pérdida irrecuperable de eficiencia.',
    points: [
      '<strong>Maximización del monopolio y Lerner:</strong> con demanda lineal inversa \\(P = a - bQ\\), el ingreso marginal tiene el mismo intercepto y <em>doble pendiente</em>: \\(IMg = a - 2bQ\\). En el óptimo \\(IMg = CMg\\), siempre opera en el tramo <em>elástico</em> de la demanda y cumple la regla de Lerner: \\(\\frac{P - CMg}{P} = \\frac{1}{|\\varepsilon_d|}\\).',
      '<strong>Monopolio natural y regulación:</strong> ocurre cuando \\(CMe\\) es decreciente en todo el rango relevante (ej. red de agua con \\(CF\\) enorme). Obligar a cobrar \\(P = CMg\\) genera <em>pérdidas iguales al costo fijo</em> (exige subsidio), por lo que suele regularse a precio medio \\(P = CMe\\) con pérdida mínima.',
      '<strong>Monopsonio laboral y Concentración IHH (COFECE 2018):</strong> un único comprador de trabajo enfrenta una oferta creciente \\(w(L)\\), con costo marginal del trabajo \\(CMg_L > w(L)\\), contratando <em>menos</em> trabajadores y a menor salario que en competencia —por eso un salario mínimo moderado puede elevar el empleo. La COFECE evalúa fusiones usando el Índice Herfindahl-Hirschman: \\(\\mathrm{IHH} = \\sum s_i^2\\).',
    ],
    formulaRole: 'Monopolio lineal, Margen de Lerner, Monopsonio y concentración IHH',
    formulaTex: '$$IMg = a - 2bQ = CMg \\qquad \\frac{P - CMg}{P} = \\frac{1}{|\\varepsilon_d|} \\qquad \\mathrm{IHH} = \\sum_{i} s_i^2$$',
    formulas: [
      {
        name: 'Ingreso marginal, equilibrio del monopolio y Pérdida de Eficiencia (PIE)',
        when: 'Para resolver cualquier problema numérico de monopolio con demanda lineal',
        tex: '$$\\begin{gathered} P = a - bQ \\implies IMg = a - 2bQ \\\\[6pt] IMg(Q_m) = CMg, \\qquad \\mathrm{PIE} = \\frac{1}{2}(P_m - CMg)(Q_c - Q_m) \\end{gathered}$$',
        mathLang:
          'Obtén \\(Q_m\\) igualando \\(IMg = CMg\\) y luego evalúa el precio sobre la curva de Demanda \\(P(Q_m)\\). Compara contra la cantidad competitiva donde \\(P(Q_c) = CMg\\).',
        example:
          'Autobuses (Tarea 5 Prob. 3): \\(P = 90 - 2Q, CMg = 10, CF = 200\\). \\(IMg = 90 - 4Q = 10 \\Rightarrow Q_m = 20\\) (2,000 viajes), \\(P_m = 50\\), beneficio \\(= (50-10)(20) - 200 = 600\\). En competencia: \\(Q_c = 40, P_c = 10\\). \\(\\mathrm{PIE} = \\tfrac{1}{2}(40)(20) = 400\\).',
      },
      {
        name: 'Regla del margen de Lerner e elasticidad',
        when: 'Para vincular poder de fijación de precios con la elasticidad precio de demanda',
        tex: '$$L = \\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|}$$',
        mathLang:
          'Cuanto más inelástica es la demanda (menor \\(|\\varepsilon_d|\\)), mayor es la brecha porcentual que el monopolio cobra por encima de su costo marginal.',
        example:
          'En los autobuses (\\(P_m=50, CMg=10, Q_m=20, \\text{pendiente } -2\\)): margen \\(= (50-10)/50 = 0.80\\). Elasticidad: \\(|\\varepsilon_d| = \\frac{1}{2}\\cdot\\frac{50}{20} = 1.25\\), y \\(1 / 1.25 = 0.80\\) ✓ exacto.',
      },
      {
        name: 'Índice Herfindahl-Hirschman (IHH) y Monopsonio',
        when: 'Para medir concentración antes/después de una fusión o poder monopsónico laboral',
        tex: '$$\\begin{gathered} \\mathrm{IHH} = \\sum_{i=1}^n s_i^2, \\qquad \\Delta \\mathrm{IHH}_{\\text{fusión}} = 2 \\cdot s_1 \\cdot s_2 \\\\[6pt] \\text{Monopsonio: } CT_L = w(L)\\cdot L \\implies CMg_L = \\frac{d(CT_L)}{dL} = VPMg_L \\end{gathered}$$',
        mathLang:
          '\\(s_i\\) es la participación porcentual (0 a 100); un monopolio puro tiene IHH = 10,000 y las guías marcan alerta sobre 1,800. En monopsonio, subir el salario a un nuevo trabajador también sube el salario a todos los previos, duplicando la pendiente.',
        example:
          'Si dos firmas con cuotas \\(s_1=20\\%\\) y \\(s_2=10\\%\\) se fusionan, el índice salta en \\(2(20)(10) = +400\\) pts. Y en monopsonio \\(w = 80 + 2L\\) tiene \\(CMg_L = 80 + 4L\\).',
      },
    ],
    combinationNote:
      '<strong>Incidente sorpresa de examen (Tarea 5 Prob. 3e):</strong> si un impuesto de \\(\\$8\\) se aplica a un monopolista con demanda lineal \\(P = a - bQ\\) y \\(CMg\\) constante, ¡el precio sube exactamente la <em>mitad</em> (\\(\\$4\\))!, porque \\(IMg\\) tiene el doble de pendiente que la demanda y absorbe parte del ajuste vía menor margen.',
    pluralNote:
      '<strong>Joan Robinson &amp; COFECE (2018):</strong> Robinson acuñó el término "monopsonio" y demostró con Cournot la competencia imperfecta. En México, la COFECE ha sancionado cárteles como el de distribución de gas LP (multa > $2,400 millones en 2022) y vigila plataformas digitales donde efectos de red crean alta concentración (CORE Ej. 7.6).',
    coreLink: { label: 'CORE 2.0 Micro · §7.6–7.8 y Ej. 7.6', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'empresa-mono',
    visual: {
      image: './assets/fig-exam-publicos.jpg',
      photoBadge: 'COFECE (2018) · Regulación',
      photoTitle: 'Poder de mercado y competencia efectiva',
      photoCaption: 'La política de competencia protege la entrada de rivales frente a cárteles y monopolios concentrados.',
    },
  },
  {
    blockId: 'E4',
    color: '#f472b6',
    sessions: 'Mar 27 oct',
    tags: ['Mar 27 oct', 'Mankiw Caps. 19–20', 'CORE Micro §5.11–5.12 · Macro §2.2', 'Esquivel (2015) · Lustig (2020)'],
    title: 'Desigualdad, pobreza, distribución funcional y redistribución',
    coreIdea:
      'Los mercados eficientes en sentido de <strong>Pareto</strong> pueden generar distribuciones profundamente desiguales (Parcial 2A I.3). Para evaluarlas combinamos la <strong>Curva de Lorenz y el Coeficiente de Gini</strong>, la medición multidimensional de la pobreza, la distribución funcional entre capital y trabajo, y los límites e impactos fiscales de la redistribución.',
    points: [
      '<strong>Curva de Lorenz y Coeficiente de Gini:</strong> ordena a los hogares del más pobre al más rico y grafica % acumulado de ingreso vs. % acumulado de población. \\(G = \\frac{A}{A + B} = 2A\\) va de \\(0\\) (igualdad total) a \\(1\\) (desigualdad absoluta). México ronda \\(G \\approx 0.43\\) frente a ~\\(0.31\\) promedio OCDE.',
      '<strong>Pobreza por ingresos vs. multidimensional (CONEVAL) y desigualdad funcional (CORE Macro §2.2):</strong> además de medir ingreso frente a la línea de bienestar, México mide 6 carencias sociales (rezago educativo, salud, seguridad social, vivienda, servicios básicos, alimentación). En Macro §2.2 Ampliación, el ingreso total se divide entre participación salarial y participación de beneficios (propietarios vs. trabajadores).',
      '<strong>Historia y política redistributiva (CORE §5.6, Esquivel 2015, Lustig 2020):</strong> la desigualdad persiste por instituciones heredadas (ej. la "larga sombra del trabajo forzoso" §5.6), brechas educativas y baja movilidad social (<em>El Gran Gatsby</em>). Los impuestos progresivos y transferencias reducen el Gini disponible, pero enfrentan disyuntivas con incentivos al esfuerzo y fiscalización.',
    ],
    formulaRole: 'Coeficiente de Gini, brecha porcentual de deciles y redistribución fiscal',
    formulaTex: '$$G = \\frac{A}{A + B} = 2A \\qquad \\Delta G_{\\text{fiscal}} = G_{\\text{mercado}} - G_{\\text{disponible}}$$',
    formulas: [
      {
        name: 'Coeficiente de Gini sobre la Curva de Lorenz',
        when: 'Para cuantificar en un solo número de 0 a 1 la desigualdad de una economía',
        tex: '$$\\begin{gathered} G = \\frac{A}{A + B} \\\\[6pt] \\text{Como } A + B = \\tfrac{1}{2}, \\quad G = 2A \\in [0, 1] \\end{gathered}$$',
        mathLang:
          '\\(A\\) es el área entre la diagonal de igualdad perfecta (45°) y la curva de Lorenz; \\(B\\) es el área por debajo de la curva de Lorenz. Si todos ganan igual, \\(A = 0 \\Rightarrow G = 0\\).',
        example:
          'Si el área entre la diagonal de 45° y la curva de Lorenz vale \\(A = 0.215\\), entonces \\(G = 2 \\times 0.215 = 0.43\\) (nivel característico de desigualdad en México tras transferencias).',
      },
      {
        name: 'Distribución funcional del ingreso (CORE Macro §2.2 Ampliación)',
        when: 'Para analizar cómo se reparte el PIB entre salarios de trabajadores y beneficios de propietarios',
        tex: '$$Y = W_{\\text{masa}} + \\Pi \\implies \\text{Participación salarial} = \\frac{W_{\\text{masa}}}{Y} = 1 - \\frac{\\Pi}{Y}$$',
        mathLang:
          'Cuando un avance tecnológico o poder monopólico eleva el margen empresarial (<em>markup</em>), aumenta la participación de beneficios y cae la proporción que reciben los trabajadores.',
        example:
          'Si el ingreso total es $1,000 y la masa salarial es $380 (típico en México, más baja que el ~60% de economías desarrolladas), los beneficios/rentas mixtas representan el 62% restante.',
      },
      {
        name: 'Efecto redistributivo neto de la política fiscal (Gini de mercado vs. disponible)',
        when: 'Para evaluar si un sistema fiscal realmente corrige desigualdad (Lustig 2020)',
        tex: '$$\\Delta G = G_{\\text{pre-fiscal}} - G_{\\text{post-fiscal}} > 0 \\;\\text{(sistema progresivo)}$$',
        mathLang:
          'Mide cuántos puntos de Gini logran bajar impuestos progresivos (ISR) más transferencias focalizadas. Si hay muchos impuestos regresivos al consumo sin transferencias efectivas, el cambio es mínimo.',
        example:
          'En Europa el sistema fiscal suele bajar el Gini de ~0.48 a ~0.30 (\\(\\Delta G \\approx 0.18\\)); en América Latina y México la reducción es mucho menor (~0.02 a 0.05) debido a menor recaudación progresiva y alta informalidad.',
      },
    ],
    combinationNote:
      '<strong>Conexión Eficiencia–Equidad (Parcial 2A y Mankiw Caps. 19–20):</strong> la eficiencia de Pareto NO implica justicia distributiva. Un resultado Pareto-eficiente puede darle 99% del ingreso a una persona y 1% al resto. Por eso las sociedades aceptan perder algo de eficiencia (por ejemplo, recaudando ISR progresivo) para elevar la equidad y movilidad social.',
    pluralNote:
      '<strong>Esquivel (2015), Lustig (2020) &amp; CORE §5.6:</strong> las diferencias extremas en riqueza reflejan tanto capital humano como poder político, competencia imperfecta y legados institucionales históricos (como sistemas coloniales de trabajo forzoso); las transferencias monetarias condicionadas y la educación pública de calidad muestran alto retorno redistributivo.',
    coreLink: { label: 'CORE 2.0 · §5.11–5.12 y Macro §2.2', url: 'https://books.core-econ.org/the-economy/microeconomics/es/0-3-contents.html' },
    simId: 'lorenz',
    visual: { chart: 'core-lorenz-gini' },
  },
  {
    blockId: 'E5',
    color: '#22d3ee',
    sessions: 'Mar 3 nov',
    tags: ['Mar 3 nov', 'Mankiw Cap. 23', 'CORE Macro §3.2–3.4', 'Ampliación 3.3 · Ej. 3.4 FRED · St. Louis Fed (2020)'],
    title: 'Medición del producto (PIB), Valor Añadido, Nominal vs. Real y Deflactor',
    coreIdea:
      'El <strong>PIB</strong> es el valor de mercado de todos los bienes y servicios finales producidos dentro de un país en un periodo. Se mide idénticamente por gasto, valor añadido o renta nacional; para ver si la economía realmente creció hay que usar <strong>PIB real</strong> a precios constantes del año base y aislar la inflación con el <strong>Deflactor</strong>.',
    points: [
      '<strong>Tres enfoques equivalentes (Ampliación 3.3 &amp; St. Louis Fed 2020):</strong> (1) Gasto \\(Y = C + I + G + (X - M)\\); (2) Valor añadido \\(\\sum(\\text{Ventas}_i - \\text{Insumos}_i)\\) (evita doble conteo); (3) Ingreso/Renta nacional (salarios + beneficios).',
      '<strong>Reglas anti-trampa de clasificación:</strong> stocks (riqueza, deuda) vs. flujos (PIB anual); casas usadas NO cuentan (sí la comisión del agente); acciones/bonos NO son \\(I\\); pensiones/transferencias NO son \\(G\\); bienes producidos no vendidos entran a \\(I\\) como inventarios; importaciones en \\(C,I,G\\) se neutralizan restando \\(M\\).',
      '<strong>PIB Nominal vs. Real, Deflactor, FRED (Ej. 3.4) y bienestar:</strong> \\(\\mathrm{PIB}_N = \\sum P_t Q_t\\) y \\(\\mathrm{PIB}_R = \\sum P_0 Q_t\\). El Deflactor \\(D_t = 100(\\mathrm{PIB}_N / \\mathrm{PIB}_R)\\) vale 100 en el año base. Al analizar series en FRED usa PIB real per cápita, sin olvidar que el PIB omite ocio, trabajo doméstico no remunerado, daño ecológico y desigualdad.',
    ],
    formulaRole: 'Enfoque del gasto, Valor Añadido, PIB Real y Deflactor implícito',
    formulaTex: '$$Y = C + I + G + (X - M) \\qquad \\mathrm{PIB}_{R,t} = \\sum P_0 Q_t \\qquad D_t = 100\\frac{\\mathrm{PIB}_{N,t}}{\\mathrm{PIB}_{R,t}}$$',
    formulas: [
      {
        name: 'Gasto agregado y Valor Añadido (Ampliación 3.3 CORE)',
        when: 'Para sumar el PIB sin duplicar insumos intermedios ni olvidar inventarios',
        tex: '$$\\begin{gathered} Y = C + I + G + (X - M) \\\\[6pt] \\mathrm{PIB}_{\\text{VA}} = \\sum_i (\\text{Ventas}_i - \\text{Insumos}_i) = \\mathrm{PIB}_{\\text{Renta}} \\end{gathered}$$',
        mathLang:
          'Cada etapa añade valor neto al bien intermedio adquirido de etapas anteriores; la suma total coincide exactamente con el precio del bien final y con la suma de salarios más beneficios.',
        example:
          'Trigo ($120) → Harina ($260) → Pan ($450): la suma bruta da $830, pero el PIB correcto es \\(120 + (260-120) + (450-260) = \\$450\\).',
      },
      {
        name: 'PIB Nominal, PIB Real y tasa de crecimiento real',
        when: 'Para aislar cuánta producción física creció respecto al año base o al año previo',
        tex: '$$\\begin{gathered} \\mathrm{PIB}_{N,t} = \\sum P_{j,t} Q_{j,t}, \\qquad \\mathrm{PIB}_{R,t} = \\sum P_{j,0} Q_{j,t} \\\\[6pt] g_t = \\frac{\\mathrm{PIB}_{R,t} - \\mathrm{PIB}_{R,t-1}}{\\mathrm{PIB}_{R,t-1}} \\times 100 \\end{gathered}$$',
        mathLang:
          'El PIB nominal valúa con precios corrientes; el PIB real congela los precios del año base \\(P_{j,0}\\) para medir únicamente cambios en cantidades \\(Q_{j,t}\\).',
        example:
          'Base 2025: 100 manzanas ($2) y 40 lápices ($5) → $400. En 2026: 110 manzanas ($3) y 50 lápices ($6) → \\(\\mathrm{PIB}_N = 630\\), mientras \\(\\mathrm{PIB}_R = 2(110)+5(50)=470\\) (+17.5% real).',
      },
      {
        name: 'Deflactor del PIB e inflación anual de producción interna',
        when: 'Para calcular el nivel general de precios domésticos y su tasa anual de variación',
        tex: '$$\\begin{gathered} D_t = 100 \\cdot \\frac{\\mathrm{PIB}_{N,t}}{\\mathrm{PIB}_{R,t}} \\\\[6pt] \\pi_t^{\\text{Def}} = \\frac{D_t - D_{t-1}}{D_{t-1}} \\times 100 \\end{gathered}$$',
        mathLang:
          'En el año base siempre \\(D_0 = 100\\). Para cualquier año \\(t\\) posterior al segundo, divide la diferencia entre \\(D_{t-1}\\), nunca entre 100.',
        example:
          'Con \\(D_{2026} = 134.04\\) y \\(D_{2027} = 155.56\\), la inflación interna en 2027 es \\(\\frac{155.56-134.04}{134.04}\\times 100 = 16.05\\%\\).',
      },
    ],
    combinationNote:
      '<strong>Verificación rápida de examen (FRED &amp; Mankiw Cap. 23):</strong> si ves en FRED que el PIB nominal crece 11% y el PIB real crece 3%, el deflactor creció aproximadamente 8%. Y recuerda el caso de PIB vs. Bienestar: casarte con tu cocinero o pasar horas adicionales trabajando en oficina sube o baja el PIB registrado aunque los servicios físicos reales no cambien igual.',
    pluralNote:
      '<strong>St. Louis Fed (2020) &amp; CORE Macro §3.3–3.4:</strong> el PIB no resta la depreciación ambiental ni capta el trabajo doméstico de cuidados o la economía informal; por eso sirve mejor para medir capacidad productiva que felicidad integral.',
    coreLink: { label: 'CORE 2.0 Macro · §3.2–3.4 y FRED', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'pib-deflactor',
    visual: {
      image: './assets/fig-exam-pib.jpg',
      photoBadge: 'St. Louis Fed · CORE §3.3',
      photoTitle: 'De la cadena productiva al PIB real',
      photoCaption: 'Congelar los precios del año base revela si la expansión económica proviene de mayor producción física o solo de inflación.',
      chart: 'pib-nominal-vs-real',
    },
  },
  {
    blockId: 'E6',
    color: '#fbbf24',
    sessions: 'Jue 5 nov',
    tags: ['Jue 5 nov', 'Mankiw Cap. 24', 'CORE Macro §4.2–4.3 (Ej. 4.1–4.3)', 'Vídeo U4: S. Stantcheva · Banxico Educa (2024b)'],
    title: 'Costo de vida (INPC), sesgos, contraste con Deflactor, salario real y Fisher',
    coreIdea:
      'El <strong>INPC</strong> fija las cantidades de la canasta representativa del consumidor, mientras el Deflactor fija la producción nacional del periodo. Por mantener canasta fija, el INPC tiene 3 sesgos que <strong>sobreestiman</strong> la inflación; y para comparar poder de compra o rendimientos entre años debes deflactar con el INPC y aplicar la <strong>ecuación de Fisher</strong>.',
    points: [
      '<strong>Los 5 pasos del INPC y 3 sesgos (Mankiw Cap. 24):</strong> fijar canasta → hallar precios → costo canasta → elegir base e índice (\\(100\\cdot C_t/C_{\\text{base}}\\)) → tasa \\(\\pi_t\\). Sus tres sesgos —<em>sustitución</em>, <em>nuevos bienes</em> y <em>calidad no medida</em>— provocan que el INPC <strong>sobreestime</strong> el verdadero aumento del costo de vida.',
      '<strong>INPC vs. Deflactor (CORE Ej. 4.1–4.3 &amp; Banxico Educa 2024b):</strong> un alza en gasolina/alimento <em>importado</em> sube el <strong>INPC</strong> pero NO el Deflactor; un alza en maquinaria/tractores <em>nacionales</em> sube el <strong>Deflactor</strong> pero NO el INPC. Además, Banxico separa la inflación en <em>subyacente</em> (tendencia persistente) y <em>no subyacente</em> (agropecuarios y energéticos volátiles).',
      '<strong>El Sr. Índice va a Hollywood, salario real, Fisher y Stantcheva (Vídeo U4):</strong> para traer una cifra de \\(A\\) a pesos de \\(B\\) multiplica por \\(\\mathrm{INPC}_B / \\mathrm{INPC}_A\\). La tasa real exacta es \\(r = \\frac{1+i}{1+\\pi} - 1 \\approx i - \\pi\\): cuando \\(\\pi > i\\) inesperadamente, gana el deudor. <strong>S. Stantcheva</strong> explica que la gente odia la inflación porque siente sus alzas salariales como mérito propio y la inflación como un recorte injusto.',
    ],
    formulaRole: 'INPC de canasta fija, conversión histórica, salario real y Fisher exacto',
    formulaTex: '$$\\mathrm{INPC}_t = 100\\frac{C_t}{C_{\\text{base}}} \\qquad W_{\\text{real}} = \\frac{W_{\\text{nom}}}{\\mathrm{INPC}/100} \\qquad r = \\frac{1+i}{1+\\pi} - 1$$',
    formulas: [
      {
        name: 'Cálculo del INPC (canasta fija) e inflación al consumidor',
        when: 'Para medir el costo de vida con una canasta constante de consumo',
        tex: '$$\\begin{gathered} C_t = \\sum_j Q_{j,0} P_{j,t}, \\qquad \\mathrm{INPC}_t = 100 \\cdot \\frac{C_t}{C_{\\text{base}}} \\\\[6pt] \\pi_t^{\\text{INPC}} = \\frac{\\mathrm{INPC}_t - \\mathrm{INPC}_{t-1}}{\\mathrm{INPC}_{t-1}} \\times 100 \\end{gathered}$$',
        mathLang:
          'Fija las cantidades de consumo base \\(Q_{j,0}\\) y varía los precios corrientes \\(P_{j,t}\\). Al calcular inflación de un año \\(t\\), usa siempre \\(\\mathrm{INPC}_{t-1}\\) en el denominador.',
        example:
          'Canasta de 4 tacos + 2 refrescos: en 2025 cuesta $100 (INPC = 100); en 2026 cuesta $110 (INPC = 110, \\(\\pi=10\\%\\)); en 2027 cuesta $121 → \\(\\pi_{2027} = \\frac{121-110}{110}\\times 100 = 10\\%\\).',
      },
      {
        name: 'Conversión histórica ("El Sr. Índice va a Hollywood") y Salario Real',
        when: 'Para comparar dólares/pesos de distintas épocas o verificar si un aumento salarial ganó poder real',
        tex: '$$\\begin{gathered} \\text{Valor}_{B} = \\text{Valor}_{A} \\cdot \\frac{\\mathrm{INPC}_B}{\\mathrm{INPC}_A} \\\\[6pt] W_{\\text{real}, t} = \\frac{W_{\\text{nom}, t}}{\\mathrm{INPC}_t / 100} \\end{gathered}$$',
        mathLang:
          'Lleva cantidades nominales pasadas al poder adquisitivo del año destino, o deflacta cualquier nómina para expresarla en pesos del año base.',
        example:
          'Un boleto costaba $20 en 1980 (INPC = 10) y hoy cuesta $90 (INPC = 120): el boleto de 1980 equivalía a \\(20 \\times (120/10) = \\$240\\) de hoy (era más caro antes). Si ganas $10,450 con INPC = 110, tu salario real es $9,500.',
      },
      {
        name: 'Ecuación exacta y aproximada de Fisher (tasas real vs. nominal)',
        when: 'Para evaluar el rendimiento real de inversiones, CETES o créditos ante la inflación',
        tex: '$$r = \\frac{1 + i}{1 + \\pi} - 1 \\approx i - \\pi$$',
        mathLang:
          'Divide el rendimiento bruto nominal \\((1+i)\\) entre el crecimiento de precios \\((1+\\pi)\\). Si una inflación inesperada hace \\(r < 0\\), gana el deudor y pierde el acreedor.',
        example:
          'Con tasa nominal \\(i = 15.5\\%\\) e inflación \\(\\pi = 5\\%\\): la tasa real exacta es \\(\\frac{1.155}{1.05} - 1 = 10.0\\%\\) (la aproximación simple daría 10.5%, errando por 0.5 pp).',
      },
    ],
    combinationNote:
      '<strong>Regla de oro para elegir entre Deflactor e INPC en examen:</strong> ¿el bien se produjo <em>en el país</em>? → Deflactor. ¿Lo <em>compran los hogares domésticos</em> para consumir? → INPC. Por eso una computadora importada vendida a familias mueve al INPC pero NO al Deflactor; y un robot industrial hecho en México vendido a fábricas mueve al Deflactor pero NO al INPC.',
    pluralNote:
      '<strong>Banxico Educa (2024b) &amp; S. Stantcheva (Vídeo U4 CORE):</strong> distinguir inflación subyacente vs. no subyacente ayuda al banco central a no sobrerreaccionar a choques temporales de alimentos o energía, mientras que los estudios de Stantcheva revelan por qué la ilusión nominal vuelve políticamente muy impopular la inflación.',
    coreLink: { label: 'CORE 2.0 Macro · §4.2–4.3 y Stantcheva', url: 'https://books.core-econ.org/the-economy/macroeconomics/es/0-3-contents.html' },
    simId: 'inpc-fisher',
    visual: {
      image: './assets/fig-exam-banxico.jpg',
      photoBadge: 'Banxico Educa (2024b) · CORE U4',
      photoTitle: 'Canasta INPC, subyacente y Fisher',
      photoCaption: 'Medir el costo de vida con rigor evita confundir aumentos nominales con ganancia real de poder adquisitivo.',
      chart: 'inpc-vs-deflactor',
    },
  },
];
