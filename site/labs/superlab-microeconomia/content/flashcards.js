/**
 * superlab-microeconomia/content/flashcards.js
 * 18 Flashcards de recuperacion activa (Active Retrieval) codificadas por bloque A-F.
 */

export const FLASHCARDS_MICRO = [
  // Bloque A
  {
    id: 'fc-a1',
    blockId: 'A',
    tag: 'Escalas y Palo de Hockey',
    front: '¿Por qué en economía graficamos series de PIB per cápita de muy largo plazo en <strong>escala logarítmica</strong> y cómo se lee su pendiente?',
    back: 'Porque en escala logarítmica, una <strong>tasa de crecimiento porcentual constante</strong> aparece como una <strong>línea recta</strong>: cuanto más empinada la recta, mayor la tasa de crecimiento anual.',
    trap: 'En escala lineal el crecimiento reciente siempre parece más rápido solo porque la base es mayor.',
  },
  {
    id: 'fc-a2',
    blockId: 'A',
    tag: 'FPP',
    front: '¿Qué supuesto distingue una FPP <strong>recta</strong> de una FPP <strong>cóncava hacia el origen</strong>?',
    back: 'La FPP recta supone <strong>costo de oportunidad constante</strong> (recursos perfectamente sustituibles); la cóncava supone <strong>costo de oportunidad creciente</strong> (recursos especializados).',
    trap: 'Un punto dentro de la FPP es ineficiente; uno fuera es inalcanzable sin comercio ni crecimiento.',
  },
  {
    id: 'fc-a3',
    blockId: 'A',
    tag: 'Ventaja Comparativa',
    front: 'Si un país tiene <strong>ventaja absoluta</strong> en ambos bienes, ¿puede ganar comerciando? ¿Cuál es el rango de precios beneficioso?',
    back: '<strong>Sí.</strong> La especialización depende de la <strong>ventaja comparativa</strong> (menor costo de oportunidad). Ambos ganan si el precio \\(P_X\\) queda estrictamente entre ambos costos de oportunidad: \\(\\mathrm{CO}_A(X) < P_X < \\mathrm{CO}_B(X)\\).',
    trap: 'Es matemáticamente imposible tener menor costo de oportunidad en ambos bienes a la vez (son recíprocos).',
  },
  // Bloque B
  {
    id: 'fc-b1',
    blockId: 'B',
    tag: 'Trampa #1 del curso',
    front: 'Sube el precio de la gasolina y los conductores compran menos gasolina. ¿Es <em>movimiento</em> o <em>desplazamiento</em>? ¿Y qué pasa en el mercado de camionetas SUV?',
    back: 'En <strong>gasolina</strong>: <strong>movimiento a lo largo</strong> de la curva de demanda (baja la cantidad demandada). En <strong>camionetas SUV</strong> (bien complementario): <strong>desplazamiento a la izquierda</strong> de la demanda.',
    trap: 'Nunca digas que el precio del propio bien "desplaza" su curva.',
  },
  {
    id: 'fc-b2',
    blockId: 'B',
    tag: 'Elasticidad e Ingreso Total',
    front: '¿Por qué una buena cosecha puede <strong>reducir</strong> el ingreso total (\\(IT = P \\cdot Q\\)) de los agricultores?',
    back: 'Porque la demanda de alimentos básicos es <strong>inelástica</strong> (\\(|\\varepsilon_d| < 1\\)): la oferta se desplaza a la derecha, el precio cae en un porcentaje <em>mayor</em> que el aumento en cantidad, así que \\(IT\\) baja.',
    trap: 'Pendiente \\(\\neq\\) elasticidad: en una demanda lineal, la elasticidad cambia a lo largo de toda la recta.',
  },
  {
    id: 'fc-b3',
    blockId: 'B',
    tag: 'Incidencia Fiscal',
    front: '¿De qué depende la fracción de un impuesto unitario \\(t\\) que pagan los compradores y qué fórmula exacta la da?',
    back: 'Depende únicamente de las elasticidades relativas, NO de a quién se cobre legalmente: \\(\\frac{\\Delta P_c}{t} = \\frac{\\varepsilon_s}{\\varepsilon_s + |\\varepsilon_d|}\\). Paga más el lado <strong>más inelástico</strong>.',
    trap: 'Si la oferta es más elástica que la demanda, pagan más los compradores (los vendedores "escapan").',
  },
  // Bloque C
  {
    id: 'fc-c1',
    blockId: 'C',
    tag: 'Eficiencia vs. Equidad',
    front: 'Si una asignación es <strong>eficiente en el sentido de Pareto</strong>, ¿significa que es justa?',
    back: '<strong>Falso.</strong> Que nadie pueda mejorar sin empeorar a otro es compatible con desigualdad extrema (que una sola persona posea todo es Pareto-eficiente). La equidad es un criterio normativo separado.',
    trap: 'Pregunta literal del Examen Parcial 2A (I.3) y 2B (I.3).',
  },
  {
    id: 'fc-c2',
    blockId: 'C',
    tag: 'Peso Muerto y Laffer',
    front: '¿Cómo cambia la Pérdida Irrecuperable de Eficiencia (\\(\\PIE\\)) si el gobierno duplica el impuesto \\(t\\)? ¿Y qué pasa con la recaudación?',
    back: 'La \\(\\PIE\\) se <strong>cuadruplica</strong> porque crece proporcionalmente a \\(t^2\\) (duplica base y altura del triángulo). La recaudación primero sube y luego puede <strong>bajar</strong> (Curva de Laffer).',
    trap: 'Con demanda perfectamente inelástica, \\(Q_t = Q^*\\) y \\(\\PIE = 0\\) (Parcial 2B, I.2).',
  },
  {
    id: 'fc-c3',
    blockId: 'C',
    tag: 'Comercio y Aranceles',
    front: '¿Cuáles son los <strong>dos triángulos de pérdida</strong> que genera un arancel \\(\\tau\\) en un país pequeño importador?',
    back: '1) <strong>Sobreproducción doméstica ineficiente</strong> (producir localmente a mayor costo que \\(P_w\\)) y 2) <strong>Subconsumo</strong> (expulsar compradores dispuestos a pagar más que \\(P_w\\)).',
    trap: 'El arancel sí beneficia a productores nacionales y recauda, pero el bienestar total del país cae (Parcial 2A, I.6).',
  },
  // Bloque D
  {
    id: 'fc-d1',
    blockId: 'D',
    tag: 'Impuesto Pigouviano',
    front: '¿Por qué un impuesto pigouviano óptimo (\\(t = e\\)) <strong>aumenta</strong> el bienestar social, y por qué NO es automáticamente una mejora de Pareto?',
    back: 'Aumenta el bienestar social porque elimina unidades cuyo costo social superaba su valor. No es mejora de Pareto automática porque consumidores y productores pierden excedente salvo que se les compense con la recaudación.',
    trap: 'Pregunta de Tarea 5 P2(e) y Parcial 2B I.5: su propósito es corregir la cantidad, NO maximizar recaudación.',
  },
  {
    id: 'fc-d2',
    blockId: 'D',
    tag: 'Teorema de Coase',
    front: '¿Exige el Teorema de Coase dar el derecho de propiedad a la parte perjudicada para alcanzar eficiencia?',
    back: '<strong>Falso.</strong> Con costos de transacción cero, se alcanza el resultado eficiente sin importar quién tenga el derecho (solo cambia quién paga a quién). Falla en la práctica cuando hay <strong>altos costos de transacción</strong> o muchos afectados.',
    trap: 'Pregunta literal del Examen Parcial 2A (I.5).',
  },
  {
    id: 'fc-d3',
    blockId: 'D',
    tag: 'Bienes Públicos y Ostrom',
    front: '¿Un servicio operado por el gobierno (como el Metrobús en hora pico) es un <strong>bien público</strong>?',
    back: '<strong>Falso.</strong> Un bien público se define por ser <strong>no excluible y no rival</strong> (ej. alerta sísmica), no por quién lo provee. El Metrobús en hora pico es excluible (se paga pasaje) y rival (se congestiona).',
    trap: 'Una carretera sin peaje puede ser bien público vacía y <em>recurso común</em> congestionada (Parcial 2B, I.1).',
  },
  // Bloque E
  {
    id: 'fc-e1',
    blockId: 'E',
    tag: 'Costos y Cierre CP',
    front: '¿Si el costo marginal (\\(CMg\\)) está subiendo, el costo medio (\\(CMe\\)) también debe subir? ¿Cuándo cierra una empresa competitiva en el corto plazo?',
    back: '<strong>Falso:</strong> el \\(CMe\\) solo sube cuando \\(CMg > CMe\\) (lo corta en su mínimo). En corto plazo la firma cierra solo si \\(P < CVMe_{\\min}\\) (porque el costo fijo es hundido); en largo plazo sale si \\(P < CMe_{\\min}\\).',
    trap: 'Pregunta literal de Bloque E Tarea P1(d) y P2(d).',
  },
  {
    id: 'fc-e2',
    blockId: 'E',
    tag: 'Monopolio y Lerner',
    front: '¿Por qué un monopolista nunca produce en el tramo <strong>inelástico</strong> de su curva de demanda y cuál es la regla del margen de Lerner?',
    back: 'Porque en el tramo inelástico \\(IMg < 0\\): reducir cantidad subiría ingreso y bajaría costo. En el óptimo (\\(IMg = CMg\\)): \\(\\frac{P - CMg}{P} = \\frac{1}{|\\varepsilon_d|}\\), lo cual exige \\(|\\varepsilon_d| > 1\\).',
    trap: 'Para demanda lineal \\(P = a - bQ\\), el ingreso marginal tiene doble pendiente: \\(IMg = a - 2bQ\\).',
  },
  {
    id: 'fc-e3',
    blockId: 'E',
    tag: 'Monopsonio e IHH',
    front: '¿Por qué un salario mínimo moderado puede <strong>aumentar</strong> el empleo bajo monopsonio, y cómo se calcula el Índice de Herfindahl-Hirschman (IHH)?',
    back: 'En monopsonio, \\(CMg_L > w\\); un salario mínimo entre \\(w_m\\) y \\(w_{\\text{comp}}\\) vuelve plano el costo marginal hasta ese empleo, incentivando contratar más. \\(\\mathrm{IHH} = \\sum s_i^2\\) (de 0 a 10,000; > 1,800 es altamente concentrado).',
    trap: 'Que subir el salario mínimo no baje el empleo es compatible con monopsonio, pero por sí solo no lo prueba sin controlar otros factores (Bloque E P5d).',
  },
  // Bloque F
  {
    id: 'fc-f1',
    blockId: 'F',
    tag: 'Lorenz y Gini',
    front: '¿Qué mide el <strong>coeficiente de Gini</strong> sobre la curva de Lorenz y qué valores extremos toma?',
    back: 'Mide el grado de desigualdad como \\(G = \\frac{A}{A+B}\\), donde \\(A\\) es el área entre la diagonal de igualdad perfecta y la curva de Lorenz. \\(G = 0\\) es igualdad absoluta y \\(G = 1\\) concentración total.',
    trap: 'Dos curvas de Lorenz que se cruzan pueden tener el mismo Gini pero distribuciones distintas en los extremos.',
  },
  {
    id: 'fc-f2',
    blockId: 'F',
    tag: 'Rawls vs. Utilitarismo',
    front: '¿Según el criterio <strong>maximin de John Rawls</strong>, la sociedad debe igualar todos los ingresos por completo?',
    back: '<strong>Falso.</strong> Rawls propone maximizar el bienestar del miembro <strong>peor situado</strong>: acepta desigualdades si generan incentivos productivos que mejoran la situación de quien está peor.',
    trap: 'Criterio clásico de examen en Bloque F.',
  },
  {
    id: 'fc-f3',
    blockId: 'F',
    tag: 'Pobreza CONEVAL',
    front: '¿Por qué México mide la pobreza de manera <strong>multidimensional</strong> (CONEVAL) en lugar de usar solo una línea de ingreso?',
    back: 'Porque combina el <strong>bienestar económico</strong> (ingreso respecto a líneas de pobreza) con <strong>6 derechos sociales</strong> (educación, salud, seguridad social, vivienda, servicios básicos y alimentación).',
    trap: 'Un hogar puede tener ingreso arriba de la línea pero ser vulnerable por carencias sociales.',
  },
];
