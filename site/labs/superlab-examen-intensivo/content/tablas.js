/**
 * superlab-examen-intensivo/content/tablas.js
 * 4 Tablas Interactivas CIDE basadas directamente en las tareas de Bloque E y Bloque F:
 *   1) Cocina Economica: PMg, CT, CMe, CVMe y CMg (Tarea Bloque E Prob. 1)
 *   2) Monopolio de Autobuses: P=90-2Q, IT, IMg, CT, CMg y Beneficio (Tarea Bloque E Prob. 3)
 *   3) PIB Nominal, PIB Real, Deflactor e Inflacion (Mankiw Cap. 23)
 *   4) Canasta INPC, Inflacion anual, Salario Real y Tasa de Fisher (Mankiw Cap. 24)
 */

export const TABLAS_EXAM = [
  {
    id: 'cocina-costos-e2',
    blockId: 'E2',
    color: '#38bdf8',
    title: 'E2 · Cocina Económica: PMg, Costos y CMg (Tarea Bloque E Prob. 1)',
    schema: {
      intro:
        'Una cocina económica paga renta fija de <strong>$120</strong> al día (CF) y salario de <strong>$200</strong> diarios por cocinera. Completa el Producto Marginal (\\(PMg\\)), Costo Total (\\(CT\\)), Costo Medio (\\(CMe\\)), Costo Variable Medio (\\(CVMe\\)) y Costo Marginal por comida (\\(CMg = 200 / PMg\\)).',
      columns: [
        { label: 'Cocineras (L)', definition: 'Trabajadoras contratadas al día.', formula: '\\(L\\)', units: 'Personas', interpretation: 'Insumo variable en el corto plazo.' },
        { label: 'Comidas (Q)', definition: 'Comidas corridas preparadas al día.', formula: '\\(Q(L)\\)', units: 'Comidas', interpretation: 'Producto total.' },
        { label: 'PMg', definition: 'Comidas adicionales aportadas por la última cocinera.', formula: '\\(\\Delta Q / \\Delta L\\)', units: 'Comidas', interpretation: 'Muestra rendimientos marginales decrecientes.' },
        { label: 'CT ($)', definition: 'Costo fijo ($120) más costo variable ($200·L).', formula: '\\(120 + 200L\\)', units: '$', interpretation: 'Sube linealmente con el número de cocineras.' },
        { label: 'CMe ($/com.)', definition: 'Costo total por comida preparada.', formula: '\\(CT / Q\\)', units: '$/comida', interpretation: 'Alcanza su mínimo en la escala eficiente.' },
        { label: 'CVMe ($/com.)', definition: 'Costo variable por comida.', formula: '\\((200L) / Q\\)', units: '$/comida', interpretation: 'Marca el umbral de cierre temporal en CP.' },
        { label: 'CMg ($/com.)', definition: 'Costo adicional de preparar una comida más.', formula: '\\(200 / PMg\\)', units: '$/comida', interpretation: 'Corta a CVMe y CMe en sus puntos mínimos.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '1 cocinera' },
            { type: 'exogenous', display: '40' },
            { type: 'calc', display: '40', expected: 40, inputs: ['0-1'], recipe: '\\(40 - 0 = 40\\)', hint: 'Primera cocinera aporta 40 comidas respecto a 0.' },
            { type: 'calc', display: '320', expected: 320, inputs: ['0-0'], recipe: '\\(120 + 200(1) = 320\\)', hint: 'Costo fijo $120 + 1 cocinera × $200.' },
            { type: 'calc', display: '8.00', expected: 8, absTol: 0.05, inputs: ['0-3', '0-1'], recipe: '\\(320 / 40 = 8.00\\)', hint: 'Divide CT (320) entre comidas (40).' },
            { type: 'calc', display: '5.00', expected: 5, absTol: 0.05, inputs: ['0-0', '0-1'], recipe: '\\(200 / 40 = 5.00\\)', hint: 'Divide CV ($200) entre comidas (40).' },
            { type: 'calc', display: '5.00', expected: 5, absTol: 0.05, inputs: ['0-2'], recipe: '\\(200 / 40 = 5.00\\)', hint: 'Divide salario ($200) entre PMg (40).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2 cocineras' },
            { type: 'exogenous', display: '70' },
            { type: 'calc', display: '30', expected: 30, inputs: ['1-1', '0-1'], recipe: '\\(70 - 40 = 30\\)', hint: 'Comidas extra al pasar de 1 a 2 cocineras.' },
            { type: 'calc', display: '520', expected: 520, inputs: ['1-0'], recipe: '\\(120 + 200(2) = 520\\)', hint: '120 + 400 = 520.' },
            { type: 'calc', display: '7.43', expected: 7.43, absTol: 0.05, inputs: ['1-3', '1-1'], recipe: '\\(520 / 70 = 7.43\\)', hint: 'Divide 520 entre 70.' },
            { type: 'calc', display: '5.71', expected: 5.71, absTol: 0.05, inputs: ['1-0', '1-1'], recipe: '\\(400 / 70 = 5.71\\)', hint: 'Divide CV ($400) entre 70.' },
            { type: 'calc', display: '6.67', expected: 6.67, absTol: 0.05, inputs: ['1-2'], recipe: '\\(200 / 30 = 6.67\\)', hint: '¡Nota que CMg subió a 6.67 pero como 6.67 < 7.43, CMe bajó!' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '3 cocineras' },
            { type: 'exogenous', display: '90' },
            { type: 'calc', display: '20', expected: 20, inputs: ['2-1', '1-1'], recipe: '\\(90 - 70 = 20\\)', hint: '90 − 70 = 20.' },
            { type: 'calc', display: '720', expected: 720, inputs: ['2-0'], recipe: '\\(120 + 200(3) = 720\\)', hint: '120 + 600 = 720.' },
            { type: 'calc', display: '8.00', expected: 8, absTol: 0.05, inputs: ['2-3', '2-1'], recipe: '\\(720 / 90 = 8.00\\)', hint: '720 / 90 = 8.00 (CMe empieza a subir porque CMg = 10 > 8).' },
            { type: 'calc', display: '6.67', expected: 6.67, absTol: 0.05, inputs: ['2-0', '2-1'], recipe: '\\(600 / 90 = 6.67\\)', hint: 'Divide CV ($600) entre 90.' },
            { type: 'calc', display: '10.00', expected: 10, absTol: 0.05, inputs: ['2-2'], recipe: '\\(200 / 20 = 10.00\\)', hint: 'Divide $200 entre PMg (20).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '4 cocineras' },
            { type: 'exogenous', display: '100' },
            { type: 'calc', display: '10', expected: 10, inputs: ['3-1', '2-1'], recipe: '\\(100 - 90 = 10\\)', hint: '100 − 90 = 10.' },
            { type: 'calc', display: '920', expected: 920, inputs: ['3-0'], recipe: '\\(120 + 200(4) = 920\\)', hint: '120 + 800 = 920.' },
            { type: 'calc', display: '9.20', expected: 9.2, absTol: 0.05, inputs: ['3-3', '3-1'], recipe: '\\(920 / 100 = 9.20\\)', hint: '920 / 100 = 9.20.' },
            { type: 'calc', display: '8.00', expected: 8, absTol: 0.05, inputs: ['3-0', '3-1'], recipe: '\\(800 / 100 = 8.00\\)', hint: '800 / 100 = 8.00.' },
            { type: 'calc', display: '20.00', expected: 20, absTol: 0.05, inputs: ['3-2'], recipe: '\\(200 / 10 = 20.00\\)', hint: 'Divide $200 entre PMg (10).' },
          ],
        },
      ],
    },
  },
  {
    id: 'monopolio-autobuses-e3',
    blockId: 'E3',
    color: '#a78bfa',
    title: 'E3 · Monopolio Autobuses: IT, IMg, Costos y Beneficio (Tarea Bloque E Prob. 3)',
    schema: {
      intro:
        'Única empresa de autobuses: demanda inversa \\(P = 90 - 2Q\\), costo marginal constante \\(CMg = 10\\) y costo fijo \\(CF = 200\\). Completa las filas para identificar dónde \\(IMg = CMg\\) maximiza el beneficio.',
      columns: [
        { label: 'Q (cientos)', definition: 'Cantidad de viajes.', formula: '\\(Q\\)', units: 'cientos', interpretation: 'Variable de decisión del monopolista.' },
        { label: 'Precio (P = 90 − 2Q)', definition: 'Tarifa máxima que paga el mercado por esa cantidad.', formula: '\\(90 - 2Q\\)', units: '$', interpretation: 'Para vender más debe bajar el precio a todos.' },
        { label: 'Ingreso Total (IT)', definition: 'Precio por cantidad.', formula: '\\(P \\cdot Q\\)', units: 'cientos $', interpretation: 'Crece mientras IMg > 0.' },
        { label: 'IMg (90 − 4Q)', definition: 'Ingreso marginal instantáneo en ese Q.', formula: '\\(90 - 4Q\\)', units: '$/viaje', interpretation: 'El óptimo ocurre justo donde IMg = CMg = 10.' },
        { label: 'CT (200 + 10Q)', definition: 'Costo fijo más costo variable.', formula: '\\(200 + 10Q\\)', units: 'cientos $', interpretation: 'CMg constante de 10.' },
        { label: 'Beneficio (π)', definition: 'Ganancia económica total (IT − CT).', formula: '\\(IT - CT\\)', units: 'cientos $', interpretation: 'Alcanza su máximo exacto en Qm = 20.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Q = 10' },
            { type: 'calc', display: '70', expected: 70, inputs: ['0-0'], recipe: '\\(90 - 2(10) = 70\\)', hint: 'Sustituye Q = 10 en 90 − 2Q.' },
            { type: 'calc', display: '700', expected: 700, inputs: ['0-1', '0-0'], recipe: '\\(70 \\times 10 = 700\\)', hint: 'P × Q = 70 × 10.' },
            { type: 'calc', display: '50', expected: 50, inputs: ['0-0'], recipe: '\\(90 - 4(10) = 50\\)', hint: 'Sustituye Q = 10 en 90 − 4Q (como 50 > CMg = 10, conviene producir más).' },
            { type: 'calc', display: '300', expected: 300, inputs: ['0-0'], recipe: '\\(200 + 10(10) = 300\\)', hint: '200 + 100 = 300.' },
            { type: 'calc', display: '400', expected: 400, inputs: ['0-2', '0-4'], recipe: '\\(700 - 300 = 400\\)', hint: 'IT − CT = 700 − 300.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Q = 20 (Óptimo)' },
            { type: 'calc', display: '50', expected: 50, inputs: ['1-0'], recipe: '\\(90 - 2(20) = 50\\)', hint: '90 − 40 = 50.' },
            { type: 'calc', display: '1000', expected: 1000, inputs: ['1-1', '1-0'], recipe: '\\(50 \\times 20 = 1,000\\)', hint: '50 × 20 = 1,000.' },
            { type: 'calc', display: '10', expected: 10, inputs: ['1-0'], recipe: '\\(90 - 4(20) = 10 = CMg\\) ✓', hint: 'En Q = 20 se cumple exactamente IMg = CMg = 10.' },
            { type: 'calc', display: '400', expected: 400, inputs: ['1-0'], recipe: '\\(200 + 10(20) = 400\\)', hint: '200 + 200 = 400.' },
            { type: 'calc', display: '600', expected: 600, inputs: ['1-2', '1-4'], recipe: '\\(1000 - 400 = 600\\) (máximo)', hint: '1000 − 400 = 600.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Q = 30' },
            { type: 'calc', display: '30', expected: 30, inputs: ['2-0'], recipe: '\\(90 - 2(30) = 30\\)', hint: '90 − 60 = 30.' },
            { type: 'calc', display: '900', expected: 900, inputs: ['2-1', '2-0'], recipe: '\\(30 \\times 30 = 900\\)', hint: '30 × 30 = 900.' },
            { type: 'calc', display: '-30', expected: -30, inputs: ['2-0'], recipe: '\\(90 - 4(30) = -30 < 10\\)', hint: '90 − 120 = −30 (¡negativo! produce demasiado).' },
            { type: 'calc', display: '500', expected: 500, inputs: ['2-0'], recipe: '\\(200 + 10(30) = 500\\)', hint: '200 + 300 = 500.' },
            { type: 'calc', display: '400', expected: 400, inputs: ['2-2', '2-4'], recipe: '\\(900 - 500 = 400\\) (cayó desde 600)', hint: '900 − 500 = 400.' },
          ],
        },
      ],
    },
  },
  {
    id: 'pib-deflactor-e5',
    blockId: 'E5',
    color: '#22d3ee',
    title: 'E5 · Cuentas Nacionales: PIB Nominal, PIB Real y Deflactor (Base 2025)',
    schema: {
      intro:
        'Economía de <strong>Manzanas</strong> y <strong>Lápices</strong>. Año base = <strong>2025</strong> (\\(P_{M,0} = 2, P_{L,0} = 5\\)). Calcula PIB Nominal, PIB Real, Deflactor (\\(100\\cdot\\mathrm{PIB}_N/\\mathrm{PIB}_R\\)) e inflación anual (%).',
      columns: [
        { label: 'Año', definition: 'Periodo contable.', formula: 'Base = 2025', units: 'Año', interpretation: 'En año base Nominal = Real y Deflactor = 100.' },
        { label: 'Manzanas (P, Q)', definition: 'Precio y cantidad de manzanas.', formula: '\\((P_M, Q_M)\\)', units: '$/u, u', interpretation: 'Dato exógeno.' },
        { label: 'Lápices (P, Q)', definition: 'Precio y cantidad de lápices.', formula: '\\((P_L, Q_L)\\)', units: '$/u, u', interpretation: 'Dato exógeno.' },
        { label: 'PIB Nominal', definition: 'A precios del mismo año.', formula: '\\(\\sum P_t Q_t\\)', units: '$ corr.', interpretation: 'Mezcla cantidades y precios.' },
        { label: 'PIB Real (2025)', definition: 'A precios fijos de 2025.', formula: '\\(\\sum P_{2025} Q_t\\)', units: '$ de 2025', interpretation: 'Mide expansión física pura.' },
        { label: 'Deflactor', definition: 'Índice implícito de precios.', formula: '\\(100\\cdot\\frac{\\mathrm{PIB}_N}{\\mathrm{PIB}_R}\\)', units: 'Índice', interpretation: 'Base 2025 = 100.' },
        { label: 'Inflación (%)', definition: 'Variación anual del Deflactor.', formula: '\\(\\frac{D_t-D_{t-1}}{D_{t-1}}\\times 100\\)', units: '%', interpretation: 'En 2027 divide entre D₂₀₂₆.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '2025 (Base)' },
            { type: 'exogenous', display: '$2 · 100 u' },
            { type: 'exogenous', display: '$5 · 40 u' },
            { type: 'calc', display: '400', expected: 400, inputs: ['0-1', '0-2'], recipe: '\\(200 + 200 = 400\\)', hint: '2(100) + 5(40).' },
            { type: 'calc', display: '400', expected: 400, inputs: ['0-1', '0-2'], recipe: 'Año base = 400', hint: 'Coincide con PIB Nominal.' },
            { type: 'calc', display: '100', expected: 100, inputs: ['0-3', '0-4'], recipe: '\\(100(400/400) = 100\\)', hint: 'Base = 100.' },
            { type: 'exogenous', display: '—' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2026' },
            { type: 'exogenous', display: '$3 · 110 u' },
            { type: 'exogenous', display: '$6 · 50 u' },
            { type: 'calc', display: '630', expected: 630, inputs: ['1-1', '1-2'], recipe: '\\(3(110) + 6(50) = 630\\)', hint: 'Precios 2026 × Cantidades 2026.' },
            { type: 'calc', display: '470', expected: 470, inputs: ['1-1', '1-2', '0-1', '0-2'], recipe: '\\(2(110) + 5(50) = 470\\)', hint: 'Precios 2025 ($2, $5) × Cantidades 2026 (110, 50).' },
            { type: 'calc', display: '134.04', expected: 134.04, absTol: 0.25, inputs: ['1-3', '1-4'], recipe: '\\(100(630/470) \\approx 134.04\\)', hint: '100 × (630 / 470).' },
            { type: 'calc', display: '34.04', expected: 34.04, absTol: 0.25, inputs: ['0-5', '1-5'], recipe: '\\((134.04 - 100)/100 = 34.04\\%\\)', hint: 'Respecto a 100.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2027' },
            { type: 'exogenous', display: '$3.5 · 120 u' },
            { type: 'exogenous', display: '$7 · 60 u' },
            { type: 'calc', display: '840', expected: 840, inputs: ['2-1', '2-2'], recipe: '\\(3.5(120) + 7(60) = 840\\)', hint: '420 + 420 = 840.' },
            { type: 'calc', display: '540', expected: 540, inputs: ['2-1', '2-2', '0-1', '0-2'], recipe: '\\(2(120) + 5(60) = 540\\)', hint: '240 + 300 = 540.' },
            { type: 'calc', display: '155.56', expected: 155.56, absTol: 0.3, inputs: ['2-3', '2-4'], recipe: '\\(100(840/540) \\approx 155.56\\)', hint: '100 × (840 / 540).' },
            { type: 'calc', display: '16.05', expected: 16.05, absTol: 0.35, inputs: ['1-5', '2-5'], recipe: '\\((155.56 - 134.04)/134.04 \\approx 16.05\\%\\)', hint: 'Usa 134.04 en el denominador.' },
          ],
        },
      ],
    },
  },
  {
    id: 'inpc-fisher-e6',
    blockId: 'E6',
    color: '#fbbf24',
    title: 'E6 · Canasta INPC, Salario Real y Tasa de Fisher (Base 2025)',
    schema: {
      intro:
        'Canasta fija: <strong>4 tacos y 2 refrescos</strong> (Base 2025: $20 taco, $10 refresco → costo $100). Calcula el costo de la canasta, el INPC, la inflación anual \\(\\pi_t\\), el salario real (pesos de 2025) y la tasa real aproximada de Fisher con un CETE al \\(i = 11\\%\\).',
      columns: [
        { label: 'Año', definition: 'Periodo.', formula: 'Base 2025', units: 'Año', interpretation: 'Referencia.' },
        { label: 'Costo Canasta', definition: 'Gasto para comprar 4 tacos + 2 refrescos.', formula: '\\(4P_T + 2P_R\\)', units: '$', interpretation: 'Cantidades fijas.' },
        { label: 'INPC', definition: 'Índice de Precios al Consumidor.', formula: '\\(100(C_t/100)\\)', units: 'Base 100', interpretation: 'Costo de vida relativo.' },
        { label: 'Inflación π (%)', definition: 'Tasa anual del INPC.', formula: '\\(\\frac{\\Delta \\mathrm{INPC}}{\\mathrm{INPC}_{t-1}}\\times 100\\)', units: '%', interpretation: 'En 2027 divide entre 110.' },
        { label: 'W nominal ($)', definition: 'Salario en pesos corrientes.', formula: '\\(W_{\\text{nom}}\\)', units: '$', interpretation: 'Dato de nómina.' },
        { label: 'W real ($ 2025)', definition: 'Poder de compra en pesos de 2025.', formula: '\\(W_{\\text{nom}} / (\\mathrm{INPC}/100)\\)', units: '$ base', interpretation: 'Si π > %ΔW, cae.' },
        { label: 'Tasa real r (%) (i=11%)', definition: 'Aproximación de Fisher \\(i - \\pi\\).', formula: '\\(11\\% - \\pi\\)', units: '%', interpretation: 'Exacta: \\((1.11/(1+\\pi))-1\\).' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '2025 ($20, $10)' },
            { type: 'calc', display: '100', expected: 100, inputs: ['0-0'], recipe: '\\(4(20) + 2(10) = 100\\)', hint: '80 + 20 = 100.' },
            { type: 'calc', display: '100', expected: 100, inputs: ['0-1'], recipe: '\\(100(100/100) = 100\\)', hint: 'Base = 100.' },
            { type: 'exogenous', display: '—' },
            { type: 'exogenous', display: '10000' },
            { type: 'calc', display: '10000', expected: 10000, inputs: ['0-4', '0-2'], recipe: '\\(10000 / 1.00 = 10000\\)', hint: 'Salario real base.' },
            { type: 'exogenous', display: '—' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2026 ($22, $11)' },
            { type: 'calc', display: '110', expected: 110, inputs: ['1-0'], recipe: '\\(4(22) + 2(11) = 110\\)', hint: '88 + 22 = 110.' },
            { type: 'calc', display: '110', expected: 110, inputs: ['1-1', '0-1'], recipe: '\\(100(110/100) = 110\\)', hint: 'Índice 110.' },
            { type: 'calc', display: '10.0', expected: 10, inputs: ['0-2', '1-2'], recipe: '\\((110-100)/100 = 10\\%\\)', hint: '10% de inflación.' },
            { type: 'exogenous', display: '10450' },
            { type: 'calc', display: '9500', expected: 9500, inputs: ['1-4', '1-2'], recipe: '\\(10450 / 1.10 = 9500\\)', hint: '10450 / 1.10 = 9500.' },
            { type: 'calc', display: '1.0', expected: 1, absTol: 0.2, inputs: ['1-3'], recipe: '\\(11\\% - 10\\% = 1\\%\\) (exacta 0.91%)', hint: '11 − 10 = 1%.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2027 ($24, $12.5)' },
            { type: 'calc', display: '121', expected: 121, inputs: ['2-0'], recipe: '\\(4(24) + 2(12.5) = 121\\)', hint: '96 + 25 = 121.' },
            { type: 'calc', display: '121', expected: 121, inputs: ['2-1', '0-1'], recipe: '\\(100(121/100) = 121\\)', hint: 'Índice 121.' },
            { type: 'calc', display: '10.0', expected: 10, inputs: ['1-2', '2-2'], recipe: '\\((121-110)/110 = 10\\%\\)', hint: '¡Divide entre 110 (2026)!' },
            { type: 'exogenous', display: '12100' },
            { type: 'calc', display: '10000', expected: 10000, inputs: ['2-4', '2-2'], recipe: '\\(12100 / 1.21 = 10000\\)', hint: '12100 / 1.21.' },
            { type: 'calc', display: '1.0', expected: 1, absTol: 0.2, inputs: ['2-3'], recipe: '\\(11\\% - 10\\% = 1\\%\\)', hint: '11 − 10 = 1%.' },
          ],
        },
      ],
    },
  },
  {
    id: 'lorenz-trapecios-e4',
    blockId: 'E4',
    color: '#f472b6',
    title: 'E4 · Curva de Lorenz por Trapecios y Gini (Lectura Oficial Ej. 1)',
    schema: {
      intro:
        'Cinco hogares con ingresos mensuales de <strong>2, 3, 5, 6 y 24</strong> miles de pesos (Total = <strong>40</strong>). Calcula la participación de cada hogar (%), el acumulado de Lorenz (\\(L_k\\)), y el área de cada trapecio (\\(\\frac{1}{5}\\cdot\\frac{L_{k-1}+L_k}{2}\\)) para verificar que \\(B = 0.265 \\implies A = 0.235 \\implies \\mathrm{Gini} = 0.47\\).',
      columns: [
        { label: 'Hogar (k)', definition: 'Ordenado del 20% más pobre al 20% más rico.', formula: 'Ancho = 0.20', units: 'Quintil', interpretation: 'Cada hogar representa 20% de la población.' },
        { label: 'Ingreso ($k)', definition: 'Ingreso corriente mensual.', formula: '\\(y_k\\)', units: 'miles $', interpretation: 'Total acumulado = 40.' },
        { label: 'Participación (%)', definition: 'Fracción del ingreso total.', formula: '\\((y_k / 40)\\times 100\\)', units: '%', interpretation: 'Mide cuánto del total recibe cada grupo.' },
        { label: 'Acumulado Lₖ (%)', definition: 'Altura de la Curva de Lorenz.', formula: '\\(L_k = \\sum_{j\\le k} s_j\\)', units: '% acum.', interpretation: 'Se grafica en 20, 40, 60, 80 y 100%.' },
        { label: 'Área trapecio Bₖ', definition: 'Área del trapecio bajo la curva de Lorenz.', formula: '\\(0.2\\cdot\\frac{L_{k-1}+L_k}{2}\\)', units: 'área (0–0.5)', interpretation: 'La suma de Bₖ da B; luego Gini = 1 − 2B.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '1 (0–20%)' },
            { type: 'exogenous', display: '2' },
            { type: 'calc', display: '5.0', expected: 5, inputs: ['0-1'], recipe: '\\((2/40)\\times 100 = 5\\%\\)', hint: 'Divide 2 entre 40 y multiplica por 100.' },
            { type: 'calc', display: '5.0', expected: 5, inputs: ['0-2'], recipe: '\\(0 + 5 = 5\\%\\)', hint: 'Primer grupo: igual a su participación.' },
            { type: 'calc', display: '0.005', expected: 0.005, absTol: 0.002, inputs: ['0-3'], recipe: '\\(0.2\\times\\frac{0 + 0.05}{2} = 0.005\\)', hint: 'Base 0.2 × promedio de alturas (0 y 0.05).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2 (20–40%)' },
            { type: 'exogenous', display: '3' },
            { type: 'calc', display: '7.5', expected: 7.5, inputs: ['1-1'], recipe: '\\((3/40)\\times 100 = 7.5\\%\\)', hint: '3 / 40 = 7.5%.' },
            { type: 'calc', display: '12.5', expected: 12.5, inputs: ['0-3', '1-2'], recipe: '\\(5 + 7.5 = 12.5\\%\\)', hint: 'Suma 5% + 7.5%.' },
            { type: 'calc', display: '0.0175', expected: 0.0175, absTol: 0.002, inputs: ['0-3', '1-3'], recipe: '\\(0.2\\times\\frac{0.05 + 0.125}{2} = 0.0175\\)', hint: 'Base 0.2 × promedio (0.05 y 0.125).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '3 (40–60%)' },
            { type: 'exogenous', display: '5' },
            { type: 'calc', display: '12.5', expected: 12.5, inputs: ['2-1'], recipe: '\\((5/40)\\times 100 = 12.5\\%\\)', hint: '5 / 40 = 12.5%.' },
            { type: 'calc', display: '25.0', expected: 25, inputs: ['1-3', '2-2'], recipe: '\\(12.5 + 12.5 = 25\\%\\)', hint: '12.5 + 12.5 = 25%.' },
            { type: 'calc', display: '0.0375', expected: 0.0375, absTol: 0.002, inputs: ['1-3', '2-3'], recipe: '\\(0.2\\times\\frac{0.125 + 0.25}{2} = 0.0375\\)', hint: 'Base 0.2 × promedio (0.125 y 0.25).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '4 (60–80%)' },
            { type: 'exogenous', display: '6' },
            { type: 'calc', display: '15.0', expected: 15, inputs: ['3-1'], recipe: '\\((6/40)\\times 100 = 15\\%\\)', hint: '6 / 40 = 15%.' },
            { type: 'calc', display: '40.0', expected: 40, inputs: ['2-3', '3-2'], recipe: '\\(25 + 15 = 40\\%\\)', hint: '25 + 15 = 40%.' },
            { type: 'calc', display: '0.065', expected: 0.065, absTol: 0.002, inputs: ['2-3', '3-3'], recipe: '\\(0.2\\times\\frac{0.25 + 0.40}{2} = 0.065\\)', hint: 'Base 0.2 × promedio (0.25 y 0.40).' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '5 (80–100%)' },
            { type: 'exogenous', display: '24' },
            { type: 'calc', display: '60.0', expected: 60, inputs: ['4-1'], recipe: '\\((24/40)\\times 100 = 60\\%\\)', hint: '24 / 40 = 60%.' },
            { type: 'calc', display: '100.0', expected: 100, inputs: ['3-3', '4-2'], recipe: '\\(40 + 60 = 100\\%\\)', hint: 'Siempre cierra en 100%.' },
            { type: 'calc', display: '0.140', expected: 0.14, absTol: 0.002, inputs: ['3-3', '4-3'], recipe: '\\(0.2\\times\\frac{0.40 + 1.00}{2} = 0.140\\). Suma B = 0.265 → Gini = 1 − 2(0.265) = 0.47 ✓', hint: 'Base 0.2 × promedio (0.40 y 1.00).' },
          ],
        },
      ],
    },
  },
  {
    id: 'ponderadores-inpc-t7',
    blockId: 'E6',
    color: '#fbbf24',
    title: 'E6 · Canasta Oficial, Ponderadores y Aporte a Inflación (Tarea 7 Prob. 3)',
    schema: {
      intro:
        'Canasta de <strong>Tarea 7 Bloque G</strong>: 25 kg de tortillas, 15 L de gasolina y 50 viajes en transporte público. Calcula el costo de cada rubro en año 0 y año 1, su <strong>ponderador en el gasto base (%)</strong>, su variación porcentual y su <strong>contribución en puntos porcentuales</strong> a la inflación total (10.86%).',
      columns: [
        { label: 'Bien (Canasta q₀)', definition: 'Cantidad fija representativa.', formula: '\\(q_{j,0}\\)', units: 'Unidades', interpretation: 'Se mantiene constante entre periodos.' },
        { label: 'Precios (P₀ → P₁)', definition: 'Precio observado año 0 y año 1.', formula: '\\(P_0 \\to P_1\\)', units: '$', interpretation: 'Dato exógeno.' },
        { label: 'Costo Año 0 ($)', definition: 'Gasto base en ese bien.', formula: '\\(q_0 \\cdot P_0\\)', units: '$', interpretation: 'Suma total C₀ = $1,335.' },
        { label: 'Costo Año 1 ($)', definition: 'Gasto a precios del año 1.', formula: '\\(q_0 \\cdot P_1\\)', units: '$', interpretation: 'Suma total C₁ = $1,480.' },
        { label: 'Ponderador w₀ (%)', definition: 'Peso del bien en el gasto base.', formula: '\\((q_0 P_0 / 1335)\\times 100\\)', units: '%', interpretation: 'Tortillas pesan más (39.3%).' },
        { label: 'Aporte a inflación (pp)', definition: 'Contribución en puntos porcentuales.', formula: '\\(w_0 \\cdot \\pi_j = \\frac{\\Delta \\text{Costo}_j}{1335}\\times 100\\)', units: 'pp', interpretation: 'Suma de aportes = inflación total (10.86%).' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Tortillas (25 kg)' },
            { type: 'exogenous', display: '$21 → $23' },
            { type: 'calc', display: '525', expected: 525, inputs: ['0-1'], recipe: '\\(25 \\times 21 = 525\\)', hint: '25 × 21.' },
            { type: 'calc', display: '575', expected: 575, inputs: ['0-1'], recipe: '\\(25 \\times 23 = 575\\)', hint: '25 × 23.' },
            { type: 'calc', display: '39.3', expected: 39.33, absTol: 0.25, inputs: ['0-2'], recipe: '\\((525 / 1335)\\times 100 = 39.33\\%\\) (el que más pesa)', hint: 'Divide 525 entre 1,335 y ×100.' },
            { type: 'calc', display: '3.75', expected: 3.75, absTol: 0.15, inputs: ['0-2', '0-3'], recipe: '\\((575 - 525)/1335 \\times 100 = 3.75\\) pp', hint: 'Aumento $50 / gasto base $1,335 × 100.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Gasolina (15 L)' },
            { type: 'exogenous', display: '$24 → $27' },
            { type: 'calc', display: '360', expected: 360, inputs: ['1-1'], recipe: '\\(15 \\times 24 = 360\\)', hint: '15 × 24.' },
            { type: 'calc', display: '405', expected: 405, inputs: ['1-1'], recipe: '\\(15 \\times 27 = 405\\)', hint: '15 × 27.' },
            { type: 'calc', display: '27.0', expected: 26.97, absTol: 0.25, inputs: ['1-2'], recipe: '\\((360 / 1335)\\times 100 = 26.97\\%\\)', hint: 'Divide 360 entre 1,335 y ×100.' },
            { type: 'calc', display: '3.37', expected: 3.37, absTol: 0.15, inputs: ['1-2', '1-3'], recipe: '\\((405 - 360)/1335 \\times 100 = 3.37\\) pp (sube más %: +12.5%, ¡pero aporta menos!)', hint: 'Aumento $45 / $1,335 × 100.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Transporte (50 v.)' },
            { type: 'exogenous', display: '$9 → $10' },
            { type: 'calc', display: '450', expected: 450, inputs: ['2-1'], recipe: '\\(50 \\times 9 = 450\\)', hint: '50 × 9.' },
            { type: 'calc', display: '500', expected: 500, inputs: ['2-1'], recipe: '\\(50 \\times 10 = 500\\)', hint: '50 × 10.' },
            { type: 'calc', display: '33.7', expected: 33.71, absTol: 0.25, inputs: ['2-2'], recipe: '\\((450 / 1335)\\times 100 = 33.71\\%\\)', hint: 'Divide 450 entre 1,335 y ×100.' },
            { type: 'calc', display: '3.75', expected: 3.75, absTol: 0.15, inputs: ['2-2', '2-3'], recipe: '\\((500 - 450)/1335 \\times 100 = 3.75\\) pp. Total = 3.75 + 3.37 + 3.75 = 10.86% ✓', hint: 'Aumento $50 / $1,335 × 100.' },
          ],
        },
      ],
    },
  },
];
