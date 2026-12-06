/**
 * superlab-macroeconomia/content/tablas.js
 * 2 Tablas Interactivas CIDE de Macroeconomia (Cuentas Nacionales PIB + Canasta INPC/Salario Real/Fisher).
 */

export const TABLAS_MACRO = [
  {
    id: 'pib-deflactor',
    blockId: 'G',
    color: '#22d3ee',
    title: 'Cuentas Nacionales: PIB Nominal, PIB Real y Deflactor (Bloque G)',
    schema: {
      intro:
        'Economía de dos bienes: <strong>Manzanas</strong> y <strong>Lápices</strong>. Año base = <strong>2025</strong> (\\(P_{M,0} = 2, P_{L,0} = 5\\)). Calcula PIB Nominal (\\(\\sum P_t Q_t\\)), PIB Real (\\(\\sum P_0 Q_t\\)), Deflactor (\\(100 \\cdot \\mathrm{PIB}_N / \\mathrm{PIB}_R\\)) e inflación anual (%).',
      columns: [
        { label: 'Año', definition: 'Periodo contable (flujo anual).', formula: 'Base = 2025', units: 'Año', interpretation: 'En el año base siempre PIB Nominal = PIB Real y Deflactor = 100.' },
        { label: 'Manzanas (P, Q)', definition: 'Precio y cantidad producida de manzanas.', formula: '\\((P_M, Q_M)\\)', units: '$/u, u', interpretation: 'Dato exógeno de producción y precios corrientes.' },
        { label: 'Lápices (P, Q)', definition: 'Precio y cantidad producida de lápices.', formula: '\\((P_L, Q_L)\\)', units: '$/u, u', interpretation: 'Dato exógeno del segundo bien.' },
        { label: 'PIB Nominal', definition: 'Valor de la producción a precios del año corriente.', formula: '\\(\\mathrm{PIB}_N = \\sum P_t Q_t\\)', units: 'Pesos ($)', interpretation: 'Mezcla cambios en cantidades con cambios en precios.' },
        { label: 'PIB Real (2025)', definition: 'Valor de la producción a precios constantes de 2025.', formula: '\\(\\mathrm{PIB}_R = \\sum P_{2025} Q_t\\)', units: '$ de 2025', interpretation: 'Aísla el crecimiento real del volumen producido.' },
        { label: 'Deflactor', definition: 'Índice implícito de precios de toda la producción interna.', formula: '\\(D_t = 100 \\cdot \\frac{\\mathrm{PIB}_N}{\\mathrm{PIB}_R}\\)', units: 'Índice (2025=100)', interpretation: 'Mide cuánto subieron los precios internos respecto al año base.' },
        { label: 'Inflación (%)', definition: 'Tasa porcentual de cambio del deflactor respecto al año previo.', formula: '\\(\\pi_t = \\frac{D_t - D_{t-1}}{D_{t-1}} \\times 100\\)', units: '% anual', interpretation: 'Indica la aceleración o desaceleración de precios internos.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '2025 (Base)' },
            { type: 'exogenous', display: '$2 · 100 u' },
            { type: 'exogenous', display: '$5 · 40 u' },
            { type: 'calc', display: '400', expected: 400, inputs: ['0-1', '0-2'], recipe: '\\((2\\times 100) + (5\\times 40) = 200 + 200 = 400\\)', hint: 'Multiplica precio por cantidad de cada bien en 2025 y suma.' },
            { type: 'calc', display: '400', expected: 400, inputs: ['0-1', '0-2'], recipe: 'Año base: \\(\\mathrm{PIB}_R = \\mathrm{PIB}_N = 400\\)', hint: 'En el año base el PIB Real coincide exactamente con el Nominal.' },
            { type: 'calc', display: '100', expected: 100, inputs: ['0-3', '0-4'], recipe: '\\(100 \\times (400 / 400) = 100\\)', hint: 'Por definición, el deflactor en el año base vale 100.' },
            { type: 'exogenous', display: '—' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2026' },
            { type: 'exogenous', display: '$3 · 110 u' },
            { type: 'exogenous', display: '$6 · 50 u' },
            { type: 'calc', display: '630', expected: 630, inputs: ['1-1', '1-2'], recipe: '\\((3\\times 110) + (6\\times 50) = 330 + 300 = 630\\)', hint: 'Usa los precios y cantidades de 2026.' },
            { type: 'calc', display: '470', expected: 470, inputs: ['1-1', '1-2', '0-1', '0-2'], recipe: '\\((2\\times 110) + (5\\times 50) = 220 + 250 = 470\\)', hint: 'Usa los <strong>precios de 2025</strong> ($2 y $5) con las cantidades de 2026 (110 y 50).' },
            { type: 'calc', display: '134.0', expected: 134.04, absTol: 0.2, inputs: ['1-3', '1-4'], recipe: '\\(100 \\times (630 / 470) \\approx 134.04\\)', hint: 'Divide \\(630 / 470\\) y multiplica por 100.' },
            { type: 'calc', display: '34.0', expected: 34.04, absTol: 0.2, inputs: ['0-5', '1-5'], recipe: '\\(\\frac{134.04 - 100}{100} \\times 100 = 34.04\\%\\)', hint: 'Cambio porcentual del deflactor respecto a 100.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2027' },
            { type: 'exogenous', display: '$3.5 · 120 u' },
            { type: 'exogenous', display: '$7 · 60 u' },
            { type: 'calc', display: '840', expected: 840, inputs: ['2-1', '2-2'], recipe: '\\((3.5\\times 120) + (7\\times 60) = 420 + 420 = 840\\)', hint: 'Multiplica precios de 2027 por cantidades de 2027.' },
            { type: 'calc', display: '540', expected: 540, inputs: ['2-1', '2-2', '0-1', '0-2'], recipe: '\\((2\\times 120) + (5\\times 60) = 240 + 300 = 540\\)', hint: 'Usa precios de 2025 ($2 y $5) con cantidades de 2027 (120 y 60).' },
            { type: 'calc', display: '155.6', expected: 155.56, absTol: 0.25, inputs: ['2-3', '2-4'], recipe: '\\(100 \\times (840 / 540) \\approx 155.56\\)', hint: 'Divide \\(840 / 540\\) y multiplica por 100.' },
            { type: 'calc', display: '16.1', expected: 16.05, absTol: 0.3, inputs: ['1-5', '2-5'], recipe: '\\(\\frac{155.56 - 134.04}{134.04} \\times 100 \\approx 16.05\\%\\)', hint: 'Usa el deflactor de 2026 (134.04) en el denominador, NO 100.' },
          ],
        },
      ],
    },
  },
  {
    id: 'inpc-salario-fisher',
    blockId: 'G',
    color: '#fbbf24',
    title: 'Canasta INPC, Salario Real y Ecuación de Fisher (Bloque G)',
    schema: {
      intro:
        'Canasta fija: <strong>4 tacos y 2 refrescos</strong>. Base 2025: costo de canasta = $100. Calcula INPC, inflación, salario real (\\(W_{\\text{real}} = W_{\\text{nom}} / (\\mathrm{INPC}/100)\\)) y tasa de interés real aproximada (\\(r \\approx i - \\pi\\)).',
      columns: [
        { label: 'Año', definition: 'Periodo.', formula: 'Base = 2025', units: 'Año', interpretation: 'Referencia del costo de vida.' },
        { label: 'Costo Canasta', definition: 'Gasto para comprar la canasta fija de 4 tacos + 2 refrescos.', formula: '\\(C_t = 4P_{\\text{taco}} + 2P_{\\text{ref}}\\)', units: '$', interpretation: 'Cantidades fijas, precios corrientes.' },
        { label: 'INPC', definition: 'Índice Nacional de Precios al Consumidor.', formula: '\\(\\mathrm{INPC}_t = 100\\cdot(C_t / C_{2025})\\)', units: 'Base 100', interpretation: 'Mide el costo de vida frente al año base.' },
        { label: 'Inflación π (%)', definition: 'Cambio porcentual anual del INPC.', formula: '\\(\\pi_t = \\frac{\\mathrm{INPC}_t - \\mathrm{INPC}_{t-1}}{\\mathrm{INPC}_{t-1}}\\times 100\\)', units: '%', interpretation: 'Pérdida anual de poder adquisitivo del dinero.' },
        { label: 'W nominal ($)', definition: 'Salario mensual en pesos corrientes.', formula: '\\(W_{\\text{nom}}\\)', units: '$ corrientes', interpretation: 'Lo que dice el recibo de nómina.' },
        { label: 'W real ($ de 2025)', definition: 'Poder adquisitivo real del salario en pesos de 2025.', formula: '\\(W_{\\text{real}} = \\frac{W_{\\text{nom}}}{\\mathrm{INPC}/100}\\)', units: '$ de 2025', interpretation: 'Si W nominal sube menos que la inflación, W real cae.' },
        { label: 'Tasa real r (%) (i=11%)', definition: 'Rendimiento real aproximado de un CETE al 11% nominal.', formula: '\\(r \\approx i - \\pi\\)', units: '%', interpretation: 'Negativa cuando la inflación supera la tasa nominal.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '2025' },
            { type: 'exogenous', display: '100' },
            { type: 'calc', display: '100', expected: 100, inputs: ['0-1'], recipe: '\\(100 \\times (100/100) = 100\\)', hint: 'Año base = 100.' },
            { type: 'exogenous', display: '—' },
            { type: 'exogenous', display: '10000' },
            { type: 'calc', display: '10000', expected: 10000, inputs: ['0-4', '0-2'], recipe: '\\(10000 / 1.00 = 10000\\)', hint: 'En el año base salario nominal y real coinciden.' },
            { type: 'exogenous', display: '—' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2026' },
            { type: 'exogenous', display: '110' },
            { type: 'calc', display: '110', expected: 110, inputs: ['1-1', '0-1'], recipe: '\\(100 \\times (110/100) = 110\\)', hint: 'Divide 110 entre 100 y multiplica por 100.' },
            { type: 'calc', display: '10.0', expected: 10, inputs: ['0-2', '1-2'], recipe: '\\((110 - 100)/100 \\times 100 = 10\\%\\)', hint: 'Subió de 100 a 110.' },
            { type: 'exogenous', display: '10450' },
            { type: 'calc', display: '9500', expected: 9500, inputs: ['1-4', '1-2'], recipe: '\\(10450 / 1.10 = 9500\\)', hint: 'Divide \\(10450 / 1.10\\). Aunque el salario nominal subió $450, el real bajó $500!' },
            { type: 'calc', display: '1.0', expected: 1, absTol: 0.2, inputs: ['1-3'], recipe: '\\(r \\approx 11\\% - 10\\% = 1\\%\\) (exacta: \\(0.91\\%\\))', hint: 'Resta inflación (10%) a tasa nominal (11%).' },
          ],
        },
      ],
    },
  },
];
