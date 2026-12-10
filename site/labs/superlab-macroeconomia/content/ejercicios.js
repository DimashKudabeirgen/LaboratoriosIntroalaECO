/**
 * superlab-macroeconomia/content/ejercicios.js
 * Simulacro de Examen Final Macro en 3 niveles (estandar CIDE).
 */

export const EVALUACION_MACRO = {
  examMinutes: 90,

  level1: {
    quiz: [
      {
        blockId: 'G',
        prompt: 'Si \\(C = 600\\), \\(I = 200\\), \\(G = 250\\), exportaciones \\(X = 100\\) e importaciones \\(M = 150\\), ¿cuánto vale el PIB?',
        options: ['1,000', '1,100', '1,300'],
        answer: 0,
        explanation: '\\(Y = 600 + 200 + 250 + (100 - 150) = 1000\\). Las importaciones se restan porque ya estaban incluidas dentro de \\(C, I\\) o \\(G\\).',
      },
      {
        blockId: 'H',
        prompt: 'Un país tiene 46 millones de ocupados, 4 millones de desocupados y 80 millones en población adulta. Su tasa de desempleo y su tasa de participación son:',
        options: ['5% y 57.5%', '8% y 62.5%', '8.7% y 50%'],
        answer: 1,
        explanation: '\\(\\text{PEA} = 46 + 4 = 50\\) M. Desempleo \\(= 4/50 = 8\\%\\); participación \\(= 50/80 = 62.5\\%\\).',
      },
      {
        blockId: 'I',
        prompt: 'Si Banxico <strong>vende</strong> bonos en operaciones de mercado abierto, ¿qué pasa con la oferta monetaria y la tasa de interés?',
        options: ['Aumenta la oferta monetaria y baja la tasa de interés.', 'Disminuye la oferta monetaria y sube la tasa de interés.', 'No afecta la tasa de interés en el corto plazo.'],
        answer: 1,
        explanation: 'Al vender bonos, Banxico absorbe dinero de los bancos → contrae la oferta monetaria → sube \\(i\\) → enfría la DA.',
      },
      {
        blockId: 'J',
        prompt: 'La curva de Demanda Agregada (DA) tiene pendiente negativa debido a:',
        options: ['La sustitución microeconómica de bienes caros por bienes baratos.', 'El efecto riqueza, el efecto tasa de interés y el efecto tipo de cambio.', 'La ley de rendimientos marginales decrecientes.'],
        answer: 1,
        explanation: 'Cuando cambia el nivel general de todos los precios \\(P\\), operan esos tres canales macroeconómicos.',
      },
    ],

    vf: [
      {
        blockId: 'G',
        statement: 'Comprar acciones recién emitidas en la Bolsa Mexicana de Valores aumenta el componente de inversión (\\(I\\)) del PIB de ese año.',
        answer: false,
        rubric: '<strong>Falso.</strong> Comprar acciones es una transacción financiera (ahorro), no inversión en cuentas nacionales. Solo aumenta \\(I\\) cuando la empresa utiliza ese dinero para adquirir maquinaria, equipo, inventarios o construcción nueva.',
      },
      {
        blockId: 'H',
        statement: 'Si aumenta el número de trabajadores desalentados, la tasa oficial de desempleo sube.',
        answer: false,
        rubric: '<strong>Falso.</strong> Al dejar de buscar empleo salen de la fuerza laboral (PEA): el numerador cae proporcionalmente más rápido que el denominador, así que la tasa oficial <strong>baja</strong>.',
      },
      {
        blockId: 'I',
        statement: 'Una inflación mayor a la esperada beneficia a los acreedores porque reciben pagos con mayor valor real.',
        answer: false,
        rubric: '<strong>Falso.</strong> Reduce la tasa real ex post (\\(i - \\pi\\)): ganan los <strong>deudores</strong> (devuelven dinero que vale menos) y pierden los acreedores.',
      },
      {
        blockId: 'J',
        statement: 'En el largo plazo, un aumento de 8% en la oferta monetaria eleva de forma permanente la producción real (\\(Y\\)) en 8%.',
        answer: false,
        rubric: '<strong>Falso.</strong> La \\(OALP\\) es vertical en \\(Y_{\\text{nat}}\\). Por neutralidad monetaria, en el largo plazo un aumento de \\(M\\) solo eleva el nivel de precios \\(P\\), sin cambiar la producción real.',
      },
    ],
  },

  level2: {
    problems: [
      {
        blockId: 'G',
        title: 'PIB Nominal, Real, Deflactor e Inflación (Cuentas Nacionales)',
        prompt:
          'Año 1: PIB nominal = 1,200, PIB real = 1,000. Año 2: PIB nominal = 1,386, PIB real = 1,100. Calcula: (a) deflactor del año 1, (b) deflactor del año 2, (c) inflación medida con el deflactor (%) y (d) tasa de crecimiento del PIB real (%).',
        inputs: [
          { label: 'Deflactor año 1', unit: 'índice', expected: 120 },
          { label: 'Deflactor año 2', unit: 'índice', expected: 126 },
          { label: 'Inflación (%)', unit: '%', expected: 5 },
          { label: 'Crecimiento PIB real (%)', unit: '%', expected: 10 },
        ],
        hints: [
          'Usa \\(D_t = 100 \\cdot \\mathrm{PIB}_N / \\mathrm{PIB}_R\\) para ambos años.',
          'Inflación \\(= (D_2 - D_1)/D_1 \\times 100\\). Crecimiento real \\(= (1100 - 1000)/1000 \\times 100\\).',
        ],
        solution:
          '<p>\\(D_1 = 100(1200/1000) = 120\\); \\(D_2 = 100(1386/1100) = 126\\). Inflación \\(= (126 - 120)/120 = 5\\%\\). Crecimiento real \\(= (1100 - 1000)/1000 = 10\\%\\).</p>' +
          '<p><strong>Verificación por dos caminos:</strong> crecimiento nominal \\(= (1386 - 1200)/1200 = 15.5\\% \\approx 10\\% + 5\\% + (0.10)(0.05) = 15.5\\%\\) ✓.</p>',
      },
      {
        blockId: 'I',
        title: 'Teoría Cuantitativa, Multiplicador Monetario y Multiplicador Fiscal',
        prompt:
          '(a) Con \\(M = 500, V = 4, Y = 1000\\), calcula el nivel de precios \\(P\\). (b) Si \\(M\\) crece 10%, \\(V\\) es constante y \\(Y\\) crece 3%, ¿cuál es la inflación aproximada (%)? (c) Con coeficiente de reservas \\(R = 0.2\\) y compra de bonos por $50 millones, ¿cuál es el aumento máximo \\(\\Delta M\\)? (d) Con \\(\\mathrm{PMgC} = 0.8\\) y \\(\\Delta G = 20\\), ¿cuánto se desplaza la DA sin <em>crowding out</em>?',
        inputs: [
          { label: 'Nivel de precios \\(P\\)', unit: 'índice', expected: 2 },
          { label: 'Inflación aprox. (%)', unit: '%', expected: 7 },
          { label: '\\(\\Delta M_{\\max}\\)', unit: 'M$', expected: 250 },
          { label: '\\(\\Delta DA\\) (sin crowding out)', unit: 'u', expected: 100 },
        ],
        hints: [
          'Despeja \\(P = MV/Y\\) y usa \\(\\%\\Delta P \\approx \\%\\Delta M - \\%\\Delta Y\\).',
          'Multiplicador bancario \\(= 1/0.2 = 5\\). Multiplicador fiscal \\(= 1/(1 - 0.8) = 5\\).',
        ],
        solution:
          '<p>(a) \\(P = (500 \\times 4)/1000 = 2\\). (b) \\(10 - 3 = 7\\%\\). (c) \\(m = 5 \\Rightarrow \\Delta M = 250\\). (d) \\(k = 5 \\Rightarrow \\Delta DA = 5 \\times 20 = 100\\).</p>',
      },
      {
        blockId: 'G',
        title: '[Tarea 7 Oficial · Sesión 19] Pan y Café: Cociente Exacto vs. Resta y Compuesta',
        prompt:
          'Año 1 (base): 120 panes a $4.00 y 40 kg de café a $60.00 (PIB = $2,880). Año 2: 130 panes a $4.50 y 36 kg de café a $70.00. Calcula: (a) PIB nominal Año 2, (b) PIB real Año 2 a precios del Año 1, (c) Deflactor Año 2, y (d) crecimiento real EXACTO (%) usando el cociente (¡no restando tasas!). Además, si la inflación mensual es 0.42% durante 12 meses, recuerda que la anual compuesta es 5.16%.',
        inputs: [
          { label: '(a) PIB nominal Año 2', unit: '$', expected: 3105 },
          { label: '(b) PIB real Año 2', unit: '$', expected: 2680 },
          { label: '(c) Deflactor Año 2', unit: 'índice', expected: 115.86, absTol: 0.2 },
          { label: '(d) Crecimiento real exacto (%)', unit: '%', expected: -6.94, absTol: 0.15 },
        ],
        hints: [
          'Nominal 2: \\(4.5(130) + 70(36) = 585 + 2520 = 3,105\\). Real 2: \\(4(130) + 60(36) = 520 + 2160 = 2,680\\).',
          'Deflactor = \\(100 \\times (3105/2680) = 115.86\\). Crecimiento real = \\((2680/2880 - 1)\\times 100\\).',
        ],
        solution:
          '<p>(a) 3,105 (+7.81%). (b) 2,680. (c) Deflactor = 115.86 (+15.86%). (d) Crecimiento real exacto = \\(\\frac{2680}{2880} - 1 = \\frac{1.0781}{1.1586} - 1 = \\mathbf{-6.94\\%}\\) (el alumno que resta \\(7.81 - 15.86 = -8.05\\%\\) comete el error de restar en tasas amplias).</p>',
      },
    ],
  },

  level3: {
    examBankMinutes: 45,
    examBank: [
      {
        blockId: 'G',
        kind: 'Cuentas nacionales',
        prompt: '¿Cuál de las siguientes operaciones SÍ se contabiliza dentro del PIB de México en el año en curso?',
        options: [
          'La compra de una casa construida hace 15 años.',
          'El pago de una pensión pública de adulto mayor (transferencia).',
          'La comisión cobrada por una agencia inmobiliaria al concretar la venta de esa casa usada.',
        ],
        answer: 2,
        explanation: 'La casa usada y las transferencias no representan nueva producción corriente; el servicio de intermediación inmobiliaria prestado este año SÍ genera valor añadido.',
      },
      {
        blockId: 'G',
        type: 'num',
        prompt: 'En una economía: \\(C = 640\\), \\(I = 210\\), \\(G = 130\\), exportaciones \\(X = 180\\) e importaciones \\(M = 200\\). Calcula el PIB total \\(Y\\).',
        inputLabel: 'PIB total (Y)',
        unit: 'miles M$',
        expected: 960,
        placeholder: '960',
        explanation: '\\(Y = C + I + G + (X - M) = 640 + 210 + 130 + (180 - 200) = 960\\).',
      },
      {
        blockId: 'G',
        type: 'num',
        prompt: 'Si el PIB nominal de un año es 1,440 y el PIB real (a precios del año base) es 1,200, ¿cuánto vale el Deflactor del PIB?',
        inputLabel: 'Deflactor del PIB',
        unit: 'índice',
        expected: 120,
        placeholder: '120',
        explanation: '\\(D_t = 100 \\cdot (1440 / 1200) = 120\\).',
      },
      {
        blockId: 'G',
        kind: 'INPC vs. Deflactor',
        prompt: 'Si sube fuertemente el precio internacional del trigo importado que usan las panaderías mexicanas, ¿qué indicador de precios refleja el impacto más directamente?',
        options: [
          'El INPC, porque mide una canasta de consumo que incluye bienes importados.',
          'El Deflactor del PIB, porque excluye los productos nacionales.',
          'Ninguno, porque los alimentos están excluidos del INPC.',
        ],
        answer: 0,
        explanation: 'El deflactor solo mide bienes y servicios producidos dentro del país; el INPC incluye el consumo de bienes importados.',
      },
      {
        blockId: 'G',
        type: 'num',
        prompt: 'Un pagaré ofrece tasa nominal \\(i = 11\\%\\) anual cuando la inflación es \\(\\pi = 6\\%\\). Usando la aproximación lineal de Fisher (\\(r \\approx i - \\pi\\)), ¿cuál es la tasa real aproximada (%)?',
        inputLabel: 'Tasa real aproximada',
        unit: '%',
        expected: 5,
        absTol: 0.35,
        placeholder: '5',
        explanation: 'Aproximación de Fisher: \\(r \\approx 11 - 6 = 5\\%\\) (exacta: \\((1.11/1.06) - 1 = 4.72\\%\\); ambas aceptadas dentro de tolerancia).',
      },
      {
        blockId: 'G',
        kind: 'Stocks vs. flujos',
        prompt: 'Según la distinción fundamental entre <em>stock</em> y <em>flujo</em>, ¿qué par está correctamente clasificado?',
        options: [
          'PIB = stock; deuda pública acumulada = flujo.',
          'Déficit fiscal anual = flujo; deuda pública acumulada = stock.',
          'Riqueza familiar = flujo; salario mensual = stock.',
        ],
        answer: 1,
        explanation: 'El déficit anual es un flujo (por año) que se suma cada periodo al stock acumulado de deuda pública.',
      },
      {
        blockId: 'H',
        kind: 'Crecimiento LP',
        prompt: 'Por rendimientos decrecientes del capital (\\(K/L\\)), un aumento permanente en la tasa de ahorro de un país produce:',
        options: [
          'Una tasa de crecimiento del PIB per cápita permanentemente más alta para siempre.',
          'Un mayor crecimiento temporal y un nivel de ingreso per cápita más alto en el largo plazo, pero no mayor tasa de crecimiento perpetua sin progreso tecnológico.',
          'Una caída inmediata en el nivel de productividad.',
        ],
        answer: 1,
        explanation: 'Más ahorro eleva el nivel de estado estacionario de \\(Y/L\\), pero solo el progreso tecnológico (\\(A\\)) sostiene crecimiento continuo en el largo plazo.',
      },
      {
        blockId: 'H',
        type: 'num',
        prompt: 'Economía cerrada con \\(Y = 1,000\\), \\(C = 650\\), impuestos netos \\(T = 180\\) y gasto público \\(G = 210\\). Calcula el ahorro nacional total \\(S\\).',
        inputLabel: 'Ahorro nacional (S)',
        unit: 'u',
        expected: 140,
        placeholder: '140',
        explanation: '\\(S_{\\text{priv}} = Y - T - C = 170\\); \\(S_{\\text{pub}} = T - G = -30\\). Así \\(S = 170 - 30 = 140\\) (o directo \\(Y - C - G = 140\\)).',
      },
      {
        blockId: 'H',
        kind: 'Fondos prestables',
        prompt: 'En el mercado de fondos prestables de una economía cerrada, un aumento del déficit público (\\(G > T\\)) provoca:',
        options: [
          'Desplazamiento de la oferta de ahorro hacia la izquierda, aumento en la tasa real \\(r\\) y caída en la inversión privada (crowding out).',
          'Desplazamiento de la oferta de ahorro hacia la derecha y caída en \\(r\\).',
          'Aumento simultáneo de la inversión privada y del ahorro público.',
        ],
        answer: 0,
        explanation: 'El déficit reduce el ahorro público, contrae los fondos disponibles para el sector privado, encarece \\(r\\) y desplaza inversión.',
      },
      {
        blockId: 'H',
        type: 'num',
        prompt: 'Datos ENOE simplificados: 57 millones de ocupados, 3 millones de desocupados buscando empleo y 40 millones fuera de la fuerza laboral. Calcula la tasa de desocupación oficial (%).',
        inputLabel: 'Tasa de desocupación',
        unit: '%',
        expected: 5,
        placeholder: '5',
        explanation: '\\(\\mathrm{PEA} = 57 + 3 = 60\\) millones. Tasa de desocupación \\(= (3 / 60) \\times 100 = 5\\%\\).',
      },
      {
        blockId: 'H',
        kind: 'Mercado laboral México',
        prompt: 'Si medio millón de desempleados se desalienta y deja de buscar trabajo activamente, ¿qué ocurre de inmediato con la tasa oficial de desempleo?',
        options: [
          'Sube, porque aumenta la precariedad.',
          'Baja, porque salen del numerador y del denominador (PEA), aunque la situación real del mercado empeoró.',
          'No cambia en absoluto.',
        ],
        answer: 1,
        explanation: 'Los trabajadores desalentados dejan de contarse en la PEA, reduciendo artificialmente la tasa oficial de desempleo.',
      },
      {
        blockId: 'I',
        type: 'num',
        prompt: 'Con un coeficiente de reservas bancarias \\(R = 12.5\\%\\) (\\(0.125\\)) y una compra de bonos de Banxico por $30 millones, ¿cuál es el incremento máximo posible en la oferta monetaria (\\(\\Delta M_{\\max}\\))?',
        inputLabel: 'Expansión monetaria máxima',
        unit: 'millones $',
        expected: 240,
        placeholder: '240',
        explanation: 'Multiplicador \\(m = 1 / 0.125 = 8\\). Expansión máxima: \\(8 \\times 30 = 240\\) millones.',
      },
      {
        blockId: 'I',
        kind: 'Política monetaria Banxico',
        prompt: 'Para combatir presiones inflacionarias de demanda, Banxico adopta una postura restrictiva. En el modelo del mercado de dinero esto corresponde a:',
        options: [
          'Comprar bonos en OMA para expandir la oferta monetaria y bajar \\(i\\).',
          'Vender bonos en OMA para retirar liquidez (\\(OM\\) ←) y elevar la tasa de interés objetivo \\(i\\).',
          'Imprimir billetes para financiar el gasto público.',
        ],
        answer: 1,
        explanation: 'Vender bonos absorbe reservas bancarias, contrae la oferta de dinero y eleva la tasa de interés para moderar la DA.',
      },
      {
        blockId: 'I',
        type: 'num',
        prompt: 'Según la teoría cuantitativa del dinero (\\(M\\cdot V = P\\cdot Y\\)), si \\(V\\) es constante, la oferta monetaria crece 9% anual y el PIB real crece 2.5% anual, ¿cuál es la inflación aproximada de largo plazo (%)?',
        inputLabel: 'Inflación largo plazo',
        unit: '%',
        expected: 6.5,
        placeholder: '6.5',
        explanation: '\\(\\pi \\approx \\%\\Delta M - \\%\\Delta Y = 9\\% - 2.5\\% = 6.5\\%\\).',
      },
      {
        blockId: 'I',
        kind: 'Efecto distributivo',
        prompt: 'Firmaste un crédito hipotecario a tasa nominal fija del 9% esperando una inflación del 4%, pero la inflación resulta ser del 8%. En términos reales:',
        options: [
          'Gana el deudor y pierde el banco acreedor, porque la tasa real ex post cayó de 5% a 1%.',
          'Gana el banco acreedor y pierde el deudor.',
          'Nadie gana ni pierde porque la tasa nominal no cambió.',
        ],
        answer: 0,
        explanation: 'La inflación inesperadamente alta abarata el valor real de las deudas pactadas a tasa nominal fija.',
      },
      {
        blockId: 'J',
        type: 'num',
        prompt: 'Una laptop cuesta $1,000 USD en EE. UU. y $22,000 MXN en México con tipo de cambio nominal de 20 MXN por USD (\\(e = 1/20\\) USD/MXN). Calcula el tipo de cambio real \\(\\varepsilon = e \\cdot P / P^*\\).',
        inputLabel: 'Tipo de cambio real ε',
        unit: 'canastas',
        expected: 1.1,
        absTol: 0.02,
        placeholder: '1.1',
        explanation: '\\(\\varepsilon = (1/20) \\times (22000 / 1000) = 1.10\\) (> 1: el bien resulta 10% más caro en México en dólares).',
      },
      {
        blockId: 'J',
        kind: 'Economía abierta',
        prompt: 'Si el peso mexicano se aprecia fuertemente en términos reales (sube \\(\\varepsilon\\)), el efecto esperado sobre la balanza comercial es:',
        options: [
          'Se encarecen los bienes mexicanos en el extranjero y se abaratan importaciones → caen las exportaciones netas (\\(XN\\)).',
          'Se abaratan las exportaciones mexicanas y sube \\(XN\\).',
          'No afecta en absoluto ni a exportaciones ni a importaciones.',
        ],
        answer: 0,
        explanation: 'Una apreciación real reduce la competitividad precio de las exportaciones mexicanas y abarata bienes importados, reduciendo \\(XN\\).',
      },
      {
        blockId: 'J',
        kind: 'Modelo OA–DA',
        prompt: 'Un encarecimiento súbito del gas natural y los fletes marítimos desplaza la curva OACP hacia la izquierda. En el corto plazo esto genera:',
        options: [
          'Expansión con deflación (↑Y, ↓P).',
          'Estanflación: caída en el PIB real (↓Y) acompañada de mayor nivel de precios (↑P).',
          'Desplazamiento permanente de la OALP hacia la derecha.',
        ],
        answer: 1,
        explanation: 'Los choques adversos de oferta elevan costos de producción, provocando simultáneamente recesión e inflación (estanflación).',
      },
      {
        blockId: 'J',
        type: 'num',
        prompt: 'En una economía con propensión marginal a consumir \\(\\mathrm{PMgC} = 0.8\\), el gobierno aumenta el gasto en \\(\\Delta G = 15\\). Ignorando crowding out, ¿cuál es el desplazamiento total de la Demanda Agregada (\\(\\Delta Y_{DA}\\))?',
        inputLabel: 'Desplazamiento total ΔDA',
        unit: 'unidades',
        expected: 75,
        placeholder: '75',
        explanation: 'Multiplicador keynesiano \\(k = 1 / (1 - 0.8) = 5\\). Así \\(\\Delta Y_{DA} = 5 \\times 15 = 75\\).',
      },
      {
        blockId: 'J',
        kind: 'Estabilización LP',
        prompt: 'Tras una brecha recesiva provocada por una caída de la Demanda Agregada, si ni el gobierno ni el banco central intervienen, ¿cómo retorna la economía al equilibrio de largo plazo en OA–DA?',
        options: [
          'La OALP se desplaza permanentemente a la izquierda hasta tocar el nuevo punto.',
          'Con el tiempo caen las expectativas de precios y los salarios nominales, desplazando la OACP a la derecha hasta recuperar \\(Y_{\\text{nat}}\\) a un nivel de precios más bajo.',
          'La economía permanece en recesión con el mismo nivel de precios eternamente.',
        ],
        answer: 1,
        explanation: 'Al ajustarse a la baja salarios y precios esperados (\\(P^e\\)), la \\(OACP\\) se desplaza a la derecha y devuelve el producto a \\(Y_{\\text{nat}}\\).',
      },
    ],

    integration: {
      blockId: 'J',
      title: 'Integración Macro: Caída de Confianza + Estabilización Fiscal y Monetaria',
      prompt:
        'Una caída brusca de confianza contrae el consumo en una economía con \\(\\mathrm{PMgC} = 0.75\\), provocando una brecha recesiva de 200 unidades en la Demanda Agregada. Calcula: (a) el multiplicador keynesiano puro \\(k\\), (b) el aumento de gasto público \\(\\Delta G\\) necesario para cerrar la brecha de 200 ignorando <em>crowding out</em>, y (c) si el país crece al 3.5% anual en el largo plazo, ¿en cuántos años duplica su PIB per cápita (regla del 70)?',
      inputs: [
        { label: 'Multiplicador \\(k\\)', unit: 'adim.', expected: 4 },
        { label: '\\(\\Delta G\\) requerido (sin crowding out)', unit: 'u', expected: 50 },
        { label: 'Años para duplicar PIB (3.5%)', unit: 'años', expected: 20 },
      ],
      hints: [
        '\\(k = 1 / (1 - 0.75) = 4\\); divide la brecha (200) entre \\(k\\).',
        'Regla del 70: \\(70 / 3.5 = 20\\). En la práctica haría falta un \\(\\Delta G > 50\\) por el <em>crowding out</em>.',
      ],
      solution:
        '<p>(a) \\(k = 4\\). (b) \\(\\Delta G = 200 / 4 = 50\\) (en la práctica mayor a 50 porque \\(\\uparrow Y \\Rightarrow \\uparrow M^d \\Rightarrow \\uparrow i \\Rightarrow \\downarrow I\\)). (c) \\(70 / 3.5 = 20\\) años.</p>',
    },

    essay: {
      blockId: 'J',
      title: 'Juicio Crítico Macro: ¿Debe Banxico subir tasas o acomodar un choque adverso de oferta?',
      prompt:
        'Ante un encarecimiento global de energía y alimentos que sube la inflación mexicana a 6.5% mientras el crecimiento del PIB se desacelera a 0.8%, evalúa si Banxico debe priorizar el anclaje de expectativas (subir tasas) o estimular la actividad (bajar tasas).',
      criteria: [
        '(i) Identificar ganadores y perdedores de cada estrategia (deudores, ahorradores, trabajadores formales/informales, exportadores).',
        '(ii) Presentar el mejor argumento a favor de mantener postura restrictiva y el mejor argumento a favor de una postura acomodaticia (steelmanning).',
        '(iii) Distinguir claramente choque de oferta vs. choque de demanda y corto plazo vs. largo plazo en OA–DA.',
        '(iv) Especificar qué datos concretos de INEGI/Banxico (inflación subyacente, expectativas a 12–48 meses, brecha del producto) decidirían la postura.',
      ],
      modelGuide:
        '<ul>' +
        '<li><strong>Postura restrictiva (mandato Banxico):</strong> evita efectos de segundo orden (desanclaje de expectativas y espiral precios-salarios), protegiendo salarios reales de los deciles más bajos que sufren más la inflación de alimentos.</li>' +
        '<li><strong>Postura acomodaticia:</strong> como el choque es de oferta, tasas muy altas agravan la caída del empleo y la inversión sin resolver cuellos de botella logísticos ni precios internacionales de energía.</li>' +
        '<li><strong>Evidencia decisiva:</strong> separación entre inflación <em>subyacente</em> (servicios/mercancías) y <em>no subyacente</em> (energía/agro), encuestas de expectativas de largo plazo de Banxico y holgura del mercado laboral (ENOE).</li>' +
        '</ul>',
    },
  },
};
