/**
 * superlab-microeconomia/content/ejercicios.js
 * Evaluacion escalonada en 3 niveles construida directamente desde tus Tareas y Parciales 2A/2B reales.
 */

export const EVALUACION_MICRO = {
  examMinutes: 120,

  level1: {
    quiz: [
      {
        blockId: 'A',
        prompt: 'Si el país A crece al 2% anual y el país B al 5% anual, según la regla del 70, ¿aproximadamente en cuántos años duplica cada uno su PIB per cápita?',
        options: ['A en 35 años y B en 14 años.', 'A en 70 años y B en 35 años.', 'A en 20 años y B en 10 años.'],
        answer: 0,
        explanation: 'Regla del 70: \\(70 / 2 = 35\\) años para A y \\(70 / 5 = 14\\) años para B. En 70 años A se duplica 2 veces (\\(\\times 4\\)) y B 5 veces (\\(\\times 32\\)). (Tarea 2, P9).',
      },
      {
        blockId: 'B',
        prompt: 'A un precio de $8 se demandan 120 mil unidades y a $10 se demandan 90 mil. Usando el método del punto medio, la demanda en ese tramo es:',
        options: ['Inelástica (\\(|\\varepsilon_d| \\approx 0.78\\)) y el ingreso total sube.', 'Elástica (\\(|\\varepsilon_d| \\approx 1.29\\)) y el ingreso total baja de $960 a $900.', 'Unitaria (\\(|\\varepsilon_d| = 1\\)) y el ingreso total no cambia.'],
        answer: 1,
        explanation: '\\(\\%\\Delta Q = -30/105 = -28.6\\%\\), \\(\\%\\Delta P = 2/9 = 22.2\\% \\Rightarrow |\\varepsilon_d| = 9/7 \\approx 1.29 > 1\\) (elástica). Por eso al subir \\(P\\), \\(IT\\) baja de 960 a 900. (Tarea 3, P1).',
      },
      {
        blockId: 'E',
        prompt: 'Una empresa competitiva tiene \\(CVMe_{\\min} = 15\\) y \\(CMe_{\\min} = 28\\). Si el precio de mercado es \\(P = 20\\), en el corto plazo debe:',
        options: ['Cerrar inmediatamente para no tener pérdidas.', 'Seguir operando porque \\(P = 20 > CVMe_{\\min} = 15\\), cubriendo sus costos variables y parte del costo fijo.', 'Subir su precio a 28 para igualar el costo medio.'],
        answer: 1,
        explanation: 'En competencia perfecta es tomadora de precios y en el corto plazo el costo fijo es hundido: operar con \\(P > CVMe_{\\min}\\) pierde menos que cerrar. (Bloque E, P2d).',
      },
      {
        blockId: 'F',
        prompt: 'Una subasta al mejor postor asigna 100 permisos escasos de forma más eficiente que un sorteo porque:',
        options: ['Garantiza igualdad de oportunidades para comerciantes sin liquidez.', 'Asigna los permisos a quienes tienen mayor disposición a pagar (suponiendo que refleja mayor valoración/productividad y no solo restricción crediticia).', 'Elimina por completo las diferencias de ingreso entre solicitantes.'],
        answer: 1,
        explanation: 'Pregunta conceptual real del Examen Parcial 2A (Sección II): la subasta maximiza el excedente si la DAP mide valor real, pero puede fallar en equidad cuando existen restricciones de liquidez.',
      },
    ],

    vf: [
      {
        blockId: 'D',
        statement: '[Parcial 2A · I.1] Un bien es público cuando lo provee el gobierno. Por eso el transporte público de una ciudad, al ser operado por el Estado, es un bien público.',
        answer: false,
        rubric: '<strong>Falso.</strong> [Criterio indispensable oficial]: "Público" no describe quién opera el bien, sino exclusión y rivalidad. El transporte público cobra pasaje (excluible) y se satura en hora pico (parcialmente rival) → cae en <strong>bienes públicos congestionables</strong> (CORE §10.7), igual que parques o bibliotecas.',
      },
      {
        blockId: 'C',
        statement: '[Parcial 2A · I.2] Si se aplica el mismo impuesto por unidad en dos mercados, la pérdida de eficiencia será mayor en aquel cuyas curvas de oferta y demanda sean más elásticas.',
        answer: true,
        rubric: '<strong>Verdadero.</strong> [Criterio indispensable oficial]: La \\(\\PIE = \\frac{1}{2}t\\Delta Q\\) depende críticamente de la caída de la cantidad (\\(\\Delta Q\\)), no solo del monto de \\(t\\); a mayor elasticidad, mayor contracción en \\(Q\\) y mayor pérdida.',
      },
      {
        blockId: 'C',
        statement: '[Parcial 2A · I.3] Si una asignación de recursos es eficiente en el sentido de Pareto, entonces es justa.',
        answer: false,
        rubric: '<strong>Falso.</strong> [Criterio indispensable oficial]: Eficiencia y equidad son criterios distintos. Una asignación donde una sola persona se queda con todo sigue siendo Pareto-eficiente; elegir entre asignaciones eficientes exige criterios de justicia normativos.',
      },
      {
        blockId: 'D',
        statement: '[Parcial 2B · I.1] Una misma carretera urbana sin casetas de cobro puede analizarse como un bien público cuando circula poco tráfico y como un recurso de acceso abierto cuando está congestionada.',
        answer: true,
        rubric: '<strong>Verdadero.</strong> [Criterio indispensable oficial]: Sin casetas es no excluible en ambos casos y la rivalidad depende del nivel de uso: Periférico fluido (11 a.m.) es no rival → bien público; congestionado (8 a.m.) es rival → recurso de acceso abierto/común.',
      },
      {
        blockId: 'D',
        statement: '[Parcial 2A · I.5] Según el argumento de Coase, una externalidad se resuelve de manera eficiente únicamente si el gobierno asigna el derecho de propiedad a la parte perjudicada.',
        answer: false,
        rubric: '<strong>Falso.</strong> [Criterio indispensable oficial]: Irrelevancia de la asignación para la eficiencia siempre que existan <strong>derechos bien definidos</strong> y <strong>costos de transacción bajos</strong>; la asignación inicial solo define quién paga a quién (distribución).',
      },
      {
        blockId: 'E',
        statement: '[Bloque E · P5d] Si subir el salario mínimo no redujo el empleo, eso prueba por sí solo que los empleadores tenían poder de monopsonio.',
        answer: false,
        rubric: '<strong>Falso.</strong> Aunque es consistente con monopsonio, también podría deberse a un salario mínimo no restrictivo (debajo del equilibrio), demanda muy inelástica, ajuste vía precios/horas o un choque positivo simultáneo de demanda laboral.',
      },
    ],
  },

  level2: {
    problems: [
      {
        blockId: 'C',
        title: '[Examen Parcial 2A · III.1] Mercado de Cuadernos: Impuesto, Cuadre y Elasticidades',
        prompt:
          'En el mercado mensual de cuadernos: \\(Q_d = 600 - 20P\\) y \\(Q_s = -200 + 20P\\) (\\(P\\) en pesos, \\(Q\\) en miles). El gobierno impone un impuesto de \\(t = 6\\) por cuaderno a los vendedores. Calcula: (a) equilibrio inicial \\(P^*, Q^*\\), (b) excedente total libre \\(\\ET_0\\), (c) precio comprador \\(P_c\\), precio vendedor \\(P_v\\) y cantidad \\(Q_t\\), (d) recaudación y \\(\\PIE\\).',
        inputs: [
          { label: '\\(P^*\\) inicial', unit: '$', expected: 20 },
          { label: '\\(Q^*\\) inicial', unit: 'miles', expected: 200 },
          { label: '\\(\\ET_0\\) libre', unit: 'miles $', expected: 2000 },
          { label: '\\(P_c\\) con impuesto', unit: '$', expected: 23 },
          { label: '\\(Q_t\\) con impuesto', unit: 'miles', expected: 140 },
          { label: 'Peso muerto (\\(\\PIE\\))', unit: 'miles $', expected: 180 },
        ],
        hints: [
          'Equilibrio inicial: \\(600 - 20P = -200 + 20P \\Rightarrow 40P = 800\\). Para \\(\\ET_0\\), halla \\(P_{\\max} = 30\\) y \\(P_{\\min} = 10\\).',
          'Con impuesto \\(t = 6\\): \\(600 - 20P_c = -200 + 20(P_c - 6)\\). Las pendientes son iguales, así que la carga se reparte 50/50 ($3 y $3).',
        ],
        solution:
          '<p>(a) \\(40P = 800 \\Rightarrow P^* = 20, Q^* = 200\\). (b) \\(\\EC_0 = \\frac{1}{2}(200)(30-20) = 1000\\), \\(\\EP_0 = \\frac{1}{2}(200)(20-10) = 1000 \\Rightarrow \\ET_0 = 2000\\).</p>' +
          '<p>(c) \\(P_c = 23, P_v = 17, Q_t = 140\\), \\(\\Rec = 6 \\times 140 = 840\\).</p>' +
          '<p>(d) <strong>Verificación por dos caminos:</strong> \\(\\EC_1 = \\frac{1}{2}(140)(7) = 490\\), \\(\\EP_1 = \\frac{1}{2}(140)(7) = 490\\). Suma \\(490 + 490 + 840 = 1820\\), pérdida \\(2000 - 1820 = 180\\). Triángulo: \\(\\PIE = \\frac{1}{2}(6)(200 - 140) = 180\\) ✓.</p>',
      },
      {
        blockId: 'C',
        title: '[Examen Parcial 2A · III.2] Comercio y Arancel en Valdivia (Arroz)',
        prompt:
          'En Valdivia: \\(Q_d = 1000 - 20P\\), \\(Q_s = -200 + 20P\\). Precio mundial \\(P_w = 14\\). Luego el gobierno aplica un arancel de \\(\\tau = 4\\) por kg. Calcula: (a) precio de autarquía \\(P_{\\text{aut}}\\), (b) importaciones con libre comercio, (c) importaciones con arancel, (d) recaudación arancelaria y (e) \\(\\PIE\\) total del arancel.',
        inputs: [
          { label: '\\(P_{\\text{aut}}\\)', unit: '$/kg', expected: 30 },
          { label: 'Importaciones libres', unit: 'miles t', expected: 640 },
          { label: 'Importaciones con \\(\\tau=4\\)', unit: 'miles t', expected: 480 },
          { label: 'Recaudación arancel', unit: 'miles $', expected: 1920 },
          { label: '\\(\\PIE\\) del arancel', unit: 'miles $', expected: 320 },
        ],
        hints: [
          'Autarquía: \\(1000 - 20P = -200 + 20P \\Rightarrow P_{\\text{aut}} = 30 > P_w = 14\\) (importa). Evalúa \\(Q_d(14) - Q_s(14)\\).',
          'Con arancel \\(\\tau = 4\\), el precio interno sube a \\(P = 18\\): \\(Q_d(18) = 640, Q_s(18) = 160\\). Los dos triángulos miden \\(\\frac{1}{2}(4)(160-80) + \\frac{1}{2}(4)(720-640)\\).',
        ],
        solution:
          '<p>(a) \\(P_{\\text{aut}} = 30, Q_{\\text{aut}} = 400\\). (b) Con \\(P_w = 14\\): \\(Q_d = 720, Q_s = 80 \\Rightarrow M_0 = 640\\).</p>' +
          '<p>(c) Con \\(P = 18\\): \\(Q_d = 640, Q_s = 160 \\Rightarrow M_1 = 480\\). (d) \\(\\Rec = 4 \\times 480 = 1920\\).</p>' +
          '<p>(e) Sobreproducción: \\(\\frac{1}{2}(4)(80) = 160\\); subconsumo: \\(\\frac{1}{2}(4)(80) = 160 \\Rightarrow \\PIE = 320\\).</p>',
      },
      {
        blockId: 'E',
        title: '[Bloque E · P3] Monopolio de Autobuses y Margen de Lerner',
        prompt:
          'Única empresa de autobuses con demanda \\(P = 90 - 2Q\\), \\(CMg = 10\\) constante y \\(CF = 200\\). Calcula: (a) cantidad de monopolio \\(Q_m\\), (b) precio de monopolio \\(P_m\\), (c) beneficio \\(\\pi_m\\), (d) cantidad competitiva \\(Q_c\\) y (e) pérdida irrecuperable \\(\\PIE\\).',
        inputs: [
          { label: '\\(Q_m\\) monopolio', unit: 'cientos', expected: 20 },
          { label: '\\(P_m\\) monopolio', unit: '$', expected: 50 },
          { label: 'Beneficio \\(\\pi_m\\)', unit: 'cientos $', expected: 600 },
          { label: '\\(Q_c\\) competencia', unit: 'cientos', expected: 40 },
          { label: '\\(\\PIE\\) monopolio', unit: 'cientos $', expected: 400 },
        ],
        hints: [
          'Ingreso marginal: \\(IMg = 90 - 4Q\\). Iguala \\(IMg = CMg = 10\\) para hallar \\(Q_m\\), y evalúa \\(P_m\\) en la <em>demanda</em>.',
          'Beneficio \\(\\pi = (P_m - CMg)Q_m - CF\\). Competencia: \\(90 - 2Q = 10\\).',
        ],
        solution:
          '<p>\\(90 - 4Q = 10 \\Rightarrow Q_m = 20\\), \\(P_m = 90 - 40 = 50\\). Beneficio: \\((50 - 10)(20) - 200 = 600\\).</p>' +
          '<p>Competencia: \\(Q_c = 40, P_c = 10\\). \\(\\PIE = \\frac{1}{2}(50 - 10)(40 - 20) = 400\\). Margen de Lerner: \\((50-10)/50 = 0.8 = 1/1.25\\) ✓.</p>',
      },
      {
        blockId: 'C',
        title: '[Examen Parcial 2B · III.1] Cemento: Carga Asimétrica (2:1), Excedentes y PIE',
        prompt:
          'Mercado de bultos de cemento: \\(Q_d = 800 - 10P\\) y \\(Q_s = -400 + 20P\\) (\\(Q\\) en miles). El gobierno fija un impuesto de \\(t = 9\\) por bulto a los vendedores. Calcula: (a) equilibrio libre \\(P^*, Q^*\\), (b) precio comprador \\(P_c\\), (c) precio vendedor \\(P_v\\), (d) recaudación fiscal y (e) pérdida irrecuperable de eficiencia \\(\\PIE\\).',
        inputs: [
          { label: '\\(P^*\\) inicial', unit: '$', expected: 40 },
          { label: '\\(P_c\\) comprador', unit: '$', expected: 46 },
          { label: '\\(P_v\\) vendedor', unit: '$', expected: 37 },
          { label: 'Recaudación fiscal', unit: 'miles $', expected: 3060 },
          { label: 'Peso muerto (\\(\\PIE\\))', unit: 'miles $', expected: 270 },
        ],
        hints: [
          'Inicial: \\(800 - 10P = -400 + 20P \\Rightarrow 30P = 1200 \\Rightarrow P^* = 40, Q^* = 400\\) (con \\(|\\varepsilon_d|=1\\) y \\(\\varepsilon_s=2\\), por eso compradores pagan 2/3 de \\(t\\)).',
          'Con \\(t = 9\\): \\(800 - 10P_c = -400 + 20(P_c - 9) \\Rightarrow Q_t = 340\\).',
        ],
        solution:
          '<p>(a) \\(P^* = 40, Q^* = 400\\) (\\(\\ET_0 = 8,000 + 4,000 = 12,000\\)). (b)–(c) \\(P_c = 46, P_v = 37, Q_t = 340\\): compradores absorben $6 y vendedores $3 (razón 2:1 exactamente inversa a \\(|\\varepsilon_d|=1\\) vs. \\(\\varepsilon_s=2\\)). (d) \\(\\Rec = 9\\times 340 = 3,060\\). (e) \\(\\PIE = \\frac{1}{2}(9)(400-340) = 270\\) ✓.</p>',
      },
    ],
  },

  level3: {
    examBankMinutes: 45,
    examBank: [
      {
        blockId: 'A',
        kind: 'Teoría pura',
        prompt: 'Si el país Norte produce máximo 240 t de maíz o 60 t de café, y el país Sur produce máximo 150 t de maíz o 50 t de café, ¿quién tiene ventaja comparativa en café?',
        options: [
          'Norte, porque tiene mayor producción absoluta en ambos bienes.',
          'Sur, porque su costo de oportunidad de 1 t de café es 3 t de maíz frente a 4 t en Norte.',
          'Ninguno, porque sus FPP son lineales.',
        ],
        answer: 1,
        explanation: 'En Norte \\(\\mathrm{CO}(\\text{café}) = 240/60 = 4\\); en Sur \\(150/50 = 3\\). Menor costo de oportunidad = ventaja comparativa (Sur en café, Norte en maíz).',
      },
      {
        blockId: 'A',
        type: 'num',
        prompt: 'Según la Regla del 70, si el ingreso per cápita de un país crece a una tasa constante del \\(3.5\\%\\) anual, ¿en cuántos años aproximados se duplica?',
        inputLabel: 'Años para duplicar',
        unit: 'años',
        expected: 20,
        placeholder: '20',
        explanation: 'Regla del 70: \\(70 / 3.5 = 20\\) años.',
      },
      {
        blockId: 'B',
        kind: 'Trampa clásica',
        prompt: 'Una helada destruye parte de la cosecha de aguacate y su precio sube 40%. Como resultado, las familias compran menos aguacate. En el modelo de oferta y demanda esto se representa como:',
        options: [
          'Desplazamiento de la oferta a la izquierda y movimiento ascendente a lo largo de la curva de demanda.',
          'Desplazamiento de la oferta a la izquierda y desplazamiento de la demanda a la izquierda.',
          'Movimiento hacia arriba a lo largo de la oferta y desplazamiento de la demanda.',
        ],
        answer: 0,
        explanation: 'La helada desplaza la oferta (\\(O\\) ←); la menor compra responde al nuevo precio del propio bien, por lo que es un <em>movimiento</em> sobre la demanda fija.',
      },
      {
        blockId: 'B',
        type: 'num',
        prompt: 'En un mercado con \\(Q_d = 200 - 4P\\) y \\(Q_s = 20 + 2P\\), calcula el precio de equilibrio \\(P^*\\).',
        inputLabel: 'Precio de equilibrio P*',
        unit: '$',
        expected: 30,
        placeholder: '30',
        explanation: 'Igualando \\(200 - 4P = 20 + 2P \\Rightarrow 6P = 180 \\Rightarrow P^* = 30\\) (con \\(Q^* = 80\\)).',
      },
      {
        blockId: 'B',
        type: 'num',
        prompt: 'Dada la demanda \\(Q_d = 120 - 3P\\), calcula el valor absoluto de la elasticidad precio puntual \\(|\\varepsilon_d|\\) cuando \\(P = 20\\).',
        inputLabel: 'Elasticidad |εd|',
        unit: 'adim.',
        expected: 1,
        absTol: 0.05,
        placeholder: '1.0',
        explanation: 'En \\(P = 20\\), \\(Q = 120 - 60 = 60\\). Entonces \\(|\\varepsilon_d| = |dQ/dP| \\cdot (P/Q) = 3 \\cdot (20/60) = 1.0\\) (elasticidad unitaria).',
      },
      {
        blockId: 'B',
        kind: 'Aplicación real',
        prompt: 'Si la demanda de insulina es casi vertical (\\(|\\varepsilon_d| \\approx 0.1\\)) y la oferta es elástica (\\(\\varepsilon_s = 1.9\\)), ¿qué porcentaje de un impuesto unitario de $20 recaerá económicamente sobre los compradores?',
        options: [
          '5%, porque el impuesto se cobra legalmente al laboratorio.',
          '50%, porque siempre se reparte por mitades.',
          '95%, porque la fracción es \\(\\varepsilon_s / (\\varepsilon_s + |\\varepsilon_d|) = 1.9 / 2.0\\).',
        ],
        answer: 2,
        explanation: 'La incidencia económica depende exclusivamente de elasticidades relativas, nunca de la incidencia legal: el lado más inelástico paga \\(1.9/2.0 = 95\\%\\).',
      },
      {
        blockId: 'B',
        kind: 'Controles de precios',
        prompt: 'En un mercado competitivo cuyo equilibrio es \\(P^* = 45\\), el gobierno decreta un precio máximo (techo) de \\(P_{\\max} = 60\\). El efecto inmediato sobre el mercado es:',
        options: [
          'Escasez severa y filas de racionamiento.',
          'Excedente de oferta sin vender.',
          'Ningún efecto, porque el techo está por encima del equilibrio (no es restrictivo).',
        ],
        answer: 2,
        explanation: 'Un techo de precio solo altera el mercado cuando se fija estrictamente por debajo de \\(P^*\\).',
      },
      {
        blockId: 'C',
        type: 'num',
        prompt: 'Un impuesto unitario de \\(t = 8\\) reduce la cantidad intercambiada de \\(Q^* = 100\\) a \\(Q_t = 75\\). Calcula la pérdida irrecuperable de eficiencia (\\(\\PIE\\)).',
        inputLabel: 'Peso muerto (PIE)',
        unit: '$',
        expected: 100,
        placeholder: '100',
        explanation: '\\(\\PIE = \\frac{1}{2} t (Q^* - Q_t) = \\frac{1}{2}(8)(100 - 75) = 4 \\times 25 = 100\\).',
      },
      {
        blockId: 'C',
        kind: 'Teoría fiscal',
        prompt: 'Si un gobierno triplica un impuesto unitario en un mercado lineal (pasa de \\(t\\) a \\(3t\\)), ¿por cuánto se multiplica la pérdida irrecuperable de eficiencia (\\(\\PIE\\))?',
        options: [
          'Se multiplica por 3 (crecimiento lineal).',
          'Se multiplica por 9 (crecimiento cuadrático: \\(\\PIE \\propto t^2\\)).',
          'Permanece constante porque las pendientes no cambian.',
        ],
        answer: 1,
        explanation: 'Al triplicar \\(t\\), tanto la altura del triángulo (\\(t\\)) como su base (\\(\\Delta Q\\)) se triplican: el área crece \\(3 \\times 3 = 9\\) veces.',
      },
      {
        blockId: 'C',
        type: 'num',
        prompt: 'País pequeño con \\(P_w = 20\\) e importaciones libres de 100 u. Un arancel \\(\\tau = 6\\) sube la producción doméstica en 15 u y reduce el consumo doméstico en 25 u. ¿Cuál es la recaudación fiscal del arancel?',
        inputLabel: 'Recaudación fiscal',
        unit: '$',
        expected: 360,
        placeholder: '360',
        explanation: 'Las importaciones caen en \\(15 + 25 = 40\\) u, quedando en \\(M_1 = 100 - 40 = 60\\) u. Recaudación \\(= 6 \\times 60 = 360\\).',
      },
      {
        blockId: 'C',
        kind: 'Comercio exterior',
        prompt: 'Si al abrirse al comercio internacional un país pequeño observa que \\(P_w > P_{\\text{autarquía}}\\), entonces:',
        options: [
          'El país se vuelve exportador, ganan los productores locales, pierden los consumidores locales y sube el excedente total.',
          'El país se vuelve importador y cae el excedente total.',
          'Ganan los consumidores locales y pierden los productores locales.',
        ],
        answer: 0,
        explanation: 'Con \\(P_w > P_{\\text{aut}}\\), el precio interno sube al precio mundial: el país exporta el excedente y la ganancia del productor supera la pérdida del consumidor.',
      },
      {
        blockId: 'D',
        kind: 'Sector público',
        prompt: 'Un acuífero subterráneo del que cualquier agricultor puede bombear agua sin permiso, reduciendo el agua disponible para sus vecinos, es económicamente un:',
        options: [
          'Bien público puro (no excluible y no rival).',
          'Recurso común (no excluible y rival), propenso a sobreexplotación.',
          'Bien club (excluible y no rival).',
        ],
        answer: 1,
        explanation: 'Es no excluible (nadie impide el bombeo) pero rival (cada litro extraído reduce lo disponible para otros): un recurso común clásico (Ostrom).',
      },
      {
        blockId: 'D',
        type: 'num',
        prompt: 'En un mercado con \\(P_d = 100 - Q\\) y costo privado \\(CMg_P = 20 + Q\\), existe una externalidad negativa de \\(e = 12\\) por unidad. ¿Cuál es la cantidad socialmente óptima \\(Q_{\\text{opt}}\\)?',
        inputLabel: 'Cantidad óptima Q_opt',
        unit: 'unidades',
        expected: 34,
        placeholder: '34',
        explanation: '\\(CMg_S = 20 + 12 + Q = 32 + Q\\). Igualando \\(100 - Q = 32 + Q \\Rightarrow 2Q = 68 \\Rightarrow Q_{\\text{opt}} = 34\\) (vs. \\(Q_m = 40\\)).',
      },
      {
        blockId: 'D',
        kind: 'Teorema de Coase',
        prompt: '¿Por qué suele fallar una solución puramente coasiana (negociación privada sin gobierno) frente a la contaminación del aire en la Ciudad de México?',
        options: [
          'Porque los derechos de propiedad siempre deben darse a las fábricas.',
          'Porque con millones de afectados los costos de transacción y el problema del polizón impiden negociar un acuerdo privado.',
          'Porque la contaminación del aire no es una externalidad negativa.',
        ],
        answer: 1,
        explanation: 'Coase requiere costos de transacción muy bajos; cuando hay miles o millones de partes involucradas, coordinar la negociación resulta inviable.',
      },
      {
        blockId: 'E',
        kind: 'Costos y cierre',
        prompt: 'En competencia perfecta de corto plazo, una firma con \\(CVMe_{\\min} = 18\\) y \\(CMe_{\\min} = 30\\) enfrenta un precio de mercado \\(P = 15\\). Su decisión óptima en el corto plazo es:',
        options: [
          'Seguir produciendo donde \\(P = CMg\\) para pagar parte del costo fijo.',
          'Cerrar temporalmente (\\(Q = 0\\)), porque ni siquiera cubre su costo variable por unidad.',
          'Subir su precio individual a $30.',
        ],
        answer: 1,
        explanation: 'Si \\(P < CVMe_{\\min}\\), cada unidad producida añade pérdida operativa encima del costo fijo hundido; cerrar minimiza las pérdidas.',
      },
      {
        blockId: 'E',
        type: 'num',
        prompt: 'Un monopolista enfrenta demanda \\(P = 100 - 2Q\\) y tiene costo marginal constante \\(CMg = 20\\). Calcula el precio de monopolio \\(P_m\\).',
        inputLabel: 'Precio de monopolio Pm',
        unit: '$',
        expected: 60,
        placeholder: '60',
        explanation: '\\(IMg = 100 - 4Q = 20 \\Rightarrow Q_m = 20\\). Evaluando en la demanda: \\(P_m = 100 - 2(20) = 60\\).',
      },
      {
        blockId: 'E',
        type: 'num',
        prompt: 'En una industria hay 4 empresas con cuotas de mercado de 40%, 30%, 20% y 10%. Calcula el Índice Herfindahl-Hirschman (IHH).',
        inputLabel: 'Índice IHH',
        unit: 'puntos',
        expected: 3000,
        placeholder: '3000',
        explanation: '\\(\\mathrm{IHH} = 40^2 + 30^2 + 20^2 + 10^2 = 1600 + 900 + 400 + 100 = 3,000\\) (altamente concentrado).',
      },
      {
        blockId: 'E',
        kind: 'Poder de mercado',
        prompt: 'Según el índice de Lerner \\(L = (P_m - CMg)/P_m = 1/|\\varepsilon_d|\\), ¿por qué un monopolista maximizador de beneficios NUNCA opera en el tramo inelástico de la demanda (\\(|\\varepsilon_d| < 1\\))?',
        options: [
          'Porque en el tramo inelástico el ingreso marginal es negativo: reducir Q subiría el ingreso total y además ahorraría costos.',
          'Porque en el tramo inelástico el costo marginal es siempre infinito.',
          'Porque las leyes antimonopolio lo prohíben.',
        ],
        answer: 0,
        explanation: 'Con \\(|\\varepsilon_d| < 1\\), \\(IMg < 0\\). Como \\(CMg \\ge 0\\), nunca puede cumplirse \\(IMg = CMg\\) en ese tramo.',
      },
      {
        blockId: 'F',
        type: 'num',
        prompt: 'En una curva de Lorenz, el área entre la diagonal de igualdad perfecta y la curva es \\(A = 0.21\\). ¿Cuánto vale el coeficiente de Gini \\(G\\)?',
        inputLabel: 'Coeficiente de Gini',
        unit: '(0 a 1)',
        expected: 0.42,
        absTol: 0.01,
        placeholder: '0.42',
        explanation: 'Como el triángulo inferior tiene área \\(A + B = 0.5\\), \\(G = A / 0.5 = 2A = 2(0.21) = 0.42\\).',
      },
      {
        blockId: 'F',
        kind: 'Distribución y justicia',
        prompt: 'Según el criterio <em>maximin</em> de John Rawls (velo de la ignorancia), una política económica que aumenta la desigualdad solo es justa si:',
        options: [
          'Maximiza el PIB promedio sin importar qué pase con el decil más pobre.',
          'Mejora la situación absoluta de la persona o grupo menos aventajado de la sociedad.',
          'Logra un coeficiente de Gini exactamente igual a cero.',
        ],
        answer: 1,
        explanation: 'Rawls propone maximizar el bienestar del miembro en la peor posición (criterio maximin), permitiendo desigualdades únicamente si benefician al menos aventajado.',
      },
    ],

    integration: {
      blockId: 'D',
      title: '[Examen Parcial 2A · Sección IV (20 pts)] Las Ladrilleras de San Mateo',
      prompt:
        'Mercado mensual de ladrillo: \\(Q_d = 600 - 10P\\), \\(Q_s = -100 + 10P\\). Cada millar causa un costo externo de salud de \\(e = 10\\) pesos. Calcula: (a) equilibrio de mercado \\(P_m, Q_m\\), (b) cantidad socialmente óptima \\(Q_{\\text{opt}}\\), (c) impuesto pigouviano óptimo \\(t^*\\), (d) recaudación fiscal con \\(t^*\\), y (e) pérdida de eficiencia de la externalidad sin política.',
      inputs: [
        { label: '\\(P_m\\) mercado libre', unit: '$', expected: 35 },
        { label: '\\(Q_m\\) mercado libre', unit: 'millares', expected: 250 },
        { label: '\\(Q_{\\text{opt}}\\) social', unit: 'millares', expected: 200 },
        { label: 'Impuesto \\(t^*\\)', unit: '$', expected: 10 },
        { label: 'Recaudación con \\(t^*\\)', unit: '$', expected: 2000 },
        { label: 'Pérdida sin política', unit: '$', expected: 250 },
      ],
      hints: [
        'Demanda inversa: \\(P = 60 - 0.1Q\\). Costo privado marginal: \\(CMg_P = 10 + 0.1Q\\). Costo social marginal: \\(CMg_S = 20 + 0.1Q\\).',
        'Equilibrio privado: \\(60 - 0.1Q = 10 + 0.1Q \\Rightarrow Q_m = 250\\). Óptimo social: \\(60 - 0.1Q = 20 + 0.1Q \\Rightarrow Q_{\\text{opt}} = 200\\). Triángulo de pérdida: \\(\\frac{1}{2}(e)(Q_m - Q_{\\text{opt}})\\).',
      ],
      solution:
        '<p>(a) \\(600 - 10P = -100 + 10P \\Rightarrow P_m = 35, Q_m = 250\\).</p>' +
        '<p>(b) \\(CMg_S = 20 + 0.1Q = 60 - 0.1Q \\Rightarrow Q_{\\text{opt}} = 200\\).</p>' +
        '<p>(c) \\(t^* = e = 10\\): \\(P_c = 40, P_v = 30\\), \\(\\Rec = 10 \\times 200 = 2000\\).</p>' +
        '<p>(d) Pérdida sin política = \\(\\frac{1}{2}(10)(250 - 200) = 250\\). A diferencia del problema III.1 (donde el mercado era eficiente y el impuesto creaba \\(\\PIE\\)), aquí el impuesto <em>elimina</em> la sobreproducción. Según Coase podrían negociar solo con costos de transacción cercanos a cero, lo cual falla al haber cientos de vecinos afectados (problema del polizón).</p>',
    },

    essay: {
      blockId: 'E',
      title: '[Bloque E · P8] Cártel de Gas LP en México: ¿Precios máximos o política de competencia?',
      prompt:
        'En 2022 la COFECE multó con más de $2,400 millones a un cártel de gas LP (daño estimado: $13,392 millones), mientras el gobierno aplicó precios máximos semanales. Frente a un mercado con historial de colusión, ¿es mejor fijar precios máximos o sancionar y promover la entrada de competidores?',
      criteria: [
        '(i) Identificar quiénes ganan y quiénes pierden con cada opción, en el corto y en el largo plazo.',
        '(ii) Presentar el mejor argumento a favor de precios máximos y el mejor argumento a favor de política de competencia (steelmanning).',
        '(iii) Integrar teoría de controles de precios (Bloque B) con monopolio/colusión y barreras de entrada (Bloque E).',
        '(iv) Especificar qué evidencia empírica concreta (márgenes, desabasto, entrada de distribuidores) te haría cambiar de postura.',
      ],
      modelGuide:
        '<ul>' +
        '<li><strong>Corto vs. largo plazo:</strong> Un techo bien calibrado por encima de \\(CMg\\) puede aliviar de inmediato a hogares de menores ingresos (demanda inelástica) y quitar rentas monopólicas; pero sostenido a la baja genera subinversión, menor seguridad en cilindros y bloquea la entrada de nuevos competidores.</li>' +
        '<li><strong>Política de competencia:</strong> Multas disuasivas, inhabilitaciones y eliminación de barreras locales atacan la raíz del poder de mercado sin distorsionar señales de precio, aunque tardan años en litigios.</li>' +
        '<li><strong>Evidencia decisiva:</strong> Brecha entre precio final y referencia internacional (Mont Belvieu), evolución del IHH por región, tasa de nuevos permisos de distribución y reportes de escasez/cilindros incompletos.</li>' +
        '</ul>',
    },
  },
};
