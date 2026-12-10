/**
 * superlab-examen-intensivo/content/ejercicios.js
 * Banco masivo de Evaluacion CIDE para las 7 sesiones del examen:
 *   - Nivel 1: 12 Reactivos Diagnosticos + 8 Verdadero/Falso Razonado (Parcial 2A/2B + Tarea Bloque E + Bloque F)
 *   - Nivel 2: 4 Problemas Guiados Largos estilo Tarea CIDE (Bienes Publicos/Comunes, Costos/Cierre, Monopolio/IHH, PIB+INPC+Fisher)
 *   - Nivel 3: Simulacro Cronometrado de 30 Reactivos Mixtos (5 por bloque E1-E6) + Integracion Micro/Macro + Juicio Critico
 */

export const EVALUACION_EXAM = {
  examMinutes: 60,

  level1: {
    quiz: [
      {
        blockId: 'E1',
        prompt: 'Tres vecinos valoran la cámara de seguridad número \\(n\\) en \\(30-5n\\), \\(25-5n\\) y \\(20-5n\\). Cada cámara cuesta $35. ¿Cuántas cámaras es socialmente eficiente instalar?',
        options: ['Ninguna (cada vecino individual valora por debajo de $35).', '2 cámaras (la 2ª suma $45 > $35, la 3ª suma $30 < $35).', '3 cámaras porque el beneficio total sigue siendo positivo.'],
        answer: 1,
        explanation: 'Suma vertical de BMgs: para n=1 es 25+20+15=60 > 35; para n=2 es 20+15+10=45 > 35; para n=3 es 15+10+5=30 < 35.',
      },
      {
        blockId: 'E1',
        prompt: 'Según la clasificación de Mankiw Cap. 11 y CORE §10.7, ¿qué tipo de bien es el acuífero subterráneo de la Ciudad de México?',
        options: ['Bien público puro (no excluible y no rival).', 'Recurso común (no excluible pero SÍ rival: el agua que extrae uno ya no queda para otro).', 'Bien club (excluible y no rival).'],
        answer: 1,
        explanation: 'Es difícil excluir la extracción pero el volumen disponible sí se agota con cada usuario → Tragedia de los Comunes.',
      },
      {
        blockId: 'E2',
        prompt: 'Una firma competitiva tiene \\(\\min CVMe = 15\\) y \\(\\min CMe = 28\\), con costo fijo de 72. Si el precio de mercado en el corto plazo es \\(P = 20\\), la firma debe:',
        options: [
          'Cerrar temporalmente y producir cero porque \\(P < CMe\\).',
          'Seguir produciendo donde \\(P = CMg(q)\\), porque cubre sus costos variables y recupera parte del costo fijo ya hundido.',
          'Subir su precio a 28 unilateralmente.',
        ],
        answer: 1,
        explanation: 'Regla de cierre CP: solo cierra si \\(P < \\min CVMe = 15\\). Como \\(20 > 15\\), pierde menos produciendo que cerrando.',
      },
      {
        blockId: 'E2',
        prompt: 'Si el salario diario sube a $200 y la tercera cocinera aporta un producto marginal de \\(PMg = 20\\) comidas, ¿cuánto vale el costo marginal por comida en ese tramo?',
        options: ['$10 por comida.', '$20 por comida.', '$4,000 por comida.'],
        answer: 0,
        explanation: '\\(CMg = \\frac{w}{PMg_L} = \\frac{200}{20} = \\$10\\).',
      },
      {
        blockId: 'E3',
        prompt: 'Un monopolista enfrenta demanda \\(P = 90 - 2Q\\) y tiene \\(CMg = 10\\). ¿Qué precio y cantidad maximizan su beneficio?',
        options: ['\\(Q_m = 40, P_m = 10\\).', '\\(Q_m = 20, P_m = 50\\).', '\\(Q_m = 30, P_m = 30\\).'],
        answer: 1,
        explanation: '\\(IMg = 90 - 4Q = 10 \\Rightarrow Q_m = 20\\); evaluado en Demanda: \\(P_m = 90 - 2(20) = 50\\).',
      },
      {
        blockId: 'E3',
        prompt: 'Dos empresas con cuotas de mercado del 25% y 15% planean fusionarse. ¿En cuántos puntos aumenta el índice Herfindahl-Hirschman (IHH)?',
        options: ['40 puntos.', '375 puntos.', '750 puntos (\\(2 \\times 25 \\times 15\\)).'],
        answer: 2,
        explanation: 'El incremento exacto por fusión es \\(\\Delta\\mathrm{IHH} = 2\\cdot s_1\\cdot s_2 = 2(25)(15) = 750\\) puntos.',
      },
      {
        blockId: 'E4',
        prompt: 'Si en la Curva de Lorenz el área \\(A\\) (entre la diagonal de 45° y la curva) mide 0.16, ¿cuánto vale el Coeficiente de Gini?',
        options: ['0.16', '0.32 (porque \\(G = 2A\\)).', '0.68'],
        answer: 1,
        explanation: 'Como el triángulo completo debajo de 45° mide \\(A + B = 0.5\\), \\(G = A / 0.5 = 2A = 0.32\\).',
      },
      {
        blockId: 'E4',
        prompt: 'De acuerdo con CORE Micro §5.11–5.12 y Esquivel/Lustig, ¿cuál afirmación compara correctamente el Gini en México frente al promedio OCDE?',
        options: [
          'El sistema fiscal mexicano reduce muy pocos puntos del Gini comparado con economías europeas, dejando un Gini disponible cercano a 0.43 frente a ~0.31 en OCDE.',
          'México tiene un Gini más igualitario que el promedio europeo gracias al IVA.',
          'Eficiencia de Pareto implica automáticamente un Gini igual a cero.',
        ],
        answer: 0,
        explanation: 'Los impuestos progresivos y transferencias en México tienen mucho menor alcance redistributivo neto.',
      },
      {
        blockId: 'E5',
        prompt: '¿Qué suma exactamente al PIB de México en el enfoque de gasto y valor añadido?',
        options: [
          'El pago de $50,000 en pensiones públicas y la compra de una casa usada de hace 15 años.',
          'El trigo vendido al molino más el pan vendido al consumidor (sumando ambas facturas brutas).',
          'La comisión del agente inmobiliario al vender la casa usada y el incremento en inventarios de autos nuevos sin vender en diciembre.',
        ],
        answer: 2,
        explanation: 'La comisión remunera un servicio corriente y la acumulación de inventarios entra en \\(I\\); pensiones y casas usadas se excluyen.',
      },
      {
        blockId: 'E5',
        prompt: 'Si el PIB nominal de 2026 es 1,500 y el PIB real (a precios de 2025) es 1,250, el Deflactor del PIB en 2026 vale:',
        options: ['120', '125', '83.3'],
        answer: 0,
        explanation: '\\(D_t = 100 \\cdot (1500 / 1250) = 120\\).',
      },
      {
        blockId: 'E6',
        prompt: 'Sube 30% el precio de la gasolina importada que compran las familias mexicanas (sin cambios en bienes nacionales). ¿Qué pasa con el INPC y el Deflactor del PIB?',
        options: [
          'Sube el Deflactor pero no el INPC.',
          'Sube el INPC (canasta de consumo que incluye importados) mientras el Deflactor no refleja el bien importado.',
          'Suben exactamente igual.',
        ],
        answer: 1,
        explanation: 'Regla espejo de Mankiw Cap. 24 y CORE Ej. 4.3: el Deflactor solo cubre producción interna; el INPC cubre consumo con bienes importados.',
      },
      {
        blockId: 'E6',
        prompt: 'Un pagaré rinde \\(i = 20\\%\\) nominal cuando la inflación anual es \\(\\pi = 25\\%\\). Usando la ecuación exacta de Fisher, la tasa real es:',
        options: ['+5.0%', '−4.0% (gana el deudor y pierde el acreedor).', '−5.0% exacto.'],
        answer: 1,
        explanation: '\\(r = \\frac{1.20}{1.25} - 1 = 0.96 - 1 = -4.0\\%\\) (la aproximación −5% yerra en 1 punto porcentual con inflaciones altas).',
      },
    ],

    vf: [
      {
        blockId: 'E1',
        statement: 'Un bien es público cuando lo provee el gobierno; por eso el transporte público de la ciudad, al ser operado por el Estado, es un bien público. (Parcial 2A I.1)',
        answer: false,
        rubric: '<strong>Falso.</strong> Un bien público se define por ser <em>no excluible</em> y <em>no rival</em>, no por quién lo provea. El transporte público es excluible (requiere boleto) y rival en hora pico (congestión).',
      },
      {
        blockId: 'E1',
        statement: 'Una misma carretera urbana sin casetas de cobro puede analizarse como un bien público cuando circula poco tráfico y como un recurso común cuando está congestionada. (Parcial 2B I.1)',
        answer: true,
        rubric: '<strong>Verdadero.</strong> Al no tener casetas es no excluible en ambos casos; sin tráfico es no rival (bien público impuro), pero al congestionarse el uso de un coche frena al resto y se vuelve rival (recurso común).',
      },
      {
        blockId: 'E2',
        statement: 'En una tabla de costos de corto plazo, cada vez que el Costo Marginal (CMg) sube, el Costo Total Medio (CMe) también sube inmediatamente. (Tarea Bloque E Prob. 1d)',
        answer: false,
        rubric: '<strong>Falso.</strong> Mientras \\(CMg < CMe\\), aunque el CMg ya esté creciendo (ej. pasa de $5.00 a $6.67 cuando \\(CMe=7.43\\)), el CMe sigue descendiendo hasta que CMg lo rebasa en su mínimo.',
      },
      {
        blockId: 'E3',
        statement: 'Si subir moderadamente el salario mínimo no redujo el empleo en una localidad, eso demuestra necesariamente que los empleadores tenían poder de monopsonio (o fricciones fuera del modelo competitivo puro).',
        answer: true,
        rubric: '<strong>Verdadero (con matiz empírico).</strong> En competencia perfecta pura (\\(w = VPMg_L\\)), cualquier salario mínimo por encima del equilibrio destruye empleo; bajo monopsonio, el piso salarial aplana el \\(CMg_L\\) permitiendo expandir \\(L\\).',
      },
      {
        blockId: 'E4',
        statement: 'Si una asignación de recursos es eficiente en el sentido de Pareto, entonces es justa y socialmente deseable. (Parcial 2A I.3)',
        answer: false,
        rubric: '<strong>Falso.</strong> La eficiencia de Pareto no juzga la distribución del pastel: concentrar todo el ingreso en un solo individuo sigue siendo Pareto-eficiente porque no puedes darle a otro sin quitarle al primero.',
      },
      {
        blockId: 'E5',
        statement: 'En el cálculo del PIB por el método del gasto, todas las compras de acciones en la Bolsa y las pensiones públicas deben sumarse dentro de Inversión (I) y Gasto Público (G).',
        answer: false,
        rubric: '<strong>Falso.</strong> Las acciones son ahorro financiero (transferencia de títulos), no inversión productiva física; las pensiones son transferencias sin contraprestación, no compras de bienes o servicios del gobierno.',
      },
      {
        blockId: 'E6',
        statement: 'Debido al sesgo de sustitución, el INPC de canasta fija tiende a sobreestimar el verdadero aumento en el costo de vida.',
        answer: true,
        rubric: '<strong>Verdadero.</strong> Al mantener ponderadores fijos del periodo base, el INPC ignora que las familias sustituyen los bienes que más subieron de precio por alternativas más baratas.',
      },
      {
        blockId: 'E6',
        statement: 'Cuando una inflación inesperada resulta mayor que la tasa de interés nominal pactada en un contrato fijo, el acreedor resulta beneficiado en términos reales.',
        answer: false,
        rubric: '<strong>Falso.</strong> La tasa real ex post (\\(\\frac{1+i}{1+\\pi}-1 < 0\\)) se vuelve negativa: el deudor liquida la deuda con dinero de menor poder adquisitivo, perjudicando al acreedor.',
      },
    ],
  },

  level2: {
    problems: [
      {
        blockId: 'E1',
        title: 'Nivel 2 · Prob. 1 (Tarea Bloque D): Bienes Públicos y Lago Común F(n) = 24n − n²',
        prompt:
          'Parte A: 3 vecinos tienen beneficios marginales \\(30-5n,\\; 25-5n,\\; 20-5n\\) (no negativos) por cada cámara de vigilancia de $35. Parte B: Un lago de acceso libre tiene captura \\(F(n) = 24n - n^2\\) (miles $) y costo por lancha \\(c = 4\\). Calcula: (a) cantidad eficiente de cámaras en Parte A, (b) lanchas en acceso libre, (c) lanchas óptimas sociales \\(n^*\\), y (d) licencia anual por lancha \\(\\tau^*\\) para alcanzar \\(n^*\\).',
        inputs: [
          { label: '(a) Cámaras eficientes (Parte A)', unit: 'cámaras', expected: 2 },
          { label: '(b) Lanchas acceso libre (Parte B)', unit: 'lanchas', expected: 20 },
          { label: '(c) Lanchas óptimo social n*', unit: 'lanchas', expected: 10 },
          { label: '(d) Licencia óptima τ* ($ mil)', unit: 'miles $', expected: 10 },
        ],
        hints: [
          'En Parte A suma verticalmente: para \\(n=2\\), \\(20+15+10=45 > 35\\); para \\(n=3\\), \\(15+10+5=30 < 35\\).',
          'En Parte B: acceso libre iguala \\(\\mathrm{IMe} = 24 - n = 4\\); óptimo iguala \\(\\mathrm{IMg} = 24 - 2n = 4\\); licencia \\(= \\mathrm{IMe}(n^*) - 4\\).',
        ],
        solution:
          '<p>(a) <strong>2 cámaras</strong> (beneficio neto social de instalar 2 vs. 0 es \\((60-35)+(45-35)=35\\); de forma privada nadie compraría ninguna por polizón). (b) Acceso libre: \\(24 - n = 4 \\Rightarrow n = 20\\) (ganancia = 0). (c) Óptimo: \\(24 - 2n = 4 \\Rightarrow n^* = 10\\) (ganancia = $100 mil). (d) Con \\(n=10\\), \\(\\mathrm{IMe}=14 \\Rightarrow \\tau^* = 14 - 4 = 10\\) mil (recauda $100 mil).</p>',
      },
      {
        blockId: 'E2',
        title: 'Nivel 2 · Prob. 2 (Tarea Bloque E): Fábrica Competitiva de Ladrillos y Cierre',
        prompt:
          'Una ladrillera competitiva tiene \\(CF = 72\\), \\(CV(q) = q^3 - 10q^2 + 40q\\) y \\(CMg(q) = 3q^2 - 20q + 40\\) (miles $). Se sabe que \\(\\min CVMe = 15\\) (en \\(q = 5\\)) y \\(\\min CMe = 28\\) (en \\(q = 6\\)). Calcula: (a) cantidad \\(q\\) si el precio es $47, (b) beneficio total con \\(P = 47\\), (c) beneficio si el precio cae a $20 produciendo en \\(q = 5\\) (compáralo contra cerrar y perder −72), y (d) precio de equilibrio en el largo plazo con libre entrada.',
        inputs: [
          { label: '(a) Producción q cuando P = 47', unit: 'millares', expected: 7 },
          { label: '(b) Beneficio con P = 47 ($ mil)', unit: 'miles $', expected: 124 },
          { label: '(c) Beneficio produciendo q=5 a P=20', unit: 'miles $', expected: -47 },
          { label: '(d) Precio de largo plazo ($)', unit: '$', expected: 28 },
        ],
        hints: [
          'Iguala \\(3q^2 - 20q + 40 = 47 \\Rightarrow 3q^2 - 20q - 7 = 0 \\Rightarrow (3q+1)(q-7)=0\\).',
          'Para \\(q=7\\): \\(CT(7) = 72 + 343 - 490 + 280 = 205\\); \\(IT = 47(7) = 329\\). Para \\(q=5\\) a \\(P=20\\): \\(CV(5) = 75, CT(5) = 147, IT = 100\\).',
        ],
        solution:
          '<p>(a) \\(q = 7\\). (b) \\(IT - CT = 329 - 205 = 124\\) (o \\((47 - 205/7)\\times 7 = 124\\)). (c) A \\(P = 20\\), produciendo \\(q = 5\\) pierde \\(100 - 147 = -47\\), lo que es preferible a cerrar y perder \\(-72\\). (d) Libre entrada lleva \\(P_{LP} = \\min CMe = 28\\).</p>',
      },
      {
        blockId: 'E3',
        title: 'Nivel 2 · Prob. 3 (Tarea Bloque E): Monopolio de Autobuses, Lerner e Impuesto',
        prompt:
          'Demanda \\(P = 90 - 2Q\\), \\(CMg = 10\\), \\(CF = 200\\). Calcula: (a) cantidad monopolista \\(Q_m\\), (b) precio monopolista \\(P_m\\), (c) pérdida irrecuperable de eficiencia (PIE) frente a competencia, y (d) nuevo precio \\(P\'_m\\) si el gobierno impone un impuesto de $8 por viaje a la empresa.',
        inputs: [
          { label: '(a) Cantidad monopolio Qm', unit: 'cientos', expected: 20 },
          { label: '(b) Precio monopolio Pm ($)', unit: '$', expected: 50 },
          { label: '(c) PIE del monopolio', unit: 'cientos $', expected: 400 },
          { label: '(d) Nuevo precio tras impuesto $8', unit: '$', expected: 54 },
        ],
        hints: [
          '\\(IMg = 90 - 4Q = 10 \\Rightarrow Q_m = 20, P_m = 50\\). Competencia: \\(90 - 2Q_c = 10 \\Rightarrow Q_c = 40\\).',
          'Con impuesto de $8 el \\(CMg\\) sube de 10 a 18: resuelve \\(90 - 4Q = 18\\) y evalúa \\(P = 90 - 2Q\\).',
        ],
        solution:
          '<p>(a) \\(Q_m = 20\\). (b) \\(P_m = 50\\) (beneficio = 600). (c) \\(\\mathrm{PIE} = \\frac{1}{2}(50-10)(40-20) = 400\\). (d) Con \\(CMg\' = 18\\), \\(90 - 4Q = 18 \\Rightarrow Q\'_m = 18 \\Rightarrow P\'_m = 90 - 36 = 54\\): el precio sube exactamente la mitad del impuesto ($4).</p>',
      },
      {
        blockId: 'E6',
        title: 'Nivel 2 · Prob. 4 (Bloques E5–E6): PIB Real, Deflactor, INPC y Fisher Exacto',
        prompt:
          'Año base 2025: 100 panes ($2) y 50 libros ($6) → PIB = $500; canasta INPC cuesta $100. En 2026: 120 panes ($3) y 60 libros ($7); la canasta INPC ahora cuesta $125, el salario nominal es $13,000 y un bono rinde \\(i = 30\\%\\) nominal. Calcula: (a) PIB Real 2026, (b) Deflactor del PIB 2026, (c) Salario Real 2026 en pesos de 2025, y (d) tasa real <strong>exacta</strong> de Fisher (%) usando la inflación del INPC (25%).',
        inputs: [
          { label: '(a) PIB Real 2026 ($ base)', unit: '$', expected: 600 },
          { label: '(b) Deflactor del PIB 2026', unit: 'índice', expected: 130 },
          { label: '(c) Salario real 2026 ($ 2025)', unit: '$', expected: 10400 },
          { label: '(d) Tasa real exacta Fisher (%)', unit: '%', expected: 4 },
        ],
        hints: [
          'PIB Real 2026 usa precios de 2025 ($2 y $6) por cantidades de 2026 (120 y 60). PIB Nominal 2026 = \\(3(120)+7(60)=780\\).',
          'Salario real = \\(13,000 / 1.25\\). Fisher exacto: \\(((1.30/1.25) - 1) \\times 100\\).',
        ],
        solution:
          '<p>(a) \\(\\mathrm{PIB}_R = 2(120)+6(60) = 600\\). (b) \\(D_{2026} = 100(780/600) = 130\\). (c) \\(W_{\\text{real}} = 13,000 / 1.25 = \\$10,400\\). (d) \\(r = \\frac{1.30}{1.25} - 1 = 1.04 - 1 = 4.0\\%\\) (la aproximación simple daría 5%).</p>',
      },
    ],
  },

  level3: {
    examBankMinutes: 60,
    examBank: [
      // E1 (5 preguntas)
      {
        blockId: 'E1',
        kind: 'E1 · Matriz 2×2 Mankiw Cap. 11',
        prompt: 'Según rivalidad y exclusión (CORE §10.7), una transmisión gratuita de partidos del Mundial 2026 por televisión abierta es un:',
        options: [
          'Bien público puro (no excluible y no rival: que tú la veas no reduce la señal del vecino).',
          'Bien club (excluible y no rival).',
          'Recurso común (no excluible y rival).',
        ],
        answer: 0,
        explanation: 'Al transmitirse en señal abierta cualquiera con antena la capta (no excluible) y ver el partido no gasta la señal para otros hogares (no rival).',
      },
      {
        blockId: 'E1',
        type: 'num',
        prompt: 'Tres vecinos valoran la cámara de seguridad número \\(n\\) en \\(30-5n\\), \\(25-5n\\) y \\(20-5n\\) (no negativos). Si el costo es $35 por cámara y el municipio coordina instalar la cantidad eficiente (2 cámaras), ¿cuál es el beneficio marginal social conjunto de la <strong>segunda</strong> cámara?',
        inputLabel: 'BMg social de n = 2',
        unit: '$',
        expected: 45,
        placeholder: '45',
        explanation: 'Para \\(n = 2\\): \\((30-10) + (25-10) + (20-10) = 20 + 15 + 10 = \\$45 > \\$35\\).',
      },
      {
        blockId: 'E1',
        type: 'num',
        prompt: 'Un lago de acceso libre produce \\(F(n) = 24n - n^2\\) (miles $) y operar cada lancha cuesta $4 mil. ¿Cuál es el número óptimo de lanchas \\(n^*\\) que maximiza la ganancia neta social?',
        inputLabel: 'Lanchas óptimas n*',
        unit: 'lanchas',
        expected: 10,
        placeholder: '10',
        explanation: '\\(\\mathrm{IMg}(n) = 24 - 2n = 4 \\Rightarrow 2n = 20 \\Rightarrow n^* = 10\\).',
      },
      {
        blockId: 'E1',
        type: 'num',
        prompt: 'En el mismo lago \\(F(n) = 24n - n^2\\) con costo $4 mil por lancha, ¿qué monto de licencia anual (miles $) debe cobrar la autoridad para que bajo acceso libre entren exactamente las 10 lanchas óptimas?',
        inputLabel: 'Licencia óptima τ*',
        unit: 'miles $',
        expected: 10,
        placeholder: '10',
        explanation: 'En \\(n^*=10\\), la captura promedio vale \\(\\mathrm{IMe}(10) = 24 - 10 = 14\\). Licencia \\(= 14 - 4 = 10\\).',
      },
      {
        blockId: 'E1',
        kind: 'E1 · E. Ostrom & M. Sandel',
        prompt: '¿Qué demostraron Elinor Ostrom (§4.6) y Michael Sandel (Vídeo U10) respectivamente?',
        options: [
          'Ostrom probó que todo recurso común exige privatización total; Sandel propuso subastar votos.',
          'Ostrom demostró que las comunidades evitan la tragedia con reglas de autogobierno, monitoreo y sanciones; Sandel mostró que monetizar bienes cívicos corrompe normas sociales.',
          'Ambos concluyeron que el polizón desaparece si el gobierno imprime dinero.',
        ],
        answer: 1,
        explanation: 'Son dos de las lecturas centrales del Bloque D integradas en la evaluación.',
      },

      // E2 (5 preguntas)
      {
        blockId: 'E2',
        type: 'num',
        prompt: 'Una emprendedora tiene ingresos de $1,500, costos explícitos de $1,150, renuncia a un sueldo gerencial de $300 y a un rendimiento de $40 sobre capital propio (miles $). Calcula su <strong>beneficio económico</strong>.',
        inputLabel: 'Beneficio económico',
        unit: 'miles $',
        expected: 10,
        placeholder: '10',
        explanation: '\\(\\pi_{\\text{cont}} = 350\\); costos implícitos \\(= 300 + 40 = 340 \\Rightarrow \\pi_{\\text{econ}} = 350 - 340 = 10\\).',
      },
      {
        blockId: 'E2',
        type: 'num',
        prompt: 'Una cocina paga $120 de renta fija y $200 por cocinera. Con 3 cocineras produce 90 comidas al día. ¿Cuál es el Costo Total Medio (CMe) por comida con 3 cocineras?',
        inputLabel: 'CMe (3 cocineras)',
        unit: '$/comida',
        expected: 8,
        placeholder: '8',
        explanation: '\\(CT = 120 + 200(3) = 720 \\Rightarrow CMe = 720 / 90 = \\$8\\).',
      },
      {
        blockId: 'E2',
        type: 'num',
        prompt: 'Una empresa competitiva tiene \\(CMg(q) = 3q^2 - 20q + 40\\), \\(\\min CVMe = 15\\) y \\(\\min CMe = 28\\). Si el precio por unidad es \\(P = 72\\), ¿cuántas unidades \\(q\\) produce para maximizar beneficios?',
        inputLabel: 'Cantidad óptima q',
        unit: 'unidades',
        expected: 8,
        placeholder: '8',
        explanation: '\\(3q^2 - 20q + 40 = 72 \\Rightarrow 3q^2 - 20q - 32 = 0 \\Rightarrow (3q+4)(q-8)=0 \\Rightarrow q = 8\\) (verificación: \\(3(64)-160+40=72\\)).',
      },
      {
        blockId: 'E2',
        kind: 'E2 · Cierre CP vs. Salida LP',
        prompt: 'En competencia perfecta con \\(\\min CVMe = 15\\) y \\(\\min CMe = 28\\), ¿en qué rango de precios sigue produciendo en corto plazo aunque tenga pérdidas?',
        options: [
          'En ningún rango: en cuanto tiene pérdidas debe cerrar inmediatamente.',
          'Cuando \\(15 \\le P < 28\\), porque los ingresos cubren todos los costos variables y dejan un margen para amortizar costos fijos hundidos.',
          'Cuando \\(P < 15\\), porque el precio está bajo.',
        ],
        answer: 1,
        explanation: 'La curva de oferta de corto plazo es \\(CMg \\ge \\min CVMe\\).',
      },
      {
        blockId: 'E2',
        kind: 'E2 · Geometría de costos (Ampliación 7.4)',
        prompt: 'Sobre la relación entre el Costo Marginal (CMg) y el Costo Total Medio (CMe), es matemáticamente cierto que:',
        options: [
          'Cuando CMg sube, el CMe siempre sube sin importar si CMg es menor o mayor a CMe.',
          'CMg corta a CMe exactamente en el punto mínimo de CMe (la escala eficiente).',
          'CMe es siempre inferior a CVMe.',
        ],
        answer: 1,
        explanation: 'Mientras \\(CMg < CMe\\), CMe baja; cuando \\(CMg > CMe\\), CMe sube; por tanto se cruzan en el mínimo de CMe.',
      },

      // E3 (5 preguntas)
      {
        blockId: 'E3',
        type: 'num',
        prompt: 'Un monopolista enfrenta la demanda \\(P = 100 - 2Q\\) y tiene costo marginal constante \\(CMg = 20\\). Calcula la <strong>cantidad monopolista</strong> \\(Q_m\\).',
        inputLabel: 'Cantidad monopolio Qm',
        unit: 'u',
        expected: 20,
        placeholder: '20',
        explanation: '\\(IMg = 100 - 4Q = 20 \\Rightarrow 4Q = 80 \\Rightarrow Q_m = 20\\) (con \\(P_m = 60\\)).',
      },
      {
        blockId: 'E3',
        type: 'num',
        prompt: 'Para el mismo monopolista (\\(P = 100 - 2Q\\), \\(CMg = 20\\), \\(Q_m = 20, P_m = 60\\)), calcula la Pérdida Irrecuperable de Eficiencia (PIE) respecto a la competencia (\\(Q_c = 40\\)).',
        inputLabel: 'PIE del monopolio',
        unit: '$',
        expected: 400,
        placeholder: '400',
        explanation: '\\(\\mathrm{PIE} = \\frac{1}{2}(60 - 20)(40 - 20) = \\frac{1}{2}(40)(20) = 400\\).',
      },
      {
        blockId: 'E3',
        type: 'num',
        prompt: 'En un mercado con 4 operadores de cuotas 50%, 25%, 15% y 10%, las dos empresas de 25% y 15% proponen fusionarse. ¿En cuánto sube el índice IHH por la fusión?',
        inputLabel: 'Incremento ΔIHH',
        unit: 'puntos',
        expected: 750,
        placeholder: '750',
        explanation: '\\(\\Delta\\mathrm{IHH} = 2 \\times 25 \\times 15 = 750\\) puntos.',
      },
      {
        blockId: 'E3',
        kind: 'E3 · Monopolio Natural (Tarea Bloque E Prob. 4)',
        prompt: 'Una red municipal de agua potable tiene costo fijo \\(CF = 4,500\\) y \\(CMg = 10\\) constante. Si un regulador obliga a cobrar \\(P = CMg = 10\\), ¿qué ocurre con la empresa?',
        options: [
          'Obtiene beneficios económicos máximos.',
          'Incurre en una pérdida igual al costo fijo ($4,500), por lo que requiere subsidio público o pasar a regulación por costo medio (\\(P = CMe\\)).',
          'Elimina las economías de escala inmediatamente.',
        ],
        answer: 1,
        explanation: 'Como \\(CMe = 10 + 4500/Q > 10\\), fijar \\(P = CMg\\) impide cubrir el costo fijo de la infraestructura.',
      },
      {
        blockId: 'E3',
        kind: 'E3 · Monopsonio laboral (Tarea Bloque E Prob. 5)',
        prompt: 'La única empacadora de un municipio enfrenta oferta laboral \\(w = 80 + 2L\\) (con \\(CMg_L = 80 + 4L\\)) y \\(VPMg_L = 320 - 2L\\). Frente a competencia perfecta (\\(L_c=60, w_c=200\\)), el monopsonista:',
        options: [
          'Contrata menos trabajadores (\\(L_m = 40\\)) y paga un salario menor (\\(w_m = 160\\)); un salario mínimo de $200 aumentaría el empleo hasta 60.',
          'Contrata más trabajadores que en competencia.',
          'Siempre reduce el empleo ante cualquier salario mínimo.',
        ],
        answer: 0,
        explanation: '\\(80 + 4L = 320 - 2L \\Rightarrow 6L = 240 \\Rightarrow L_m = 40\\) y \\(w_m = 80 + 80 = 160\\). Fijar salario mínimo en 200 devuelve \\(L\\) a 60.',
      },

      // E4 (5 preguntas)
      {
        blockId: 'E4',
        type: 'num',
        prompt: 'En una Curva de Lorenz el área \\(A\\) entre la diagonal de 45° y la curva mide 0.215. ¿Cuánto vale el Coeficiente de Gini exacto?',
        inputLabel: 'Coeficiente de Gini',
        unit: 'índice',
        expected: 0.43,
        absTol: 0.01,
        placeholder: '0.43',
        explanation: '\\(G = 2A = 2(0.215) = 0.43\\).',
      },
      {
        blockId: 'E4',
        type: 'num',
        prompt: 'En un país hipotético (Ampliación 2.2 CORE Macro), el ingreso nacional es $2,000 millones y los salarios totales pagados suman $860 millones. ¿Qué porcentaje del ingreso corresponde a beneficios y rentas del capital (%)?',
        inputLabel: 'Participación beneficios (%)',
        unit: '%',
        expected: 57,
        placeholder: '57',
        explanation: 'Beneficios = \\(2,000 - 860 = 1,140\\); participación \\(= (1,140 / 2,000) \\times 100 = 57\\%\\).',
      },
      {
        blockId: 'E4',
        kind: 'E4 · Medición de Pobreza (CONEVAL)',
        prompt: '¿Qué combina el enfoque de pobreza multidimensional de México (CONEVAL) respecto al enfoque tradicional unidimensional?',
        options: [
          'Únicamente mide si el hogar tiene computadora en casa.',
          'Cruza la línea de bienestar por ingreso con seis carencias sociales (rezago educativo, salud, seguridad social, vivienda, servicios básicos y alimentación).',
          'Mide únicamente el Coeficiente de Gini del 1% más rico.',
        ],
        answer: 1,
        explanation: 'Estar en pobreza multidimensional exige tener ingreso inferior a la línea de bienestar y al menos una carencia social.',
      },
      {
        blockId: 'E4',
        kind: 'E4 · Eficiencia vs. Equidad',
        prompt: 'Una ciudad recibe 400 solicitudes para 100 permisos de mercado y decide entre subastarlos o sortearlos (Parcial 2A Sección II). Desde el punto de vista económico:',
        options: [
          'La subasta asigna los permisos a quienes tienen mayor disposición a pagar (más eficiente bajo igualdad de acceso al crédito), mientras el sorteo responde a argumentos de equidad de oportunidades.',
          'El sorteo siempre maximiza el excedente total.',
          'La subasta elimina cualquier desigualdad de ingresos.',
        ],
        answer: 0,
        explanation: 'La eficiencia depende de disposición a pagar si no hay restricciones de liquidez ni asimetrías extremas de riqueza; la justicia depende de juicios normativos.',
      },
      {
        blockId: 'E4',
        kind: 'E4 · Trabajo forzoso y Movilidad (CORE §5.6)',
        prompt: 'Según la evidencia histórica discutida en CORE Micro §5.6 ("La larga sombra del trabajo forzoso"), las instituciones extractivas del pasado:',
        options: [
          'Desaparecen por completo en cuanto se aprueba una constitución moderna.',
          'Pueden persistir durante generaciones moldeando niveles más bajos de confianza, bienes públicos y movilidad social en las regiones afectadas.',
          'Garantizan un Gini igual a cero en la actualidad.',
        ],
        answer: 1,
        explanation: 'La historia institucional explica persistencia regional de pobreza y desigualdad.',
      },

      // E5 (5 preguntas)
      {
        blockId: 'E5',
        type: 'num',
        prompt: 'Cuentas nacionales: \\(C = 650\\), \\(I = 220\\), \\(G = 140\\), \\(X = 160\\), \\(M = 190\\), y además hay transferencias de pensiones por 90. Calcula el PIB total \\(Y\\).',
        inputLabel: 'PIB total (Y)',
        unit: 'u.m.',
        expected: 980,
        placeholder: '980',
        explanation: '\\(Y = 650 + 220 + 140 + (160 - 190) = 980\\). Las pensiones NO entran en \\(G\\).',
      },
      {
        blockId: 'E5',
        type: 'num',
        prompt: 'Cadena productiva (Ampliación 3.3): Minera vende hierro en $200; Acerera lo funde y vende acero en $520; Automotriz fabrica un vehículo y lo vende al consumidor en $950. Calcula el <strong>Valor Añadido</strong> que aporta específicamente la Acerera.',
        inputLabel: 'Valor Añadido Acerera',
        unit: '$',
        expected: 320,
        placeholder: '320',
        explanation: '\\(\\mathrm{VA}_{\\text{acerera}} = 520 - 200 = \\$320\\). (Suma total de VA: \\(200 + 320 + 430 = 950\\)).',
      },
      {
        blockId: 'E5',
        type: 'num',
        prompt: 'Año base 2025: 100 camisas ($10) y 20 mesas ($50). En 2026: 120 camisas ($12) y 25 mesas ($60). Calcula el <strong>PIB Real de 2026</strong> a precios de 2025.',
        inputLabel: 'PIB Real 2026',
        unit: '$',
        expected: 2450,
        placeholder: '2450',
        explanation: '\\(\\mathrm{PIB}_{R,2026} = 10(120) + 50(25) = 1,200 + 1,250 = \\$2,450\\).',
      },
      {
        blockId: 'E5',
        type: 'num',
        prompt: 'Con \\(\\mathrm{PIB}_N = 2,940\\) y \\(\\mathrm{PIB}_R = 2,450\\) en 2026, calcula el Deflactor del PIB en 2026.',
        inputLabel: 'Deflactor 2026',
        unit: 'índice',
        expected: 120,
        placeholder: '120',
        explanation: '\\(D_{2026} = 100 \\times (2,940 / 2,450) = 120\\).',
      },
      {
        blockId: 'E5',
        kind: 'E5 · FRED y Límites del PIB',
        prompt: 'Al consultar el PIB de México o EE. UU. en FRED (CORE Ej. 3.4) y compararlo con bienestar (Mankiw Cap. 23), ¿qué afirmación es correcta?',
        options: [
          'El PIB incluye el valor del ocio y resta automáticamente la contaminación ambiental.',
          'Debemos usar PIB real per cápita para corregir precios y población, teniendo presente que deja fuera trabajo doméstico no remunerado, deterioro ecológico y desigualdad.',
          'El PIB nominal es siempre mejor que el PIB real para comparar décadas distintas.',
        ],
        answer: 1,
        explanation: 'Síntesis exacta de Cap. 23 de Mankiw y Ejercicio 3.4 de CORE.',
      },

      // E6 (5 preguntas)
      {
        blockId: 'E6',
        type: 'num',
        prompt: 'Canasta INPC fija: 5 cuadernos y 5 plumas. En 2025 (base): cuaderno $12, pluma $8. En 2026: cuaderno $15, pluma $10. Calcula el <strong>INPC de 2026</strong>.',
        inputLabel: 'INPC 2026',
        unit: 'índice',
        expected: 125,
        placeholder: '125',
        explanation: 'Costo 2025 = \\(5(12)+5(8)=100\\). Costo 2026 = \\(5(15)+5(10)=125 \\Rightarrow \\mathrm{INPC}=125\\).',
      },
      {
        blockId: 'E6',
        type: 'num',
        prompt: 'El INPC subió de 125 en 2026 a 140 en 2027. ¿Cuál fue la tasa de inflación del INPC en 2027 (%)?',
        inputLabel: 'Inflación 2027 (%)',
        unit: '%',
        expected: 12,
        placeholder: '12',
        explanation: '\\(\\pi_{2027} = \\frac{140 - 125}{125} \\times 100 = \\frac{15}{125} \\times 100 = 12\\%\\).',
      },
      {
        blockId: 'E6',
        type: 'num',
        prompt: 'En 1985 un libro costaba $50 cuando el INPC era 20. Hoy el INPC es 160. ¿A cuántos pesos de hoy equivale aquel libro de 1985?',
        inputLabel: 'Precio equivalente hoy',
        unit: '$',
        expected: 400,
        placeholder: '400',
        explanation: '\\(50 \\times (160 / 20) = 50 \\times 8 = \\$400\\).',
      },
      {
        blockId: 'E6',
        type: 'num',
        prompt: 'Un pagaré ofrece tasa nominal \\(i = 21\\%\\) cuando la inflación es \\(\\pi = 10\\%\\). Calcula la tasa real <strong>exacta</strong> de Fisher (%) usando \\(r = \\frac{1+i}{1+\\pi} - 1\\).',
        inputLabel: 'Tasa real exacta (%)',
        unit: '%',
        expected: 10,
        absTol: 0.15,
        placeholder: '10',
        explanation: '\\(r = \\frac{1.21}{1.10} - 1 = 1.10 - 1 = 10.0\\%\\) (la aproximación simple daría 11%).',
      },
      {
        blockId: 'E6',
        kind: 'E6 · Contraste INPC vs. Deflactor & Stantcheva',
        prompt: 'Si cae 20% el precio del trigo importado para hacer pan de mesa familiar y sube 15% el precio de camiones de carga fabricados en Guanajuato para uso industrial:',
        options: [
          'El trigo importado presiona a la baja al INPC sin afectar al Deflactor; los camiones nacionales elevan al Deflactor sin entrar al INPC.',
          'Ambos choques afectan únicamente al INPC.',
          'El Deflactor del PIB incluye bienes de consumo importados en su canasta fija.',
        ],
        answer: 0,
        explanation: 'Aplica siempre la doble regla: consumo (con importados) → INPC; producción doméstica (con bienes de capital) → Deflactor.',
      },
    ],

    integration: {
      blockId: 'E3',
      title: 'Integración Micro + Macro (Bloques E–F): Poder de Mercado, Salarios Reales y Cuentas Nacionales',
      prompt:
        'Un monopolista abastece un bien básico con demanda \\(P = 120 - 2Q\\) y \\(CMg = 20\\). En ese año, el Deflactor del PIB es 120 (año base = 100), el \\(\\mathrm{PIB}_N = 2,400\\), y un trabajador gana \\(W_{\\text{nom}} = \\$13,200\\) cuando el INPC = 110. Calcula: (a) cantidad de monopolio \\(Q_m\\), (b) precio monopolista \\(P_m\\), (c) \\(\\mathrm{PIB}_R\\) en pesos del año base, y (d) salario real \\(W_{\\text{real}}\\) en pesos base.',
      inputs: [
        { label: '(a) Cantidad monopolio Qm', unit: 'u', expected: 25 },
        { label: '(b) Precio monopolio Pm ($)', unit: '$', expected: 70 },
        { label: '(c) PIB Real ($ año base)', unit: '$', expected: 2000 },
        { label: '(d) Salario real ($ año base)', unit: '$', expected: 12000 },
      ],
      hints: [
        '\\(IMg = 120 - 4Q = 20 \\Rightarrow Q_m = 25\\); evalúa \\(P = 120 - 2(25)\\).',
        '\\(\\mathrm{PIB}_R = \\mathrm{PIB}_N / (D_t / 100) = 2400 / 1.20\\). \\(W_{\\text{real}} = 13200 / 1.10\\).',
      ],
      solution:
        '<p>(a) \\(Q_m = 25\\). (b) \\(P_m = 70\\). (c) \\(\\mathrm{PIB}_R = 2,400 / 1.20 = \\$2,000\\). (d) \\(W_{\\text{real}} = 13,200 / 1.10 = \\$12,000\\).</p>',
    },

    essay: {
      blockId: 'E6',
      title: 'Juicio Crítico CIDE: Regulación de mercados vs. Poder adquisitivo y Bienestar',
      prompt:
        'Un gobierno enfrenta reclamos por precios altos en bienes básicos: un asesor propone fijar precios máximos universales y publicar solo el crecimiento del PIB nominal; otro propone política de competencia (COFECE) junto con transferencias indexadas al INPC. Evalúa ambas propuestas.',
      criteria: [
        '(i) Identificar ganadores y perdedores de fijar precios máximos vs. promover entrada/sancionar colusión (gas LP/monopolios).',
        '(ii) Presentar el mejor argumento a favor de cada estrategia (steelmanning).',
        '(iii) Distinguir claramente entre eficiencia de Pareto, equidad (Lorenz/Gini) y medición real (PIB real, Deflactor vs. INPC, \\(W_{\\text{real}}\\), Stantcheva).',
        '(iv) Indicar qué datos concretos (COFECE, IHH, INPC subyacente/no subyacente, salario real, ENIGH) zanjarían la política.',
      ],
      modelGuide:
        '<ul>' +
        '<li><strong>Precios máximos vs. Competencia:</strong> un tope rígido por debajo del costo competitivo crea desabasto y mercado negro; sancionar cárteles (COFECE) y bajar barreras reduce el margen de Lerner de forma sostenible.</li>' +
        '<li><strong>Medición e indexación:</strong> usar PIB nominal oculta la inflación; indexar transferencias y analizar el INPC (cuidando sesgos de canasta fija) protege el salario real de los deciles bajos analizados por Lustig y Esquivel.</li>' +
        '<li><strong>Evidencia decisiva:</strong> evolución del índice IHH, márgenes sobre costo marginal, inventarios regionales y encuestas de gasto ENIGH/CONEVAL.</li>' +
        '</ul>',
    },
  },
};
