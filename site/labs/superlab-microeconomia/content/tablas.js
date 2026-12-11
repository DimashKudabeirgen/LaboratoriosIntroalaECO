/**
 * superlab-microeconomia/content/tablas.js
 * 6 Tablas Interactivas CIDE (una por cada bloque A-F) extraidas directamente de tareas y examenes reales:
 *  1) Bloque A · Ventaja Comparativa (Tarea 2, P1: Norte vs Sur)
 *  2) Bloque B · Demanda Lineal, Elasticidad Puntual e Ingreso Total (Mankiw Cap. 5)
 *  3) Bloque C · Cuadre de Bienestar Fiscal con Impuesto (Parcial 2A III.1: Cuadernos)
 *  4) Bloque D · Bienestar con Externalidad Negativa (Tarea 5, P1: Ladrilleras del Bajio)
 *  5) Bloque E · Produccion y Costos (Bloque E, P1: Cocina Economica)
 *  6) Bloque F · Curva de Lorenz por Trapecios y Gini (Lectura Desigualdad 2026)
 */

export const TABLAS_MICRO = [
  {
    id: 'ventaja-comparativa',
    blockId: 'A',
    color: '#38bdf8',
    title: 'A · Ventaja Comparativa: Norte vs. Sur (Tarea 2, P1)',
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
  {
    id: 'elasticidad-ingreso-b',
    blockId: 'B',
    color: '#34d399',
    title: 'B · Elasticidad Puntual e Ingreso Total (Mankiw Cap. 5)',
    schema: {
      intro:
        'Dada la curva de demanda lineal \\(Q_d = 100 - 2P\\), evalúa cómo cambia la elasticidad precio puntual \\(|\\varepsilon_d| = 2 \\cdot (P / Q)\\) y el Ingreso Total (\\(IT = P \\cdot Q\\)) a lo largo de la recta.',
      columns: [
        { label: 'Precio (P)', definition: 'Precio de mercado elegido sobre la demanda.', formula: '\\(P\\)', units: '$', interpretation: 'Variable independiente que desliza el punto sobre la recta fija.' },
        { label: 'Cantidad (Q)', definition: 'Cantidad demandada a ese precio.', formula: '\\(Q = 100 - 2P\\)', units: 'unidades', interpretation: 'Cae linealmente en 2 unidades por cada $1 adicional.' },
        { label: 'Ingreso Total (IT)', definition: 'Gasto total de compradores e ingreso de vendedores.', formula: '\\(IT = P \\cdot Q\\)', units: '$', interpretation: 'Alcanza su máximo exactamente donde |εd| = 1.' },
        { label: '|εd| puntual', definition: 'Elasticidad precio en valor absoluto evaluada en el punto.', formula: '\\(|\\varepsilon_d| = 2 \\cdot \\frac{P}{Q}\\)', units: 'adim.', interpretation: 'Crece monótonamente de 0 hasta ∞ al subir por la demanda.' },
        { label: 'Tramo', definition: 'Clasificación económica de sensibilidad.', formula: 'Inelástica / Unitaria / Elástica', units: 'Régimen', interpretation: 'Define si subir P eleva, mantiene o reduce el ingreso total.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'P = $10' },
            { type: 'calc', display: '80', expected: 80, inputs: ['0-0'], recipe: '\\(100 - 2(10) = 80\\)', hint: 'Sustituye P = 10 en 100 − 2P.' },
            { type: 'calc', display: '800', expected: 800, inputs: ['0-0', '0-1'], recipe: '\\(10 \\times 80 = 800\\)', hint: 'Multiplica P × Q.' },
            { type: 'calc', display: '0.25', expected: 0.25, absTol: 0.03, inputs: ['0-0', '0-1'], recipe: '\\(2 \\times (10 / 80) = 0.25\\)', hint: 'Tramo inelástico (|εd| < 1).' },
            { type: 'exogenous', display: 'Inelástica (|ε| < 1)' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'P = $25 (Punto medio)' },
            { type: 'calc', display: '50', expected: 50, inputs: ['1-0'], recipe: '\\(100 - 2(25) = 50\\)', hint: '100 − 50 = 50.' },
            { type: 'calc', display: '1250', expected: 1250, inputs: ['1-0', '1-1'], recipe: '\\(25 \\times 50 = 1,250\\) (máximo IT)', hint: 'Multiplica 25 × 50.' },
            { type: 'calc', display: '1.00', expected: 1, absTol: 0.03, inputs: ['1-0', '1-1'], recipe: '\\(2 \\times (25 / 50) = 1.00\\)', hint: 'Elasticidad unitaria exacta en la mitad de la recta.' },
            { type: 'exogenous', display: 'Unitaria (máx. IT)' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'P = $40' },
            { type: 'calc', display: '20', expected: 20, inputs: ['2-0'], recipe: '\\(100 - 2(40) = 20\\)', hint: '100 − 80 = 20.' },
            { type: 'calc', display: '800', expected: 800, inputs: ['2-0', '2-1'], recipe: '\\(40 \\times 20 = 800\\) (cayó desde 1,250)', hint: 'Multiplica 40 × 20.' },
            { type: 'calc', display: '4.00', expected: 4, absTol: 0.05, inputs: ['2-0', '2-1'], recipe: '\\(2 \\times (40 / 20) = 4.00\\)', hint: 'Tramo elástico (subir P reduce el IT).' },
            { type: 'exogenous', display: 'Elástica (|ε| > 1)' },
          ],
        },
      ],
    },
  },
  {
    id: 'bienestar-impuesto-cuadernos',
    blockId: 'C',
    color: '#fbbf24',
    title: 'C · Impuesto Unitario y Cuadre Fiscal: Cuadernos (Parcial 2A · III.1)',
    schema: {
      intro:
        'Datos reales de tu Parcial 2A (Sección III.1): \\(Q_d = 600 - 20P\\) (\\(P_{\\max} = 30\\)) y \\(Q_s = -200 + 20P\\) (\\(P_{\\min} = 10\\)). Libre mercado: \\(P^* = 20, Q^* = 200\\). Con impuesto \\(t = 6\\): \\(P_c = 23, P_v = 17, Q_t = 140\\). Verifica el cuadre \\(\\Delta\\EC + \\Delta\\EP + \\Rec = -\\PIE\\).',
      columns: [
        { label: 'Concepto (miles $)', definition: 'Componente de bienestar económico.', formula: '\\(\\ET = \\EC + \\EP + \\Rec\\)', units: 'miles $', interpretation: 'Mide distribución y eficiencia neta del mercado.' },
        { label: 'Sin impuesto (Q* = 200)', definition: 'Equilibrio competitivo libre.', formula: '\\(P^* = 20, Q^* = 200\\)', units: 'miles $', interpretation: 'Maximiza el excedente total.' },
        { label: 'Con impuesto t = 6 (Qt = 140)', definition: 'Equilibrio con cuña fiscal.', formula: '\\(P_c = 23, P_v = 17, Q_t = 140\\)', units: 'miles $', interpretation: 'Comprueba cómo se contrae el mercado.' },
        { label: 'Cambio neto (Δ)', definition: 'Con impuesto menos sin impuesto.', formula: '\\(\\Delta = \\text{Con } t - \\text{Sin } t\\)', units: 'miles $', interpretation: 'La suma de la columna debe igualar exactamente −PIE.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Excedente del Consumidor (EC)' },
            { type: 'exogenous', display: '1000' },
            { type: 'calc', display: '490', expected: 490, inputs: ['0-1'], recipe: '\\(\\frac{1}{2}(140)(30 - 23) = 70 \\times 7 = 490\\)', hint: 'Triángulo entre intercepto 30 y P_c = 23 sobre base 140.' },
            { type: 'calc', display: '-510', expected: -510, inputs: ['0-1', '0-2'], recipe: '\\(490 - 1000 = -510\\)', hint: '490 − 1,000.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Excedente del Productor (EP)' },
            { type: 'exogenous', display: '1000' },
            { type: 'calc', display: '490', expected: 490, inputs: ['1-1'], recipe: '\\(\\frac{1}{2}(140)(17 - 10) = 70 \\times 7 = 490\\)', hint: 'Triángulo entre P_v = 17 e intercepto 10 sobre base 140.' },
            { type: 'calc', display: '-510', expected: -510, inputs: ['1-1', '1-2'], recipe: '\\(490 - 1000 = -510\\)', hint: '490 − 1,000.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Recaudación Fiscal (Rec)' },
            { type: 'exogenous', display: '0' },
            { type: 'calc', display: '840', expected: 840, inputs: ['2-1'], recipe: '\\(6 \\times 140 = 840\\)', hint: 'Multiplica t = 6 por Q_t = 140.' },
            { type: 'calc', display: '+840', expected: 840, inputs: ['2-1', '2-2'], recipe: '\\(840 - 0 = +840\\)', hint: 'De 0 pasa a +840.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Excedente Total / Cuadre (−PIE)' },
            { type: 'calc', display: '2000', expected: 2000, inputs: ['0-1', '1-1'], recipe: '\\(1000 + 1000 = 2,000\\)', hint: 'Suma EC + EP iniciales.' },
            { type: 'calc', display: '1820', expected: 1820, inputs: ['0-2', '1-2', '2-2'], recipe: '\\(490 + 490 + 840 = 1,820\\)', hint: 'Suma EC + EP + Recaudación.' },
            { type: 'calc', display: '-180', expected: -180, inputs: ['3-1', '3-2'], recipe: '\\(1820 - 2000 = -180 = -\\frac{1}{2}(6)(200 - 140)\\) ✓', hint: 'Es el negativo exacto del triángulo de PIE (180).' },
          ],
        },
      ],
    },
  },
  {
    id: 'externalidad-ladrilleras',
    blockId: 'D',
    color: '#fb7185',
    title: 'D · Externalidad y Pigou: Ladrilleras del Bajío (Tarea 5, P1)',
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
    id: 'costos-cocina',
    blockId: 'E',
    color: '#a78bfa',
    title: 'E · Producción y Costos: Cocina Económica (Bloque E, P1)',
    schema: {
      intro:
        'Datos reales de tu Tarea Bloque E (Problema 1): costo fijo \\(CF = 120\\) pesos/día, salario \\(w = 200\\) pesos diarios por cocinera. Llena \\(PMg\\), \\(CT\\), \\(CMe\\), \\(CVMe\\) y \\(CMg = w/PMg\\).',
      columns: [
        { label: 'Cocineras (L)', definition: 'Insumo trabajo variable por día.', formula: '\\(L \\in \\{1,2,3,4\\}\\)', units: 'cocineras', interpretation: 'Al aumentar L con capital fijo aparece producto marginal decreciente.' },
        { label: 'Comidas (Q)', definition: 'Producción total diaria de comidas corridas.', formula: '\\(Q = f(L)\\)', units: 'comidas/día', interpretation: 'Crece pero cada vez a menor ritmo.' },
        { label: 'PMg', definition: 'Comidas adicionales que aporta la última cocinera.', formula: '\\(\\mathrm{PMg} = \\frac{\\Delta Q}{\\Delta L}\\)', units: 'comidas/cocinera', interpretation: 'Baja de 40 a 10: rendimientos marginales decrecientes.' },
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
    id: 'lorenz-gini-f',
    blockId: 'F',
    color: '#f472b6',
    title: 'F · Curva de Lorenz por Trapecios y Gini (Lectura Oficial §2.3)',
    schema: {
      intro:
        'Ejercicio 1 de tu Lectura Oficial de Desigualdad 2026: cinco hogares con ingresos mensuales de <strong>2, 3, 5, 6 y 24</strong> miles de pesos (Ingreso total = 40). Calcula las proporciones acumuladas \\(L_k\\), los trapecios \\(B_k = \\frac{1}{5}\\cdot\\frac{L_{k-1}+L_k}{2}\\) y verifica \\(G = 1 - 2\\sum B_k = 0.47\\).',
      columns: [
        { label: 'Hogar (ordenado)', definition: 'Hogar k de menor a mayor ingreso.', formula: 'k = 1..5', units: '20% pob. c/u', interpretation: 'Cada hogar representa 1/5 = 0.20 en el eje X.' },
        { label: 'Ingreso ($ mil)', definition: 'Ingreso del hogar k.', formula: '\\(y_k\\)', units: '$ mil', interpretation: 'El 20% más rico concentra 24/40 = 60% del ingreso.' },
        { label: 'Participación (%)', definition: 'Porcentaje del ingreso total (40).', formula: '\\(y_k / 40\\)', units: 'fracción', interpretation: 'Fracción individual.' },
        { label: 'Acumulada Lk', definition: 'Altura acumulada en Lorenz hasta el hogar k.', formula: '\\(L_k = L_{k-1} + y_k/40\\)', units: '0 a 1', interpretation: 'Sube desde 0.05 hasta 1.00.' },
        { label: 'Trapecio Bk', definition: 'Área del segmento k bajo Lorenz.', formula: '\\(0.20 \\cdot (L_{k-1}+L_k)/2\\)', units: 'área', interpretation: 'La suma da B = 0.265 → G = 1 − 2(0.265) = 0.47.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Hogar 1' },
            { type: 'exogenous', display: '2' },
            { type: 'calc', display: '0.050', expected: 0.05, absTol: 0.005, inputs: ['0-1'], recipe: '\\(2 / 40 = 0.05\\)', hint: '2 entre 40.' },
            { type: 'calc', display: '0.050', expected: 0.05, absTol: 0.005, inputs: ['0-2'], recipe: '\\(0 + 0.05 = 0.05\\)', hint: 'Primer acumulado = 0.05.' },
            { type: 'calc', display: '0.0050', expected: 0.005, absTol: 0.002, inputs: ['0-3'], recipe: '\\(0.2\\cdot(0 + 0.05)/2 = 0.005\\)', hint: '0.2 × 0.025.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Hogar 2' },
            { type: 'exogenous', display: '3' },
            { type: 'calc', display: '0.075', expected: 0.075, absTol: 0.005, inputs: ['1-1'], recipe: '\\(3 / 40 = 0.075\\)', hint: '3 entre 40.' },
            { type: 'calc', display: '0.125', expected: 0.125, absTol: 0.005, inputs: ['0-3', '1-2'], recipe: '\\(0.05 + 0.075 = 0.125\\)', hint: '(2+3)/40 = 0.125.' },
            { type: 'calc', display: '0.0175', expected: 0.0175, absTol: 0.003, inputs: ['0-3', '1-3'], recipe: '\\(0.2\\cdot(0.05 + 0.125)/2 = 0.0175\\)', hint: '0.1 × 0.175.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Hogar 3' },
            { type: 'exogenous', display: '5' },
            { type: 'calc', display: '0.125', expected: 0.125, absTol: 0.005, inputs: ['2-1'], recipe: '\\(5 / 40 = 0.125\\)', hint: '5 entre 40.' },
            { type: 'calc', display: '0.250', expected: 0.25, absTol: 0.005, inputs: ['1-3', '2-2'], recipe: '\\(0.125 + 0.125 = 0.250\\)', hint: '10/40 = 0.25.' },
            { type: 'calc', display: '0.0375', expected: 0.0375, absTol: 0.003, inputs: ['1-3', '2-3'], recipe: '\\(0.2\\cdot(0.125 + 0.25)/2 = 0.0375\\)', hint: '0.1 × 0.375.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Hogar 4' },
            { type: 'exogenous', display: '6' },
            { type: 'calc', display: '0.150', expected: 0.15, absTol: 0.005, inputs: ['3-1'], recipe: '\\(6 / 40 = 0.150\\)', hint: '6 entre 40.' },
            { type: 'calc', display: '0.400', expected: 0.4, absTol: 0.005, inputs: ['2-3', '3-2'], recipe: '\\(0.250 + 0.150 = 0.400\\)', hint: '16/40 = 0.40.' },
            { type: 'calc', display: '0.0650', expected: 0.065, absTol: 0.003, inputs: ['2-3', '3-3'], recipe: '\\(0.2\\cdot(0.25 + 0.40)/2 = 0.065\\)', hint: '0.1 × 0.65.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Hogar 5 (20% más rico)' },
            { type: 'exogenous', display: '24' },
            { type: 'calc', display: '0.600', expected: 0.6, absTol: 0.005, inputs: ['4-1'], recipe: '\\(24 / 40 = 0.600\\)', hint: '24 entre 40.' },
            { type: 'calc', display: '1.000', expected: 1, absTol: 0.005, inputs: ['3-3', '4-2'], recipe: '\\(0.400 + 0.600 = 1.000\\)', hint: 'Siempre cierra en 1.' },
            { type: 'calc', display: '0.1400', expected: 0.14, absTol: 0.004, inputs: ['3-3', '4-3'], recipe: '\\(0.2\\cdot(0.40 + 1.00)/2 = 0.140\\) → Suma B=0.265, G=0.47', hint: '0.1 × 1.40 = 0.140.' },
          ],
        },
      ],
    },
  },
];
