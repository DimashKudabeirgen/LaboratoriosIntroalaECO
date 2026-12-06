/**
 * superlab-microeconomia/content/tablas.js
 * 3 Tablas Interactivas CIDE extraidas directamente de tus tareas reales:
 *  1) Ventaja Comparativa (Tarea 2, P1: Norte vs Sur)
 *  2) Bienestar con Externalidad Negativa (Tarea 5, P1: Ladrilleras del Bajio)
 *  3) Produccion y Costos (Bloque E, P1: Cocina Economica)
 */

export const TABLAS_MICRO = [
  {
    id: 'costos-cocina',
    blockId: 'E',
    color: '#a78bfa',
    title: 'Producción y Costos · Cocina Económica (Bloque E, P1)',
    schema: {
      intro:
        'Datos reales de tu Tarea Bloque E (Problema 1): costo fijo \\(CF = 120\\) pesos/día, salario \\(w = 200\\) pesos diarios por cocinera. Llena \\(PMg\\), \\(CT\\), \\(CMe\\), \\(CVMe\\) y \\(CMg = w/PMg\\).',
      columns: [
        { label: 'Cocineras (L)', definition: 'Insumo trabajo variable por día.', formula: '\\(L \\in \\{1,2,3,4,5\\}\\)', units: 'cocineras', interpretation: 'Al aumentar L con capital fijo aparece producto marginal decreciente.' },
        { label: 'Comidas (Q)', definition: 'Producción total diaria de comidas corridas.', formula: '\\(Q = f(L)\\)', units: 'comidas/día', interpretation: 'Crece pero cada vez a menor ritmo.' },
        { label: 'PMg', definition: 'Comidas adicionales que aporta la última cocinera.', formula: '\\(\\mathrm{PMg} = \\frac{\\Delta Q}{\\Delta L}\\)', units: 'comidas/cocinera', interpretation: 'Baja de 40 a 5: rendimientos marginales decrecientes.' },
        { label: 'CT', definition: 'Costo total diario (fijo + variable).', formula: '\\(CT = CF + wL = 120 + 200L\\)', units: 'pesos/día', interpretation: 'Sube exactamente $200 por cada cocinera extra.' },
        { label: 'CMe', definition: 'Costo total promedio por comida.', formula: '\\(CMe = \\frac{CT}{Q}\\)', units: 'pesos/comida', interpretation: 'Tiene forma de U; su mínimo marca la escala eficiente.' },
        { label: 'CVMe', definition: 'Costo variable promedio por comida.', formula: '\\(CVMe = \\frac{wL}{Q}\\)', units: 'pesos/comida', interpretation: 'Determina el punto de cierre en el corto plazo.' },
        { label: 'CMg', definition: 'Costo marginal por comida adicional.', formula: '\\(CMg = \\frac{w}{\\mathrm{PMg}} = \\frac{\\Delta CT}{\\Delta Q}\\)', units: 'pesos/comida', interpretation: 'Cuando PMg cae, CMg sube inversamente.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '1' },
            { type: 'exogenous', display: '40' },
            { type: 'calc', display: '40', expected: 40, inputs: ['0-1'], recipe: '\\(40 - 0 = 40\\)', hint: 'Con 0 cocineras hay 0 comidas; con 1 hay 40.' },
            { type: 'calc', display: '320', expected: 320, inputs: ['0-0'], recipe: '\\(120 + 200(1) = 320\\)', hint: 'Suma \\(CF = 120\\) más \\(200 \\times 1\\).' },
            { type: 'calc', display: '8.00', expected: 8, inputs: ['0-3', '0-1'], recipe: '\\(320 / 40 = 8.00\\)', hint: 'Divide \\(CT / Q\\).' },
            { type: 'calc', display: '5.00', expected: 5, inputs: ['0-1'], recipe: '\\(200 / 40 = 5.00\\)', hint: 'Divide \\(CV = 200\\) entre \\(Q = 40\\).' },
            { type: 'calc', display: '5.00', expected: 5, inputs: ['0-2'], recipe: '\\(200 / 40 = 5.00\\)', hint: 'Calcula \\(w / PMg = 200 / 40\\).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2' },
            { type: 'exogenous', display: '70' },
            { type: 'calc', display: '30', expected: 30, inputs: ['0-1', '1-1'], recipe: '\\(70 - 40 = 30\\)', hint: 'Resta \\(Q(2) - Q(1)\\).' },
            { type: 'calc', display: '520', expected: 520, inputs: ['0-3'], recipe: '\\(120 + 200(2) = 520\\)', hint: '\\(120 + 400\\).' },
            { type: 'calc', display: '7.43', expected: 7.43, absTol: 0.08, inputs: ['1-3', '1-1'], recipe: '\\(520 / 70 \\approx 7.43\\)', hint: 'Divide \\(520 / 70\\). Nota que \\(CMg < CMe\\), por eso \\(CMe\\) baja!' },
            { type: 'calc', display: '5.71', expected: 5.71, absTol: 0.08, inputs: ['1-1'], recipe: '\\(400 / 70 \\approx 5.71\\)', hint: 'Divide \\(400 / 70\\).' },
            { type: 'calc', display: '6.67', expected: 6.67, absTol: 0.08, inputs: ['1-2'], recipe: '\\(200 / 30 \\approx 6.67\\)', hint: 'Calcula \\(200 / 30\\).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '3' },
            { type: 'exogenous', display: '90' },
            { type: 'calc', display: '20', expected: 20, inputs: ['1-1', '2-1'], recipe: '\\(90 - 70 = 20\\)', hint: 'Resta \\(90 - 70\\).' },
            { type: 'calc', display: '720', expected: 720, inputs: ['1-3'], recipe: '\\(120 + 200(3) = 720\\)', hint: '\\(120 + 600\\).' },
            { type: 'calc', display: '8.00', expected: 8, inputs: ['2-3', '2-1'], recipe: '\\(720 / 90 = 8.00\\)', hint: 'Divide \\(720 / 90\\). Ahora \\(CMg = 10 > CMe\\), así que \\(CMe\\) empieza a subir.' },
            { type: 'calc', display: '6.67', expected: 6.67, absTol: 0.08, inputs: ['2-1'], recipe: '\\(600 / 90 \\approx 6.67\\)', hint: 'Divide \\(600 / 90\\).' },
            { type: 'calc', display: '10.00', expected: 10, inputs: ['2-2'], recipe: '\\(200 / 20 = 10.00\\)', hint: 'Calcula \\(200 / 20\\).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '4' },
            { type: 'exogenous', display: '100' },
            { type: 'calc', display: '10', expected: 10, inputs: ['2-1', '3-1'], recipe: '\\(100 - 90 = 10\\)', hint: 'Resta \\(100 - 90\\).' },
            { type: 'calc', display: '920', expected: 920, inputs: ['2-3'], recipe: '\\(120 + 200(4) = 920\\)', hint: '\\(120 + 800\\).' },
            { type: 'calc', display: '9.20', expected: 9.2, inputs: ['3-3', '3-1'], recipe: '\\(920 / 100 = 9.20\\)', hint: 'Divide \\(920 / 100\\).' },
            { type: 'calc', display: '8.00', expected: 8, inputs: ['3-1'], recipe: '\\(800 / 100 = 8.00\\)', hint: 'Divide \\(800 / 100\\).' },
            { type: 'calc', display: '20.00', expected: 20, inputs: ['3-2'], recipe: '\\(200 / 10 = 20.00\\)', hint: 'Calcula \\(200 / 10\\).' },
          ],
        },
      ],
    },
  },
  {
    id: 'externalidad-ladrilleras',
    blockId: 'D',
    color: '#fb7185',
    title: 'Externalidad y Pigou · Ladrilleras del Bajío (Tarea 5, P1)',
    schema: {
      intro:
        'Datos reales de tu Tarea 5 (Problema 1): \\(Q_d = 200 - 2P\\), \\(Q_s = 2P - 40\\), daño externo \\(e = 10\\) por millar. Equilibrio libre: \\(P_m = 60, Q_m = 80\\). Con impuesto pigouviano \\(t = 10\\): \\(P_c = 65, P_v = 55, Q^* = 70\\).',
      columns: [
        { label: 'Componente', definition: 'Grupo económico o métrica de bienestar social.', formula: '\\(W = \\EC + \\EP + \\Rec - \\text{Daño}\\)', units: 'Categoría', interpretation: 'Incluye explícitamente el daño a terceros.' },
        { label: 'Sin impuesto (Q = 80)', definition: 'Equilibrio privado ignorando el humo.', formula: '\\(P_m = 60, Q_m = 80\\)', units: 'Pesos ($)', interpretation: 'Produce 10 millares de más sobre el óptimo social.' },
        { label: 'Con Pigou (t = 10, Q = 70)', definition: 'Equilibrio con impuesto igual al daño marginal.', formula: '\\(P_c = 65, P_v = 55, Q^* = 70\\)', units: 'Pesos ($)', interpretation: 'Alcanza el máximo bienestar social.' },
        { label: 'Cambio (Δ)', definition: 'Diferencia entre el óptimo pigouviano y el mercado libre.', formula: '\\(\\Delta = \\text{Con } t - \\text{Sin } t\\)', units: 'Pesos ($)', interpretation: 'Demuestra que \\(\\Delta W = +50\\) aunque bajen \\(\\EC\\) y \\(\\EP\\).' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Excedente del Consumidor (EC)' },
            { type: 'exogenous', display: '1600' },
            { type: 'calc', display: '1225', expected: 1225, inputs: ['0-1'], recipe: '\\(\\frac{1}{2}(70)(100 - 65) = 35 \\times 35 = 1225\\)', hint: 'Demanda inversa \\(P = 100 - Q/2\\); triángulo con base 70 y altura \\(100 - 65 = 35\\).' },
            { type: 'calc', display: '-375', expected: -375, inputs: ['0-1', '0-2'], recipe: '\\(1225 - 1600 = -375\\)', hint: 'Resta 1600 a 1225.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Excedente del Productor (EP)' },
            { type: 'exogenous', display: '1600' },
            { type: 'calc', display: '1225', expected: 1225, inputs: ['1-1'], recipe: '\\(\\frac{1}{2}(70)(55 - 20) = 35 \\times 35 = 1225\\)', hint: 'Oferta inversa \\(P = 20 + Q/2\\); base 70, altura \\(55 - 20 = 35\\).' },
            { type: 'calc', display: '-375', expected: -375, inputs: ['1-1', '1-2'], recipe: '\\(1225 - 1600 = -375\\)', hint: 'Resta 1600 a 1225.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Recaudación (Rec)' },
            { type: 'exogenous', display: '0' },
            { type: 'calc', display: '700', expected: 700, inputs: ['2-1'], recipe: '\\(10 \\times 70 = 700\\)', hint: 'Multiplica \\(t = 10\\) por \\(Q^* = 70\\).' },
            { type: 'calc', display: '+700', expected: 700, inputs: ['2-1', '2-2'], recipe: '\\(700 - 0 = +700\\)', hint: 'Pasa de 0 a 700.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Daño a vecinos (−e·Q)' },
            { type: 'exogenous', display: '-800' },
            { type: 'calc', display: '-700', expected: -700, inputs: ['3-1'], recipe: '\\(-10 \\times 70 = -700\\)', hint: 'Cada millar causa $10 de daño (escribe signo negativo).' },
            { type: 'calc', display: '+100', expected: 100, inputs: ['3-1', '3-2'], recipe: '\\(-700 - (-800) = +100\\)', hint: 'El daño cae en $100 (ahorro de daño = +100).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Bienestar Social (W)' },
            { type: 'exogenous', display: '2400' },
            { type: 'calc', display: '2450', expected: 2450, inputs: ['0-2', '1-2', '2-2', '3-2'], recipe: '\\(1225 + 1225 + 700 - 700 = 2450\\)', hint: 'Suma EC + EP + Rec − Daño.' },
            { type: 'calc', display: '+50', expected: 50, inputs: ['4-1', '4-2'], recipe: '\\(2450 - 2400 = +50 = \\frac{1}{2}(10)(80 - 70)\\)', hint: 'Coincide exactamente con el triángulo de ganancia \\(\\frac{1}{2}(10)(10) = 50\\).' },
          ],
        },
      ],
    },
  },
  {
    id: 'ventaja-comparativa',
    blockId: 'A',
    color: '#38bdf8',
    title: 'Ventaja Comparativa · Norte vs. Sur (Tarea 2, P1)',
    schema: {
      intro:
        'Datos reales de tu Tarea 2 (Problema 1): con la misma dotación de trabajo, Norte produce 300 t de maíz o 60 t de café; Sur produce 200 t de maíz o 100 t de café.',
      columns: [
        { label: 'Región', definition: 'Economía analizada.', formula: '—', units: 'Región', interpretation: 'Cada región tiene ventaja comparativa en exactamente un bien.' },
        { label: 'Máx. Maíz', definition: 'Producción máxima si dedica 100% del trabajo a maíz.', formula: '\\(M_{\\max}\\)', units: 'toneladas', interpretation: 'Indica ventaja absoluta en maíz (Norte).' },
        { label: 'Máx. Café', definition: 'Producción máxima si dedica 100% del trabajo a café.', formula: '\\(C_{\\max}\\)', units: 'toneladas', interpretation: 'Indica ventaja absoluta en café (Sur).' },
        { label: 'CO de 1 t Café (en Maíz)', definition: 'Toneladas de maíz sacrificadas por producir 1 t de café.', formula: '\\(\\mathrm{CO}(\\text{Café}) = \\frac{M_{\\max}}{C_{\\max}}\\)', units: 't maíz / t café', interpretation: 'Quien tenga el menor valor tiene ventaja comparativa en café.' },
        { label: 'CO de 1 t Maíz (en Café)', definition: 'Toneladas de café sacrificadas por producir 1 t de maíz.', formula: '\\(\\mathrm{CO}(\\text{Maíz}) = \\frac{C_{\\max}}{M_{\\max}}\\)', units: 't café / t maíz', interpretation: 'Es el recíproco exacto de la columna anterior.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Región Norte' },
            { type: 'exogenous', display: '300' },
            { type: 'exogenous', display: '60' },
            { type: 'calc', display: '5.0', expected: 5, inputs: ['0-1', '0-2'], recipe: '\\(300 / 60 = 5\\) t maíz por t de café', hint: 'Divide maíz máximo (300) entre café máximo (60).' },
            { type: 'calc', display: '0.20', expected: 0.2, absTol: 0.02, inputs: ['0-1', '0-2'], recipe: '\\(60 / 300 = 0.20\\) t café por t de maíz', hint: 'Recíproco: \\(60 / 300 = 1/5 = 0.20\\).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Región Sur' },
            { type: 'exogenous', display: '200' },
            { type: 'exogenous', display: '100' },
            { type: 'calc', display: '2.0', expected: 2, inputs: ['1-1', '1-2'], recipe: '\\(200 / 100 = 2\\) t maíz por t de café', hint: 'Divide 200 entre 100. Al ser menor (2 < 5), Sur tiene ventaja comparativa en café.' },
            { type: 'calc', display: '0.50', expected: 0.5, absTol: 0.02, inputs: ['1-1', '1-2'], recipe: '\\(100 / 200 = 0.50\\) t café por t de maíz', hint: 'Divide 100 entre 200. Rango de intercambio: entre 2 y 5 t de maíz por 1 t de café.' },
          ],
        },
      ],
    },
  },
];
