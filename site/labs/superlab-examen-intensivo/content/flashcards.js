/**
 * superlab-examen-intensivo/content/flashcards.js
 * 32 Flashcards de recuperacion activa (E1-E6 + Lectura Desigualdad, Apuntes, Tarea 7 y Solucionarios Parcial 2).
 */

export const FLASHCARDS_EXAM = [
  // E1: Bienes publicos y recursos comunes
  {
    id: 'exfc-1a', blockId: 'E1', tag: 'E1 · Trampa Parcial 2A',
    front: '¿Todo bien o servicio que opera el gobierno (como el transporte público de la ciudad) es automáticamente un <strong>bien público</strong>?',
    back: '<strong>Falso.</strong> Un bien público se define por ser <em>no excluible</em> y <em>no rival</em>, no por quién lo provee. El transporte público es <strong>excluible</strong> (cobra pasaje) y en hora pico es <strong>rival</strong> (congestión).',
    trap: 'Si tiene torniquete o capacidad limitada que se congestiona, no es un bien público puro.',
  },
  {
    id: 'exfc-1b', blockId: 'E1', tag: 'E1 · Suma Vertical (Samuelson)',
    front: '¿Cómo se obtiene el beneficio marginal social para decidir la cantidad óptima de un bien público puro (ej. alumbrado o cámaras)?',
    back: 'Mediante la <strong>suma vertical</strong> de las disposiciones marginales a pagar de todos los usuarios (\\(\\sum_i \\mathrm{BMg}_i(Q) = \\mathrm{CMg}\\)), porque todos consumen simultáneamente las mismas unidades.',
    trap: 'Error clásico: sumar cantidades horizontalmente como en bienes privados.',
  },
  {
    id: 'exfc-1c', blockId: 'E1', tag: 'E1 · Tragedia de los Comunes',
    front: 'En el lago \\(F(n) = 24n - n^2\\) con costo \\(c = 4\\) por lancha, ¿por qué entran 20 lanchas en acceso libre cuando el óptimo es 10?',
    back: 'Cada lancha privada decide evaluando la captura <strong>media</strong> (\\(24 - n = 4 \\Rightarrow n=20\\)), ignorando que reduce la pesca de las demás; el óptimo iguala el producto <strong>marginal</strong> al costo (\\(24 - 2n = 4 \\Rightarrow n^*=10\\)).',
    trap: 'La licencia óptima equivale a \\(\\mathrm{IMe}(n^*) - c = 14 - 4 = 10\\) mil por lancha.',
  },
  {
    id: 'exfc-1d', blockId: 'E1', tag: 'E1 · Ostrom y M. Sandel',
    front: '¿Qué demostraron Elinor Ostrom (§4.6) y Michael Sandel (Vídeo U10) frente al mercado y los recursos comunes?',
    back: '<strong>Ostrom:</strong> comunidades locales pueden gestionar recursos comunes con 8 principios (límites claros, monitoreo, sanciones graduales) sin privatizar ni estatizar. <strong>Sandel:</strong> poner precio a bienes cívicos (votos, órganos, exenciones militares) puede degradar su valor moral.',
    trap: 'No confundir los límites morales de Sandel con el teorema de Coase.',
  },
  // E2: Costos de produccion y mercados competitivos
  {
    id: 'exfc-2a', blockId: 'E2', tag: 'E2 · Beneficio Económico',
    front: 'La dueña de una cocina gana $350 mil de beneficio contable, pero renunció a un empleo de $300 mil y $400 mil suyos rendirían 10% en CETES ($40 mil). ¿Cuánto es su beneficio económico?',
    back: '\\(\\pi_{\\text{econ}} = 350 - (300 + 40) = +\\$10\\) mil. Si fuera \\(\\$0\\), igual le convendría seguir porque recupera exactamente su mejor costo de oportunidad.',
    trap: 'Confundir beneficio económico cero con no ganar dinero contable.',
  },
  {
    id: 'exfc-2b', blockId: 'E2', tag: 'E2 · Curvas de Costos (Prob. 1d)',
    front: '¿Es cierto que "siempre que el Costo Marginal (CMg) está subiendo, el Costo Total Medio (CMe) también debe subir"?',
    back: '<strong>Falso.</strong> Mientras \\(CMg < CMe\\), aunque el CMg ya vaya en aumento (ej. sube de $5.00 a $6.67 cuando \\(CMe = \\$8.00\\)), jala al promedio hacia abajo y el CMe sigue cayendo hasta que ambos se cruzan en la <strong>escala eficiente</strong>.',
    trap: 'Regla geométrica absoluta: \\(CMg\\) corta a \\(CMe\\) y a \\(CVMe\\) exactamente en sus mínimos.',
  },
  {
    id: 'exfc-2c', blockId: 'E2', tag: 'E2 · Cierre CP vs. Salida LP',
    front: 'Si \\(\\min CVMe = 15\\) y \\(\\min CMe = 28\\) en una fábrica competitiva, ¿qué hace si el precio cae a (a) $20 o (b) $12 en el corto plazo?',
    back: '(a) A $20 (entre 15 y 28) <strong>sigue operando en corto plazo</strong> porque cubre sus costos variables y recupera parte de los fijos hundidos; (b) a $12 (< 15) <strong>cierra temporalmente</strong>.',
    trap: 'En el largo plazo no hay costos fijos hundidos: cualquier precio \\(< \\min CMe\\) obliga a salir del mercado.',
  },
  {
    id: 'exfc-2d', blockId: 'E2', tag: 'E2 · Libre Entrada Largo Plazo',
    front: 'Si todas las empresas competitivas tienen idénticos costos con \\(\\min CMe = 28\\) en \\(q = 6\\) y hay libre entrada, ¿qué pasa tras un alza súbita de demanda?',
    back: 'En el corto plazo sube el precio y hay beneficios positivos → en el largo plazo entran nuevas firmas → crece la oferta → el precio regresa exactamente a \\(P_{LP} = \\min CMe = 28\\) y cada firma produce \\(q = 6\\) con \\(\\pi_{\\text{econ}} = 0\\).',
    trap: 'Por eso la oferta de mercado de largo plazo de costos constantes es horizontal en \\(\\min CMe\\).',
  },
  // E3: Monopolio, poder de mercado e IHH
  {
    id: 'exfc-3a', blockId: 'E3', tag: 'E3 · IMg vs. Precio',
    front: 'Para un monopolista con demanda lineal inversa \\(P = 90 - 2Q\\), ¿cuánto vale su ingreso marginal \\(IMg\\) y por qué es menor que \\(P\\)?',
    back: '\\(IMg = 90 - 4Q\\) (mismo intercepto, doble pendiente). Es menor que \\(P\\) porque para vender una unidad adicional debe bajar el precio de <strong>todas</strong> las unidades anteriores (efecto precio negativo).',
    trap: 'No fijes el precio en \\(IMg(Q_m)\\): después de hallar \\(Q_m\\) con \\(IMg = CMg\\), sube hasta la Demanda para leer \\(P_m\\).',
  },
  {
    id: 'exfc-3b', blockId: 'E3', tag: 'E3 · Regla de Lerner',
    front: 'Si un monopolista cobra \\(P_m = 50\\) con \\(CMg = 10\\), ¿cuánto vale su margen de Lerner y cuál debe ser la elasticidad \\(|\\varepsilon_d|\\) en ese punto?',
    back: 'Margen \\(= \\frac{50 - 10}{50} = 0.80\\) (80%). Por la regla de Lerner (\\(\\frac{P-CMg}{P} = \\frac{1}{|\\varepsilon_d|}\\)), la elasticidad vale exactamente \\(|\\varepsilon_d| = 1 / 0.80 = 1.25\\).',
    trap: 'Un monopolio optimizador nunca opera en el tramo inelástico (\\(|\\varepsilon_d| < 1\\)), porque ahí \\(IMg < 0\\).',
  },
  {
    id: 'exfc-3c', blockId: 'E3', tag: 'E3 · Monopolio Natural',
    front: '¿Por qué obligar a un monopolio natural de agua potable (\\(CF = 4,500, CMg = 10\\)) a cobrar \\(P = CMg\\) genera pérdidas, y cuál es la alternativa común?',
    back: 'Como \\(CMe = 10 + 4,500/Q\\) siempre es mayor que \\(CMg = 10\\), fijar \\(P = CMg\\) deja a la empresa perdiendo todo el costo fijo ($4,500). La regulación alternativa es precio medio (\\(P = CMe\\)) donde logra beneficio cero sin subsidio.',
    trap: 'Con \\(P = CMe\\) se reduce casi toda la PIE sin que el erario tenga que subsidiar la red.',
  },
  {
    id: 'exfc-3d', blockId: 'E3', tag: 'E3 · Monopsonio e IHH',
    front: '¿Cómo puede un salario mínimo moderado <em>aumentar</em> el empleo bajo un monopsonio, y cómo mide COFECE una fusión entre dos firmas de cuotas \\(s_1, s_2\\)?',
    back: 'En monopsonio el empleador paga por debajo del \\(VPMg_L\\) porque subir salario encarece toda su nómina; un piso salarial moderado vuelve plano el costo marginal y eleva \\(L\\). Una fusión incrementa el índice \\(\\mathrm{IHH} = \\sum s_i^2\\) exactamente en \\(2\\cdot s_1\\cdot s_2\\).',
    trap: 'Si el salario mínimo sube por encima del salario competitivo, entonces sí reduce el empleo.',
  },
  // E4: Desigualdad y pobreza
  {
    id: 'exfc-4a', blockId: 'E4', tag: 'E4 · Curva de Lorenz y Gini',
    front: 'En la gráfica de la Curva de Lorenz, ¿qué valor toma el Coeficiente de Gini si el área \\(A\\) entre la diagonal de 45° y la curva mide 0.215?',
    back: 'Como el área total debajo de la diagonal es \\(A + B = 0.5\\), entonces \\(G = A/(A+B) = 2A = 2(0.215) = 0.43\\).',
    trap: 'Un Gini = 0 significa igualdad absoluta; Gini = 1 significa que un solo hogar concentra el 100% del ingreso.',
  },
  {
    id: 'exfc-4b', blockId: 'E4', tag: 'E4 · Pareto vs. Equidad (Parcial 2A)',
    front: 'Si una asignación económica es eficiente en el sentido de Pareto, ¿garantiza que sea justa o equitativa?',
    back: '<strong>Falso.</strong> La eficiencia de Pareto solo indica que no puede mejorarse a nadie sin empeorar a otro; un reparto donde una sola persona posee el 99% del ingreso sigue siendo Pareto-eficiente.',
    trap: 'Por eso la economía positiva por sí sola no resuelve disyuntivas normativas entre eficiencia y equidad.',
  },
  {
    id: 'exfc-4c', blockId: 'E4', tag: 'E4 · CONEVAL y Distribución Funcional',
    front: '¿Qué diferencia la medición de pobreza de CONEVAL en México de una línea puramente monetaria, y qué muestra CORE Macro §2.2?',
    back: 'CONEVAL combina bienestar económico (ingreso) con <strong>6 carencias sociales</strong> (educación, salud, seguridad social, vivienda, servicios básicos, alimentación). CORE §2.2 analiza cómo se reparte el PIB entre salarios (trabajadores) y beneficios (propietarios).',
    trap: 'A mayor poder de mercado (markups altos), cae la participación salarial en el ingreso total.',
  },
  {
    id: 'exfc-4d', blockId: 'E4', tag: 'E4 · Esquivel & Lustig',
    front: 'Según Esquivel (2015) y Lustig (2020), ¿por qué el sistema fiscal reduce mucho menos el Gini en México (~0.03) que en Europa (~0.18)?',
    back: 'Por menor recaudación progresiva directa (ISR), alta informalidad laboral y gasto menos focalizado en los deciles más bajos respecto al tamaño de los Estados de bienestar europeos.',
    trap: 'Recuerda diferenciar el Gini de mercado (pre-fiscal) del Gini disponible (post-impuestos y transferencias).',
  },
  // E5: Medicion del producto (PIB)
  {
    id: 'exfc-5a', blockId: 'E5', tag: 'E5 · Definición e Inventarios',
    front: '¿Entran al PIB de este año: (a) una casa de 2012 vendida hoy mediante un corredor, (b) pensiones del gobierno, y (c) autos armados en diciembre que quedaron en bodega?',
    back: '(a) Solo entra la <strong>comisión</strong> del corredor; (b) las pensiones son <strong>transferencias</strong> (no son \\(G\\)); (c) los autos en bodega SÍ suman a \\(I\\) como acumulación de inventarios de este año.',
    trap: 'Cuando esos autos en bodega se vendan al año siguiente, suben \\(C\\) y bajan \\(I\\) por igual, dejando el PIB del año 2 sin cambio.',
  },
  {
    id: 'exfc-5b', blockId: 'E5', tag: 'E5 · Valor Añadido (Ampliación 3.3)',
    front: 'En una cadena donde ventas brutas son Trigo $120 → Harina $260 → Pan $450, ¿por qué el PIB es $450 y NO $830?',
    back: 'Porque sumar las tres facturas duplica el trigo y la harina. Restando insumos intermedios: \\(\\mathrm{VA} = 120 + (260-120) + (450-260) = 120 + 140 + 190 = \\$450\\) (= Gasto Final = Renta Nacional).',
    trap: 'Los tres enfoques del PIB (Gasto, Valor Añadido e Ingreso) deben arrojar el mismo valor.',
  },
  {
    id: 'exfc-5c', blockId: 'E5', tag: 'E5 · Nominal vs. Real y Deflactor',
    front: 'Si en 2026 el \\(\\mathrm{PIB}_N = 630\\), el \\(\\mathrm{PIB}_R = 470\\), y en 2027 \\(D_{2027} = 155.56\\) tras \\(D_{2026} = 134.04\\), ¿cómo obtienes la inflación del Deflactor en 2027?',
    back: '\\(D_{2026} = 100(630/470) = 134.04\\). Luego \\(\\pi_{2027} = \\frac{155.56 - 134.04}{134.04} \\times 100 = 16.05\\%\\).',
    trap: 'Nunca dividas entre 100 al pasar del año 2 al año 3; siempre usa \\(D_{t-1}\\) en el denominador.',
  },
  {
    id: 'exfc-5d', blockId: 'E5', tag: 'E5 · FRED y Bienestar (Cap. 23)',
    front: '¿Por qué usar Real GDP per cápita en FRED (CORE Ej. 3.4), y qué omite aun así el PIB sobre el bienestar?',
    back: 'La serie real per cápita elimina la inflación y controla por tamaño de población. Sin embargo, el PIB omite el <strong>ocio</strong>, el <strong>trabajo doméstico no remunerado</strong>, el <strong>deterioro ambiental</strong>, la economía informal y la distribución.',
    trap: 'Si un trabajador casado deja de pagarle a su jardinero/cocinera para que haga lo mismo en casa, el PIB contabilizado baja.',
  },
  // E6: INPC, sesgos, salario real y Fisher
  {
    id: 'exfc-6a', blockId: 'E6', tag: 'E6 · Los 3 Sesgos del INPC',
    front: '¿Por qué el INPC de canasta fija tiende a <strong>sobreestimar</strong> el aumento real del costo de vida?',
    back: 'Por tres problemas: (1) <strong>sesgo de sustitución</strong> (ignora reemplazos hacia bienes relativamente más baratos), (2) <strong>nuevos bienes</strong> (más variedad eleva el valor real del dinero) y (3) <strong>cambios no medidos de calidad</strong>.',
    trap: 'Los tres sesgos empujan al alza la cifra oficial del INPC frente al aumento verdadero del costo de vida.',
  },
  {
    id: 'exfc-6b', blockId: 'E6', tag: 'E6 · INPC vs. Deflactor (CORE Ej. 4.3)',
    front: '¿Qué indicador sube cuando: (a) sube la gasolina importada que compran las familias, y (b) sube una excavadora hecha en Monterrey vendida a constructoras locales?',
    back: '(a) Sube el <strong>INPC</strong> (incluye consumo importado), no el Deflactor. (b) Sube el <strong>Deflactor</strong> (producción nacional de capital), no el INPC.',
    trap: 'Además recuerda Banxico Educa (2024b): la inflación subyacente excluye agropecuarios y energéticos volátiles.',
  },
  {
    id: 'exfc-6c', blockId: 'E6', tag: 'E6 · El Sr. Índice va a Hollywood',
    front: 'Un automóvil costaba $4,000 en 1975 (INPC = 15) y un modelo similar hoy cuesta $280,000 (INPC = 150). ¿En cuál año era más caro en términos reales?',
    back: 'Convertimos 1975 a pesos de hoy: \\(4,000 \\times (150/15) = \\$40,000\\). El auto de hoy ($280,000) es 7 veces más caro en poder adquisitivo real (con mayores prestaciones/calidad).',
    trap: 'Para trasladar del año A al año B multiplica siempre por \\(\\mathrm{INPC}_{B} / \\mathrm{INPC}_{A}\\).',
  },
  {
    id: 'exfc-6d', blockId: 'E6', tag: 'E6 · Fisher Exacto y Stantcheva',
    front: 'Un bono rinde \\(i = 10\\%\\) nominal cuando \\(\\pi = 12\\%\\). Calcula la tasa real exacta de Fisher, identifica quién gana y resume el hallazgo de S. Stantcheva (Vídeo U4).',
    back: '\\(r = \\frac{1.10}{1.12} - 1 = -1.79\\%\\) (negativa → <strong>gana el deudor</strong> y pierde el acreedor). Stantcheva explica que la gente odia la inflación porque atribuye sus alzas salariales a su mérito y ve la subida de precios como un recorte injusto.',
    trap: 'Con inflación alta (ej. 25%), la aproximación \\(i - \\pi\\) se desvía bastante de la fórmula exacta.',
  },
  // +8 Flashcards Oficiales (Lectura Desigualdad 2026, Apuntes de Clase, Tarea 7 y Parcial 2)
  {
    id: 'exfc-7a', blockId: 'E1', tag: 'E1 · Solucionario Parcial 2A',
    front: 'Según el solucionario oficial del Parcial 2A, ¿en qué casilla exacta de CORE §10.7 cae el transporte público urbano, y cuál es un bien público puro NO estatal?',
    back: 'El transporte público cae en <strong>bienes públicos congestionables</strong> (es excluible por tarifa y parcialmente rival en hora pico). Un bien público puro no estatal es el conocimiento (ej. saber que lavarse las manos evita infecciones).',
    trap: 'El crédito completo exige nombrar exclusión y rivalidad, nunca responder solo "porque lo opera el gobierno".',
  },
  {
    id: 'exfc-7b', blockId: 'E2', tag: 'E2 · Apuntes (Mankiw vs. CORE)',
    front: 'En tus apuntes de clase: (a) ¿qué condiciones adicionales exige CORE Econ frente a Mankiw para un mercado competitivo? y (b) ¿cuándo coincide \\(IP = P\\) vs. \\(IMg = P\\)?',
    back: '(a) Además de precio único y muchos agentes con libre entrada, CORE exige <strong>ausencia de externalidades</strong> y <strong>contratos completos</strong>. (b) \\(IP = P\\) vale <em>siempre</em>; \\(IMg = P\\) vale <em>solo</em> para empresas competitivas.',
    trap: 'Si una firma tiene poder de mercado, \\(IP = P\\) sigue siendo cierto, pero \\(IMg < P\\) (ej. el caso de clase \\(IMg = -92\\)).',
  },
  {
    id: 'exfc-7c', blockId: 'E4', tag: 'E4 · CONEVAL → INEGI (2025)',
    front: 'Desde 2025, ¿qué institución mide oficialmente la pobreza multidimensional en México, y cuál es la diferencia entre el Gini 2024 del INEGI (0.391) y el del Banco Mundial (42.6)?',
    back: 'Desde julio de 2025 el <strong>INEGI</strong> asumió la medición tras extinguirse el CONEVAL. El Gini 2024 de INEGI (0.391) ordena <strong>hogares</strong> por ingreso del hogar; el del Banco Mundial (42.6) usa <strong>ingreso por persona</strong> armonizado.',
    trap: 'Ambos números son correctos para 2024; solo no son comparables directamente entre sí.',
  },
  {
    id: 'exfc-7d', blockId: 'E4', tag: 'E4 · Factor CORE & 3 Propiedades',
    front: '¿Cómo se relacionan \\(\\mathrm{Gini}_{\\text{CORE}}\\) y \\(\\mathrm{Gini}_{\\text{Lorenz}}\\), y qué pasa con el Gini si: (a) cobras 20% a todos o (b) sumas +$2,000 a todos?',
    back: '\\(\\mathrm{Gini}_{\\text{CORE}} = \\mathrm{Gini}_{\\text{Lorenz}} \\cdot \\frac{n}{n-1}\\). (a) Un impuesto proporcional de 20% <strong>no cambia el Gini</strong> (invariante a escala); (b) sumar una cantidad fija a todos sí <strong>baja</strong> el Gini.',
    trap: 'Con municipios pequeños (ej. 10 grupos, Gini CORE = 0.43), multiplica por \\(9/10 = 0.387\\) antes de comparar con INEGI.',
  },
  {
    id: 'exfc-7e', blockId: 'E4', tag: 'E4 · Trampa Hogar E & Selección',
    front: '(a) Un hogar urbano gana $2,400 por persona (< LPEI $2,590.61) con 1 carencia: ¿es pobreza extrema? (b) ¿Por qué corregir por selección sube la brecha de género en México de 6.1% a 26%?',
    back: '(a) <strong>No:</strong> es pobreza <strong>moderada</strong> (la extrema exige además 3+ carencias). (b) Por <strong>selección positiva</strong> (Arceo-Gómez & Campos-Vázquez 2014): las mujeres empleadas tienen rasgos asociados a salarios mayores que el promedio femenino.',
    trap: 'Estar debajo de la canasta alimentaria (LPEI) no basta por sí solo para ser pobre extremo en México.',
  },
  {
    id: 'exfc-7f', blockId: 'E4', tag: 'E4 · 3 Filosofías (Mankiw Cap. 20)',
    front: 'Clasifica en criterio de resultado (sustantivo) o de proceso (procedimental) las 3 filosofías redistributivas: Utilitarismo, Rawls y Libertarismo.',
    back: '<strong>Utilitarismo</strong> (maximizar suma de bienestar por utilidad marginal decreciente) y <strong>Rawls</strong> (<em>maximin</em> detrás del velo de ignorancia) son criterios <strong>sustantivos</strong>; el <strong>Libertarismo de Nozick</strong> es <strong>procedimental</strong>.',
    trap: 'Recuerda el argumento de la Pensión Universal: es sustantivamente menos eficiente por peso que una focalizada, pero libertariamente evita castigar el esfuerzo/ingreso.',
  },
  {
    id: 'exfc-7g', blockId: 'E5', tag: 'E5 · Cociente vs. Resta (Tarea 7)',
    front: 'Si en Pan y Café (Tarea 7) el PIB nominal creció +7.81% y el Deflactor subió +15.86%, ¿por qué es incorrecto decir que el crecimiento real fue 7.81 − 15.86 = −8.05%?',
    back: 'Porque la identidad es multiplicativa, no aditiva. Dividiendo por cociente exacto: \\(\\frac{1.0781}{1.1586} - 1 = \\mathbf{-6.94\\%}\\) (exactamente igual a \\(2680/2880 - 1\\)).',
    trap: 'Error frecuente diagnosticado en la Autoevaluación Sesión 19: restar cuando hay que dividir.',
  },
  {
    id: 'exfc-7h', blockId: 'E6', tag: 'E6 · Compuesta (Tarea 7) y UMA',
    front: '(a) Si la inflación mensual es 0.42% durante 12 meses, ¿por qué la anual es 5.16% y no 5.04%? (b) ¿Qué es la UMA (apuntes)?',
    back: '(a) Por <strong>capitalización compuesta</strong>: \\((1.0042)^{12} - 1 = 5.16\\%\\), ya que cada mes sube sobre el índice elevado del mes anterior. (b) La <strong>UMA</strong> es la unidad de referencia actualizada cada año con la inflación acumulada del año previo.',
    trap: 'También recuerda Paasche (Deflactor usa cantidades \\(q_{it}\\)) vs. Laspeyres (INPC fija cantidades \\(q_{i0}\\)).',
  },
  // +4 Flashcards de los pizarrones y apuntes nuevos
  {
    id: 'exfc-8a', blockId: 'E1', tag: 'E1 · Pizarrón Lago ($8 mil)',
    front: '[Pizarrón] En el lago \\(F(n) = 24n - n^2\\) con costo $8 mil/lancha: ¿cuántas lanchas entran en acceso abierto, cuál es el óptimo social, la renta óptima y \\(\\pi Mg_{16}\\)?',
    back: 'Acceso abierto: \\(n = 16\\) (renta = $0, se disipa el <strong>100%</strong>). Óptimo: \\(n^* = 8\\) (renta = <strong>$64 mil</strong>). Beneficio marginal en acceso libre: \\(\\pi Mg_{16} = 16 - 2(16) = \\mathbf{-16}\\) mil.',
    trap: 'Pregunta #4 de clase: no ocurre por egoísmo, sino por ignorar la externalidad de congestión impuesta a los demás.',
  },
  {
    id: 'exfc-8b', blockId: 'E2', tag: 'E2 · Envolvente LP (CIDE vs. UNAM)',
    front: '[Apuntes] ¿Por qué la envolvente de Costo Medio de Largo Plazo (<code>CTP = CMe</code>) primero cae (ej. CIDE) y luego sube (ej. UNAM)?',
    back: 'Primero exhibe <strong>economías de escala</strong> (aprendizaje y dividir el gasto operativo en más unidades); luego exhibe <strong>deseconomías de escala</strong> (costos administrativos, I+D y marketing crecientes).',
    trap: 'No confundas la involución administrativa LP con el producto marginal decreciente de corto plazo.',
  },
  {
    id: 'exfc-8c', blockId: 'E3', tag: 'E3 · Pizarrón Mark-up y Elasticidad',
    front: '[Pizarrón 5] En \\(\\frac{P^{\\text{monop}} - CMg}{P^{\\text{monop}}} = \\frac{1}{|\\varepsilon_d|}\\), ¿en qué tramo opera siempre el monopolio y cómo se expresa \\(|\\varepsilon_d|\\)?',
    back: 'Opera donde la demanda es <strong>elástica</strong> (\\(|\\varepsilon_d| > 1\\)) y \\(|\\varepsilon_d| = \\left|\\frac{dQ^d}{dP} \\cdot \\frac{P^{\\text{monop}}}{Q^{\\text{monop}}}\\right|\\) (en demanda lineal \\(\\frac{Q_1-Q_0}{P_1-P_0}\\) es constante igual a la pendiente).',
    trap: 'Verifica que el último cociente en el punto medio/derivada usa \\(P_0/Q_0\\), no \\(P_0/Q_1\\).',
  },
  {
    id: 'exfc-8d', blockId: 'E4', tag: 'E4 · Método Geométrico Rojo en Lorenz',
    front: '[Apuntes] Si al dividir en triángulos y rectángulos el área roja debajo de la Curva de Lorenz obtienes su área total (Rojo), ¿cómo hallas el Coeficiente de Gini?',
    back: 'Como el triángulo completo bajo la diagonal de 45° mide \\(\\frac{1}{2}\\), entonces \\(\\mathrm{Gini} = 2A = 2\\left(\\frac{1}{2} - \\mathrm{Rojo}\\right) = 1 - 2\\cdot\\mathrm{Rojo}\\).',
    trap: 'Es geométricamente idéntico al método de trapecios de la Lectura Oficial.',
  },
];
