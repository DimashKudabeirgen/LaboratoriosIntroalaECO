/**
 * superlab-macroeconomia/content/tablas.js
 * 5 Tablas Interactivas CIDE de Macroeconomia cubriendo todos los bloques G-J:
 *  1) Bloque G · Cuentas Nacionales: PIB Nominal, PIB Real y Deflactor
 *  2) Bloque G · Canasta INPC, Salario Real y Ecuacion de Fisher
 *  3) Bloque H · Ahorro Nacional, Fondos Prestables y Tasas Laborales ENOE
 *  4) Bloque I · Multiplicador Monetario por Rondas y Teoria Cuantitativa (MV=PY)
 *  5) Bloque J · Economia Abierta (ε = eP/P*), Balanza Comercial y Multiplicador del Gasto
 */

export const TABLAS_MACRO = [
  {
    id: 'pib-deflactor',
    blockId: 'G',
    color: '#22d3ee',
    title: 'G · Cuentas Nacionales: PIB Nominal, Real y Deflactor',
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
    title: 'G · Canasta INPC, Salario Real y Ecuación de Fisher',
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
  {
    id: 'ahorro-fondos-enoe-h',
    blockId: 'H',
    color: '#34d399',
    title: 'H · Ahorro Nacional, Crowding Out y ENOE (Bloque H)',
    schema: {
      intro:
        'Economía cerrada con \\(Y = 1,000\\), \\(C = 650\\) e impuestos \\(T = 200\\). Compara tres escenarios fiscales (Superávit, Equilibrio y Déficit) calculando ahorro privado \\(S_{\\text{priv}} = Y - T - C\\), ahorro público \\(S_{\\text{pub}} = T - G\\) y ahorro nacional total \\(S = I\\) disponible para inversión.',
      columns: [
        { label: 'Escenario Fiscal', definition: 'Postura presupuestal del gobierno.', formula: 'Balance = T − G', units: 'Escenario', interpretation: 'Muestra si el sector público aporta o absorbe ahorro.' },
        { label: 'Gasto G', definition: 'Compras gubernamentales de bienes y servicios.', formula: '\\(G\\)', units: 'u.m.', interpretation: 'Subir G sin subir T genera déficit público.' },
        { label: 'S privado', definition: 'Ahorro de hogares y empresas.', formula: '\\(Y - T - C\\)', units: 'u.m.', interpretation: 'Con Y=1000, T=200, C=650 vale siempre 150.' },
        { label: 'S público', definition: 'Superávit (+) o déficit (−) del gobierno.', formula: '\\(T - G\\)', units: 'u.m.', interpretation: 'Negativo cuando G > T.' },
        { label: 'S nacional = Inversión I', definition: 'Fondos totales disponibles para inversión física.', formula: '\\(S_{\\text{priv}} + S_{\\text{pub}}\\)', units: 'u.m.', interpretation: 'Un déficit desplaza inversión privada (crowding out).' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: '1. Superávit Fiscal' },
            { type: 'exogenous', display: '170' },
            { type: 'calc', display: '150', expected: 150, inputs: ['0-1'], recipe: '\\(1000 - 200 - 650 = 150\\)', hint: 'Y − T − C = 1000 − 200 − 650.' },
            { type: 'calc', display: '+30', expected: 30, inputs: ['0-1'], recipe: '\\(200 - 170 = +30\\)', hint: 'Impuestos (200) menos Gasto (170).' },
            { type: 'calc', display: '180', expected: 180, inputs: ['0-2', '0-3'], recipe: '\\(150 + 30 = 180\\)', hint: 'Suma S privado + S público.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '2. Presupuesto Equilibrado' },
            { type: 'exogenous', display: '200' },
            { type: 'calc', display: '150', expected: 150, inputs: ['1-1'], recipe: '\\(1000 - 200 - 650 = 150\\)', hint: 'Y − T − C = 150.' },
            { type: 'calc', display: '0', expected: 0, inputs: ['1-1'], recipe: '\\(200 - 200 = 0\\)', hint: 'T − G = 200 − 200.' },
            { type: 'calc', display: '150', expected: 150, inputs: ['1-2', '1-3'], recipe: '\\(150 + 0 = 150\\)', hint: 'Toda la inversión la financia el ahorro privado.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: '3. Déficit Fiscal (Crowding out)' },
            { type: 'exogenous', display: '240' },
            { type: 'calc', display: '150', expected: 150, inputs: ['2-1'], recipe: '\\(1000 - 200 - 650 = 150\\)', hint: 'Y − T − C = 150.' },
            { type: 'calc', display: '-40', expected: -40, inputs: ['2-1'], recipe: '\\(200 - 240 = -40\\)', hint: 'Déficit fiscal (escribe −40).' },
            { type: 'calc', display: '110', expected: 110, inputs: ['2-2', '2-3'], recipe: '\\(150 - 40 = 110\\) (cayeron −40 u de inversión)', hint: '150 + (−40) = 110.' },
          ],
        },
      ],
    },
  },
  {
    id: 'multiplicador-bancario-i',
    blockId: 'I',
    color: '#fbbf24',
    title: 'I · Creación Bancaria de Dinero por Rondas (R = 20%)',
    schema: {
      intro:
        'Banxico compra bonos por <strong>$100 millones</strong> (inyección inicial de reservas). Cada banco guarda exactamente \\(R = 20\\%\\) de reservas y presta el 80% restante, que se vuelve un nuevo depósito en el siguiente banco. Verifica la serie hacia \\(m = 1/0.20 = 5\\) (\\(\\Delta M_{\\max} = \\$500\\) M).',
      columns: [
        { label: 'Etapa / Banco', definition: 'Ronda de intermediación bancaria.', formula: 'Ronda n', units: 'Banco', interpretation: 'El dinero primario entra por OMA y se multiplica en depósitos.' },
        { label: 'Nuevo Depósito', definition: 'Depósito recibido proveniente del préstamo previo.', formula: '\\(\\Delta D_n\\)', units: 'M$', interpretation: 'Cada ronda aporta 80% de la ronda anterior.' },
        { label: 'Reservas Guardadas (20%)', definition: 'Fracción obligatoria/prudencial retenida.', formula: '\\(0.20 \\cdot \\Delta D_n\\)', units: 'M$', interpretation: 'No vuelve a circular como crédito.' },
        { label: 'Nuevo Préstamo (80%)', definition: 'Crédito otorgado que genera un nuevo depósito.', formula: '\\(0.80 \\cdot \\Delta D_n\\)', units: 'M$', interpretation: 'Expande la oferta monetaria M1.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Banco 1 (inyección OMA)' },
            { type: 'exogenous', display: '100.0' },
            { type: 'calc', display: '20.0', expected: 20, inputs: ['0-1'], recipe: '\\(0.20 \\times 100 = 20\\)', hint: '20% de 100.' },
            { type: 'calc', display: '80.0', expected: 80, inputs: ['0-1'], recipe: '\\(0.80 \\times 100 = 80\\)', hint: '80% de 100 se presta.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Banco 2' },
            { type: 'calc', display: '80.0', expected: 80, inputs: ['0-3'], recipe: 'El préstamo de Banco 1 (80) se deposita aquí.', hint: 'Igual al préstamo de la fila 1.' },
            { type: 'calc', display: '16.0', expected: 16, inputs: ['1-1'], recipe: '\\(0.20 \\times 80 = 16\\)', hint: '20% de 80.' },
            { type: 'calc', display: '64.0', expected: 64, inputs: ['1-1'], recipe: '\\(0.80 \\times 80 = 64\\)', hint: '80% de 80.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Banco 3' },
            { type: 'calc', display: '64.0', expected: 64, inputs: ['1-3'], recipe: 'El préstamo de Banco 2 (64) se deposita aquí.', hint: 'Igual al préstamo de Banco 2.' },
            { type: 'calc', display: '12.8', expected: 12.8, absTol: 0.1, inputs: ['2-1'], recipe: '\\(0.20 \\times 64 = 12.8\\)', hint: '20% de 64.' },
            { type: 'calc', display: '51.2', expected: 51.2, absTol: 0.1, inputs: ['2-1'], recipe: '\\(0.80 \\times 64 = 51.2\\)', hint: '80% de 64.' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Total Acumulado (∞ rondas)' },
            { type: 'calc', display: '500.0', expected: 500, inputs: ['0-1'], recipe: '\\(100 \\times (1 / 0.20) = 500\\) M$', hint: 'Multiplica 100 por el multiplicador m = 5.' },
            { type: 'calc', display: '100.0', expected: 100, inputs: ['3-1'], recipe: '\\(0.20 \\times 500 = 100\\) (iguala las reservas creadas por Banxico)', hint: '20% de 500 = 100.' },
            { type: 'calc', display: '400.0', expected: 400, inputs: ['3-1'], recipe: '\\(500 - 100 = 400\\) M$ de créditos totales.', hint: '80% de 500.' },
          ],
        },
      ],
    },
  },
  {
    id: 'abierta-multiplicador-j',
    blockId: 'J',
    color: '#fb7185',
    title: 'J · Tipo de Cambio Real (PPA) y Multiplicador Fiscal',
    schema: {
      intro:
        'Compara la competitividad de una canasta en CDMX frente a Houston (\\(P^* = \\$10\\) USD) bajo dos escenarios cambiarios usando \\(\\varepsilon = e \\cdot P / P^*\\) (donde \\(e = \\text{USD por 1 MXN} = 1/\\text{MXN por USD}\\)). Además verifica \\(S = I + XN\\).',
      columns: [
        { label: 'Escenario', definition: 'Régimen de precios y tipo de cambio.', formula: 'PPA si ε = 1.0', units: 'Caso', interpretation: 'Si ε > 1 el peso está apreciado en términos reales.' },
        { label: 'Cotización (MXN/USD)', definition: 'Pesos necesarios para comprar 1 dólar.', formula: '\\(1/e\\)', units: 'MXN/USD', interpretation: 'Baja cuando el peso se aprecia nominalmente.' },
        { label: 'Precio local P (MXN)', definition: 'Precio de la canasta mexicana.', formula: '\\(P\\)', units: 'MXN', interpretation: 'Sube si hay mayor inflación local.' },
        { label: 'Tipo Cambio Real ε', definition: 'Canastas externas por canasta mexicana.', formula: '\\(\\varepsilon = \\frac{(1/\\text{MXN/USD})\\cdot P}{10}\\)', units: 'canastas ext.', interpretation: 'Arriba de 1 encarece exportaciones y frena XN.' },
        { label: 'Competitividad / Signo XN', definition: 'Efecto esperado sobre balanza comercial.', formula: 'Apreciado vs. Depreciado', units: 'Dirección', interpretation: 'Mayor ε presiona hacia XN menor.' },
      ],
      rows: [
        {
          cells: [
            { type: 'label', display: 'Caso 1 · Paridad PPA Exacta' },
            { type: 'exogenous', display: '20' },
            { type: 'exogenous', display: '200' },
            { type: 'calc', display: '1.00', expected: 1, absTol: 0.03, inputs: ['0-1', '0-2'], recipe: '\\(\\frac{(1/20)\\cdot 200}{10} = \\frac{10}{10} = 1.00\\)', hint: 'Convierte $200 MXN a USD entre 20 (= $10 USD) y divide entre P* = $10.' },
            { type: 'exogenous', display: 'Equilibrio PPA (ε = 1.0)' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Caso 2 · Superpeso + Inflación local' },
            { type: 'exogenous', display: '18' },
            { type: 'exogenous', display: '216' },
            { type: 'calc', display: '1.20', expected: 1.2, absTol: 0.03, inputs: ['1-1', '1-2'], recipe: '\\(\\frac{(1/18)\\cdot 216}{10} = \\frac{12}{10} = 1.20\\)', hint: '216 / 18 = $12 USD; dividido entre $10 USD da 1.20.' },
            { type: 'exogenous', display: 'Apreciado +20% (caen XN)' },
          ],
        },
        {
          cells: [
            { type: 'label', display: 'Caso 3 · Depreciación Real' },
            { type: 'exogenous', display: '25' },
            { type: 'exogenous', display: '200' },
            { type: 'calc', display: '0.80', expected: 0.8, absTol: 0.03, inputs: ['2-1', '2-2'], recipe: '\\(\\frac{(1/25)\\cdot 200}{10} = \\frac{8}{10} = 0.80\\)', hint: '200 / 25 = $8 USD; dividido entre $10 USD da 0.80.' },
            { type: 'exogenous', display: 'Más competitivo (suben XN)' },
          ],
        },
      ],
    },
  },
];
