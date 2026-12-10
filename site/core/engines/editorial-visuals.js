/**
 * core/engines/editorial-visuals.js
 * Motor de laminas editoriales organicas estilo The Economist / Stripe Press / Cubee:
 * combina fotografia editorial de estudio con graficas vectoriales de datos reales
 * (Mankiw, CORE Econ 2.0, INEGI y Banco de Mexico) 100% adaptables a modo oscuro y claro.
 */

function svgHeader(viewBox, label) {
  return `<svg viewBox="${viewBox}" role="img" aria-label="${label}" class="ed-chart-svg">`;
}

const CHARTS = {
  'core-hockey-stick': () => ({
    kicker: 'CORE Econ 2.0 — Unidad 1 (Maddison Project)',
    title: 'El "Palo de Hockey" de la historia económica',
    caption: 'PIB per cápita real estimado (USD 1990 PPP, años 1000–2020). Tras siglos de crecimiento casi nulo, la revolución tecnológica dispara la productividad.',
    html: `
      ${svgHeader('0 0 460 220', 'Gráfica del Palo de Hockey de CORE Econ')}
        <defs>
          <linearGradient id="hkArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#38bdf8" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="44" y1="184" x2="438" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="44" y1="22" x2="44" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="44" y1="140" x2="438" y2="140" stroke="var(--lab-border)" stroke-dasharray="3 4"/>
        <line x1="44" y1="90" x2="438" y2="90" stroke="var(--lab-border)" stroke-dasharray="3 4"/>
        <line x1="312" y1="26" x2="312" y2="184" stroke="#fbbf24" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.7"/>
        <text x="306" y="38" text-anchor="end" fill="#fbbf24" font-size="10" font-weight="600">Rev. Industrial (~1800)</text>
        <path d="M 48,176 L 140,175 L 230,173 L 310,166 L 352,146 L 388,96 L 430,30 L 430,184 L 48,184 Z" fill="url(#hkArea)"/>
        <path d="M 48,176 L 140,175 L 230,173 L 310,166 L 352,146 L 388,96 L 430,30" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M 48,178 L 230,176 L 312,174 L 365,162 L 400,136 L 430,104" fill="none" stroke="#34d399" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="430" cy="30" r="4.5" fill="#38bdf8"/>
        <circle cx="430" cy="104" r="4" fill="#34d399"/>
        <text x="424" y="24" text-anchor="end" fill="#38bdf8" font-size="10.5" font-weight="700">Reino Unido / EE. UU.</text>
        <text x="424" y="96" text-anchor="end" fill="#34d399" font-size="10.5" font-weight="700">México</text>
        <text x="48" y="202" fill="var(--lab-muted)" font-size="10">1000</text>
        <text x="180" y="202" fill="var(--lab-muted)" font-size="10">1400</text>
        <text x="304" y="202" fill="var(--lab-muted)" font-size="10">1800</text>
        <text x="412" y="202" fill="var(--lab-muted)" font-size="10">2020</text>
        <text x="38" y="34" text-anchor="end" fill="var(--lab-muted)" font-size="9.5">$30k</text>
        <text x="38" y="144" text-anchor="end" fill="var(--lab-muted)" font-size="9.5">$5k</text>
      </svg>
    `,
  }),

  'inegi-huevo-inpc': () => ({
    kicker: 'INEGI — INPC Alimentos (Choque de oferta)',
    title: 'Precio del huevo vs. INPC general (choque aviar)',
    caption: 'Contraste ilustrativo con datos INPC: cuando cae la oferta de un bien básico inelástico, el precio salta mucho más que la inflación general.',
    html: `
      ${svgHeader('0 0 460 220', 'Índice de precios del huevo frente a INPC general')}
        <defs>
          <linearGradient id="eggGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fb7185" stop-opacity="0.26"/>
            <stop offset="100%" stop-color="#fb7185" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="42" y1="184" x2="438" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="42" y1="24" x2="42" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <rect x="206" y="24" width="126" height="160" fill="#fb7185" opacity="0.08"/>
        <text x="269" y="39" text-anchor="middle" fill="#fb7185" font-size="9.8" font-weight="700">Brote Influenza Aviar (↓Oferta)</text>
        <path d="M 48,154 L 116,150 L 184,146 L 240,86 L 298,46 L 366,78 L 430,96 L 430,184 L 48,184 Z" fill="url(#eggGrad)"/>
        <path d="M 48,154 L 116,150 L 184,146 L 240,86 L 298,46 L 366,78 L 430,96" fill="none" stroke="#fb7185" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M 48,158 L 116,155 L 184,151 L 240,147 L 298,142 L 366,138 L 430,134" fill="none" stroke="#34d399" stroke-width="2.2" stroke-dasharray="5 4"/>
        <circle cx="298" cy="46" r="5" fill="#fb7185"/>
        <text x="308" y="54" fill="#fb7185" font-size="10.5" font-weight="700">Huevo (+34%)</text>
        <text x="428" y="126" text-anchor="end" fill="#34d399" font-size="10.5" font-weight="700">INPC general</text>
        <text x="48" y="202" fill="var(--lab-muted)" font-size="10">T1</text>
        <text x="180" y="202" fill="var(--lab-muted)" font-size="10">T2</text>
        <text x="294" y="202" fill="var(--lab-muted)" font-size="10">Pico choque</text>
        <text x="406" y="202" fill="var(--lab-muted)" font-size="10">Ajuste</text>
      </svg>
    `,
  }),

  'mankiw-laffer': () => ({
    kicker: 'Mankiw Cap. 8 — Impuestos y eficiencia',
    title: 'Curva de Laffer vs. Peso Muerto cuadrático',
    caption: 'Al duplicar el impuesto t, la pérdida irrecuperable (PIE) se cuadruplica, mientras la recaudación primero sube y luego cae al contraer la base.',
    html: `
      ${svgHeader('0 0 460 220', 'Curva de Laffer y crecimiento cuadrático del peso muerto')}
        <line x1="44" y1="184" x2="438" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="44" y1="24" x2="44" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="236" y1="54" x2="236" y2="184" stroke="#fbbf24" stroke-dasharray="4 4" opacity="0.7"/>
        <path d="M 48,184 Q 236,-64 424,184" fill="none" stroke="#fbbf24" stroke-width="2.9" stroke-linecap="round"/>
        <path d="M 48,184 Q 246,178 424,36" fill="none" stroke="#fb7185" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="236" cy="60" r="5" fill="#fbbf24"/>
        <text x="236" y="45" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Recaudación máx. (t*)</text>
        <text x="422" y="30" text-anchor="end" fill="#fb7185" font-size="10.5" font-weight="700">Peso muerto (PIE ∝ t²)</text>
        <text x="136" y="110" fill="#fbbf24" font-size="10">Zona normal</text>
        <text x="304" y="138" fill="var(--lab-muted)" font-size="10">Zona prohibitiva</text>
        <text x="434" y="202" text-anchor="end" fill="var(--lab-muted)" font-size="10">Tamaño del impuesto (t)</text>
      </svg>
    `,
  }),

  'mankiw-goods-matrix': () => ({
    kicker: 'Mankiw Cap. 11 — Sector público',
    title: 'Los 4 tipos de bienes: Excluibilidad vs. Rivalidad',
    caption: 'Clasificar correctamente un bien define si el mercado funciona solo o si existe polizón (bienes públicos) o sobreexplotación (recursos comunes).',
    html: `
      <div class="ed-matrix-grid">
        <div class="ed-m-cell" style="--mc:#38bdf8">
          <span class="ed-m-tag">Excluible · Rival</span>
          <strong>Bienes Privados</strong>
          <p>Tacos, ropa, gasolina. El precio asigna eficientemente.</p>
        </div>
        <div class="ed-m-cell" style="--mc:#a78bfa">
          <span class="ed-m-tag">Excluible · No Rival</span>
          <strong>Bienes Club</strong>
          <p>Streaming, autopista sin tráfico. Monopolio natural.</p>
        </div>
        <div class="ed-m-cell" style="--mc:#fbbf24">
          <span class="ed-m-tag">No Excluible · Rival</span>
          <strong>Recursos Comunes</strong>
          <p>Acuíferos, pesca, aire limpio. Tragedia de los Comunes.</p>
        </div>
        <div class="ed-m-cell" style="--mc:#34d399">
          <span class="ed-m-tag">No Excluible · No Rival</span>
          <strong>Bienes Públicos</strong>
          <p>Alumbrado, defensa, ciencia básica. Problema del polizón.</p>
        </div>
      </div>
    `,
  }),

  'mankiw-cost-curves': () => ({
    kicker: 'Mankiw Cap. 13 — Costos de producción',
    title: 'Familia de curvas de costos en U y escala eficiente',
    caption: 'El Costo Marginal (CMg) siempre corta al Costo Total Promedio (CTP) y al Costo Variable Promedio (CVP) exactamente en sus puntos mínimos.',
    html: `
      ${svgHeader('0 0 460 220', 'Curvas de costos CMg, CTP, CVP y CFP de Mankiw Cap. 13')}
        <line x1="44" y1="184" x2="438" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="44" y1="22" x2="44" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <path d="M 60,44 C 120,136 220,164 424,174" fill="none" stroke="var(--lab-muted)" stroke-width="1.7" stroke-dasharray="4 4"/>
        <path d="M 66,136 C 140,166 230,152 424,96" fill="none" stroke="#34d399" stroke-width="2.3"/>
        <path d="M 66,46 C 154,142 260,126 424,62" fill="none" stroke="#38bdf8" stroke-width="2.8"/>
        <path d="M 66,158 C 146,162 214,132 324,26" fill="none" stroke="#fb7185" stroke-width="2.9" stroke-linecap="round"/>
        <circle cx="242" cy="108" r="5.5" fill="#fbbf24" stroke="var(--lab-ink)" stroke-width="1.4"/>
        <line x1="242" y1="108" x2="242" y2="184" stroke="#fbbf24" stroke-dasharray="4 4" opacity="0.75"/>
        <text x="330" y="32" fill="#fb7185" font-size="11" font-weight="700">CMg</text>
        <text x="424" y="54" text-anchor="end" fill="#38bdf8" font-size="11" font-weight="700">CTP</text>
        <text x="424" y="90" text-anchor="end" fill="#34d399" font-size="11" font-weight="700">CVP</text>
        <text x="424" y="168" text-anchor="end" fill="var(--lab-muted)" font-size="10">CFP</text>
        <text x="242" y="201" text-anchor="middle" fill="#fbbf24" font-size="10.2" font-weight="700">Escala eficiente (mín. CTP)</text>
      </svg>
    `,
  }),

  'core-lorenz-gini': () => ({
    kicker: 'CORE Econ §5.11–5.12 — INEGI ENIGH 2024 & Banco Mundial',
    title: 'Curva de Lorenz y Coeficiente de Gini (México 2024 vs. OCDE)',
    caption: 'ENIGH 2024: INEGI reporta G = 0.391 (por hogares, bajó desde 0.449 en 2016) y Banco Mundial 42.6 (por persona); sin transferencias habría sido 0.450. Promedio OCDE ≈ 0.31.',
    html: `
      ${svgHeader('0 0 460 220', 'Curva de Lorenz y Coeficiente de Gini comparando México y promedio OCDE')}
        <defs>
          <linearGradient id="giniGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f472b6" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.06"/>
          </linearGradient>
        </defs>
        <line x1="56" y1="184" x2="396" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="56" y1="26" x2="56" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="56" y1="184" x2="396" y2="26" stroke="var(--lab-muted)" stroke-width="1.6" stroke-dasharray="5 4"/>
        <path d="M 56,184 Q 260,174 396,26 L 56,184 Z" fill="url(#giniGrad)"/>
        <path d="M 56,184 Q 218,154 396,26" fill="none" stroke="#34d399" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M 56,184 Q 268,176 396,26" fill="none" stroke="#f472b6" stroke-width="2.9" stroke-linecap="round"/>
        <text x="212" y="96" fill="var(--lab-muted)" font-size="10" font-weight="600">Igualdad perfecta (45°)</text>
        <text x="196" y="122" fill="#34d399" font-size="10.2" font-weight="700">OCDE (G ≈ 0.31)</text>
        <text x="330" y="166" fill="#f472b6" font-size="10.2" font-weight="700">México (0.391–0.426)</text>
        <text x="226" y="203" text-anchor="middle" fill="var(--lab-muted)" font-size="10">% acumulado de hogares</text>
        <text x="48" y="34" text-anchor="end" fill="var(--lab-muted)" font-size="9.5">100%</text>
        <text x="48" y="186" text-anchor="end" fill="var(--lab-muted)" font-size="9.5">0%</text>
      </svg>
    `,
  }),

  'kahneman-value': () => ({
    kicker: 'KAHNEMAN & TVERSKY · ECONOMÍA CONDUCTUAL',
    title: 'Función de valor: aversión a la pérdida (≈2×)',
    caption: 'La pendiente en el cuadrante de pérdidas es aproximadamente el doble de empinada que en ganancias: perder $500 duele el doble que ganar $500.',
    html: `
      ${svgHeader('0 0 460 220', 'Función de valor asimétrica de Kahneman y Tversky')}
        <line x1="40" y1="104" x2="430" y2="104" stroke="var(--lab-border-strong)" stroke-width="1.3"/>
        <line x1="235" y1="20" x2="235" y2="196" stroke="var(--lab-border-strong)" stroke-width="1.3"/>
        <path d="M 235,104 C 280,64 345,46 420,40" fill="none" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
        <path d="M 235,104 C 198,158 140,180 62,190" fill="none" stroke="#f472b6" stroke-width="3" stroke-linecap="round"/>
        <circle cx="335" cy="52" r="4.5" fill="#34d399"/>
        <circle cx="135" cy="176" r="4.5" fill="#f472b6"/>
        <line x1="335" y1="52" x2="335" y2="104" stroke="#34d399" stroke-dasharray="3 4"/>
        <line x1="135" y1="104" x2="135" y2="176" stroke="#f472b6" stroke-dasharray="3 4"/>
        <text x="424" y="96" text-anchor="end" fill="#34d399" font-size="10.5" font-weight="700">Ganancias (+$)</text>
        <text x="44" y="96" fill="#f472b6" font-size="10.5" font-weight="700">Pérdidas (−$)</text>
        <text x="342" y="48" fill="#34d399" font-size="10">+$500 → +1u</text>
        <text x="142" y="182" fill="#f472b6" font-size="10">−$500 → −2.2u</text>
        <text x="242" y="30" fill="var(--lab-muted)" font-size="10">Valor percibido</text>
      </svg>
    `,
  }),

  'inegi-pib-comp': () => ({
    kicker: 'INEGI — Cuentas Nacionales de México',
    title: 'Estructura del PIB por el método del gasto',
    caption: 'Proporciones típicas de la economía mexicana (INEGI SCNM): el consumo privado (C) explica cerca de dos tercios del PIB total.',
    html: `
      <div class="ed-bars-box">
        <div class="ed-bar-item">
          <div class="ed-bar-row"><span>Consumo privado (C)</span><strong class="lab-num" style="color:#22d3ee">~68%</strong></div>
          <div class="ed-bar-trk"><div style="width:68%;background:#22d3ee"></div></div>
        </div>
        <div class="ed-bar-item">
          <div class="ed-bar-row"><span>Inversión fija bruta (I)</span><strong class="lab-num" style="color:#34d399">~23%</strong></div>
          <div class="ed-bar-trk"><div style="width:23%;background:#34d399"></div></div>
        </div>
        <div class="ed-bar-item">
          <div class="ed-bar-row"><span>Gasto de gobierno (G)</span><strong class="lab-num" style="color:#fbbf24">~11%</strong></div>
          <div class="ed-bar-trk"><div style="width:11%;background:#fbbf24"></div></div>
        </div>
        <div class="ed-bar-item">
          <div class="ed-bar-row"><span>Exportaciones netas (X − M)</span><strong class="lab-num" style="color:#fb7185">~−2%</strong></div>
          <div class="ed-bar-trk"><div style="width:5%;background:#fb7185"></div></div>
        </div>
      </div>
    `,
  }),

  'inegi-enoe-informal': () => ({
    kicker: 'INEGI — ENOE México (Mercado laboral)',
    title: 'Desocupación abierta vs. Informalidad laboral',
    caption: 'Error clásico de lectura de prensa: una tasa de desempleo de ~2.7% en México no equivale a pleno empleo formal cuando más de la mitad trabaja en informalidad.',
    html: `
      ${svgHeader('0 0 460 210', 'Comparación de desocupación abierta e informalidad laboral en México según INEGI ENOE')}
        <line x1="36" y1="168" x2="426" y2="168" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <rect x="74" y="156" width="84" height="12" rx="5" fill="#22d3ee"/>
        <text x="116" y="146" text-anchor="middle" fill="#22d3ee" font-size="14" font-weight="700">2.7%</text>
        <text x="116" y="186" text-anchor="middle" fill="var(--lab-muted)" font-size="10.5">Desocupación</text>
        <rect x="200" y="96" width="84" height="72" rx="8" fill="#34d399" opacity="0.82"/>
        <text x="242" y="86" text-anchor="middle" fill="#34d399" font-size="14" font-weight="700">45.5%</text>
        <text x="242" y="186" text-anchor="middle" fill="var(--lab-muted)" font-size="10.5">Empleo formal</text>
        <rect x="326" y="38" width="84" height="130" rx="8" fill="#fb7185" opacity="0.88"/>
        <text x="368" y="28" text-anchor="middle" fill="#fb7185" font-size="14" font-weight="700">54.5%</text>
        <text x="368" y="186" text-anchor="middle" fill="var(--lab-muted)" font-size="10.5">Informalidad (TIL1)</text>
      </svg>
    `,
  }),

  'banxico-inflacion-tasa': () => ({
    kicker: 'Banco de México e INEGI (2019–2025)',
    title: 'Inflación general (INPC) vs. Tasa Objetivo Banxico',
    caption: 'Ante el repunte inflacionario de 2022 (pico ~8.7%), Banxico elevó su tasa hasta 11.25% para anclar expectativas hacia la meta de 3% ± 1%.',
    html: `
      ${svgHeader('0 0 460 220', 'Serie histórica de inflación INPC frente a tasa objetivo de Banxico 2019-2025')}
        <line x1="42" y1="184" x2="438" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="42" y1="22" x2="42" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <rect x="42" y="132" width="396" height="24" fill="#34d399" opacity="0.12"/>
        <text x="434" y="147" text-anchor="end" fill="#34d399" font-size="9.5" font-weight="600">Banda meta Banxico (3% ± 1%)</text>
        <path d="M 52,90 L 114,132 L 176,120 L 238,56 L 300,36 L 362,48 L 424,68" fill="none" stroke="#fbbf24" stroke-width="2.9" stroke-linecap="round"/>
        <path d="M 52,146 L 114,142 L 176,104 L 238,68 L 300,118 L 362,126 L 424,132" fill="none" stroke="#fb7185" stroke-width="2.7" stroke-linecap="round"/>
        <circle cx="300" cy="36" r="4.5" fill="#fbbf24"/>
        <circle cx="238" cy="68" r="4.5" fill="#fb7185"/>
        <text x="300" y="27" text-anchor="middle" fill="#fbbf24" font-size="10.2" font-weight="700">Tasa Banxico 11.25%</text>
        <text x="234" y="60" text-anchor="end" fill="#fb7185" font-size="10.2" font-weight="700">INPC 8.7%</text>
        <text x="52" y="202" fill="var(--lab-muted)" font-size="10">2019</text>
        <text x="114" y="202" fill="var(--lab-muted)" font-size="10">2020</text>
        <text x="176" y="202" fill="var(--lab-muted)" font-size="10">2021</text>
        <text x="238" y="202" fill="var(--lab-muted)" font-size="10">2022</text>
        <text x="300" y="202" fill="var(--lab-muted)" font-size="10">2023</text>
        <text x="362" y="202" fill="var(--lab-muted)" font-size="10">2024</text>
        <text x="424" y="202" text-anchor="end" fill="var(--lab-muted)" font-size="10">2025</text>
      </svg>
    `,
  }),

  'banxico-superpeso': () => ({
    kicker: 'Banxico — Tipo de cambio FIX (MXN / USD)',
    title: 'Ciclo del peso: choque 2020, "Superpeso" y ajuste',
    caption: 'El diferencial de tasas Banxico–Fed y las remesas/nearshoring apreciaron el peso en 2023–2024; recuerda que un peso más fuerte abarata importaciones y presiona exportaciones.',
    html: `
      ${svgHeader('0 0 460 220', 'Trayectoria del tipo de cambio MXN por USD 2020-2025')}
        <defs>
          <linearGradient id="fxArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#22d3ee" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="42" y1="184" x2="438" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="42" y1="22" x2="42" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <path d="M 52,44 L 126,96 L 200,104 L 274,136 L 348,154 L 424,96 L 424,184 L 52,184 Z" fill="url(#fxArea)"/>
        <path d="M 52,44 L 126,96 L 200,104 L 274,136 L 348,154 L 424,96" fill="none" stroke="#22d3ee" stroke-width="2.9" stroke-linecap="round"/>
        <circle cx="52" cy="44" r="4.5" fill="#fb7185"/>
        <circle cx="348" cy="154" r="5" fill="#34d399"/>
        <text x="60" y="42" fill="#fb7185" font-size="10.2" font-weight="700">$24.5 (COVID)</text>
        <text x="346" y="172" text-anchor="middle" fill="#34d399" font-size="10.2" font-weight="700">~$16.6 (Superpeso)</text>
        <text x="424" y="86" text-anchor="end" fill="#22d3ee" font-size="10.2" font-weight="700">~$19–20</text>
        <text x="52" y="202" fill="var(--lab-muted)" font-size="10">2020</text>
        <text x="126" y="202" fill="var(--lab-muted)" font-size="10">2021</text>
        <text x="200" y="202" fill="var(--lab-muted)" font-size="10">2022</text>
        <text x="274" y="202" fill="var(--lab-muted)" font-size="10">2023</text>
        <text x="348" y="202" fill="var(--lab-muted)" font-size="10">2024</text>
        <text x="424" y="202" text-anchor="end" fill="var(--lab-muted)" font-size="10">2025</text>
      </svg>
    `,
  }),

  'pib-nominal-vs-real': () => ({
    kicker: 'FRED / St. Louis Fed (2020) — Mankiw Cap. 23',
    title: 'PIB Nominal vs. PIB Real (a precios base 2022)',
    caption: 'La brecha vertical entre el PIB Nominal y el PIB Real representa el efecto puro de los precios acumulados (Deflactor del PIB > 100 tras el año base).',
    html: `
      ${svgHeader('0 0 460 220', 'Comparación de PIB Nominal frente a PIB Real con precios constantes')}
        <defs>
          <linearGradient id="pibGap" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22d3ee" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#34d399" stop-opacity="0.06"/>
          </linearGradient>
        </defs>
        <line x1="46" y1="184" x2="434" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="46" y1="24" x2="46" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <line x1="60" y1="28" x2="60" y2="184" stroke="var(--lab-muted)" stroke-width="1.2" stroke-dasharray="4 4"/>
        <text x="68" y="38" fill="var(--lab-muted)" font-size="10" font-weight="600">Año base (Nominal = Real)</text>
        <path d="M 60,152 L 152,126 L 244,96 L 336,64 L 424,34 L 424,104 L 336,118 L 244,132 L 152,143 L 60,152 Z" fill="url(#pibGap)"/>
        <path d="M 60,152 L 152,126 L 244,96 L 336,64 L 424,34" fill="none" stroke="#22d3ee" stroke-width="2.9" stroke-linecap="round"/>
        <path d="M 60,152 L 152,143 L 244,132 L 336,118 L 424,104" fill="none" stroke="#34d399" stroke-width="2.9" stroke-linecap="round"/>
        <line x1="424" y1="34" x2="424" y2="104" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="3 3"/>
        <circle cx="60" cy="152" r="4.5" fill="#fbbf24"/>
        <circle cx="424" cy="34" r="4.5" fill="#22d3ee"/>
        <circle cx="424" cy="104" r="4.5" fill="#34d399"/>
        <text x="414" y="28" text-anchor="end" fill="#22d3ee" font-size="10.5" font-weight="700">PIB Nominal (P corrientes)</text>
        <text x="414" y="96" text-anchor="end" fill="#34d399" font-size="10.5" font-weight="700">PIB Real (P año base)</text>
        <text x="416" y="82" text-anchor="end" fill="#fbbf24" font-size="10" font-weight="600">Efecto precios (Deflactor)</text>
        <text x="60" y="202" text-anchor="middle" fill="var(--lab-muted)" font-size="10">2022</text>
        <text x="152" y="202" text-anchor="middle" fill="var(--lab-muted)" font-size="10">2023</text>
        <text x="244" y="202" text-anchor="middle" fill="var(--lab-muted)" font-size="10">2024</text>
        <text x="336" y="202" text-anchor="middle" fill="var(--lab-muted)" font-size="10">2025</text>
        <text x="424" y="202" text-anchor="middle" fill="var(--lab-muted)" font-size="10">2026</text>
      </svg>
    `,
  }),

  'inpc-vs-deflactor': () => ({
    kicker: 'CORE Macro §4.2–4.3 — Mankiw Cap. 24 — Banxico Educa',
    title: 'Deflactor del PIB vs. INPC: las 4 diferencias clave',
    caption: 'Aunque ambos miden la inflación general, difieren en qué bienes cubren y en cómo ponderan los precios a lo largo del tiempo.',
    html: `
      <div class="ed-matrix-grid">
        <div class="ed-m-cell" style="--mc:#34d399">
          <span class="ed-m-tag">Producción interna</span>
          <strong>Deflactor: todo lo producido aquí</strong>
          <p>Incluye maquinaria o bienes de capital fabricados en el país; excluye importaciones.</p>
        </div>
        <div class="ed-m-cell" style="--mc:#fbbf24">
          <span class="ed-m-tag">Consumo doméstico</span>
          <strong>INPC: canasta del consumidor</strong>
          <p>Incluye gasolina, electrónica o trigo importado que compran las familias; excluye bienes de capital.</p>
        </div>
        <div class="ed-m-cell" style="--mc:#22d3ee">
          <span class="ed-m-tag">Ponderación dinámica</span>
          <strong>Deflactor: canasta variable</strong>
          <p>Las cantidades cambian cada año según lo producido (índice Paasche), reflejando sustituciones reales.</p>
        </div>
        <div class="ed-m-cell" style="--mc:#fb7185">
          <span class="ed-m-tag">Ponderación fija · 3 sesgos</span>
          <strong>INPC: canasta fija</strong>
          <p>Tiende a sobreestimar el costo de vida por sesgo de sustitución, nuevos bienes y mejoras de calidad.</p>
        </div>
      </div>
    `,
  }),

  'fisher-salario-real': () => ({
    kicker: 'Mankiw Cap. 24 — Vídeo U4 CORE: S. Stantcheva',
    title: 'Tasa nominal vs. tasa real e ilusión salarial (Fisher)',
    caption: 'Si tu salario nominal sube 5% pero el INPC sube 8%, tu poder adquisitivo real cae; del mismo modo, una tasa nominal alta con alta inflación arroja una tasa real negativa.',
    html: `
      ${svgHeader('0 0 460 215', 'Comparación de tasa nominal, inflación, tasa real de Fisher y salario real')}
        <line x1="36" y1="138" x2="426" y2="138" stroke="var(--lab-border-strong)" stroke-width="1.3"/>
        <text x="122" y="24" text-anchor="middle" fill="var(--lab-muted)" font-size="10.5" font-weight="600">Caso A: Inflación moderada (i=10%, π=4%)</text>
        <rect x="48" y="48" width="42" height="90" rx="7" fill="#22d3ee" opacity="0.88"/>
        <text x="69" y="42" text-anchor="middle" fill="#22d3ee" font-size="10.5" font-weight="700">i 10%</text>
        <rect x="102" y="102" width="42" height="36" rx="7" fill="#fbbf24" opacity="0.88"/>
        <text x="123" y="96" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">π 4%</text>
        <rect x="156" y="86" width="42" height="52" rx="7" fill="#34d399" opacity="0.9"/>
        <text x="177" y="80" text-anchor="middle" fill="#34d399" font-size="10.5" font-weight="700">r +5.8%</text>

        <line x1="230" y1="30" x2="230" y2="195" stroke="var(--lab-border)" stroke-dasharray="4 4"/>

        <text x="336" y="24" text-anchor="middle" fill="var(--lab-muted)" font-size="10.5" font-weight="600">Caso B: Inflación sorpresiva (i=6%, π=9%)</text>
        <rect x="260" y="84" width="42" height="54" rx="7" fill="#22d3ee" opacity="0.88"/>
        <text x="281" y="78" text-anchor="middle" fill="#22d3ee" font-size="10.5" font-weight="700">i 6%</text>
        <rect x="314" y="57" width="42" height="81" rx="7" fill="#fbbf24" opacity="0.88"/>
        <text x="335" y="51" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">π 9%</text>
        <rect x="368" y="138" width="42" height="27" rx="7" fill="#fb7185" opacity="0.92"/>
        <text x="389" y="180" text-anchor="middle" fill="#fb7185" font-size="10.5" font-weight="700">r −2.8%</text>

        <text x="123" y="198" text-anchor="middle" fill="#34d399" font-size="10" font-weight="600">Ahorrador gana poder de compra</text>
        <text x="335" y="198" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="600">Gana deudor · Pierde acreedor</text>
      </svg>
    `,
  }),

  'inegi-pobreza-2024': () => ({
    kicker: 'INEGI Comunicado 118/25 (ago 2025) & Boletín 624/26 (oct 2026)',
    title: 'Pobreza Multidimensional en México (2018–2024) y Carencias',
    caption: 'Tras asumir INEGI la medición (jul 2025), la pobreza cayó a 29.6%, pero creció la vulnerabilidad por carencias (32.2%); la carencia mayor es seguridad social (48.2%). Líneas urbanas sep 2026: LPI $4,951.66, LPEI $2,590.61.',
    html: `
      ${svgHeader('0 0 460 220', 'Evolución oficial de pobreza multidimensional en México 2018-2024 según INEGI')}
        <line x1="42" y1="176" x2="432" y2="176" stroke="var(--lab-border-strong)" stroke-width="1.2"/>
        <text x="115" y="22" text-anchor="middle" fill="#f472b6" font-size="10.5" font-weight="700">Pobreza (% pob.)</text>
        <rect x="64" y="64" width="28" height="112" rx="6" fill="#f472b6" opacity="0.55"/>
        <text x="78" y="57" text-anchor="middle" fill="var(--lab-muted)" font-size="10" font-weight="600">41.9%</text>
        <text x="78" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9.5">2018</text>
        <rect x="102" y="79" width="28" height="97" rx="6" fill="#f472b6" opacity="0.75"/>
        <text x="116" y="72" text-anchor="middle" fill="var(--lab-muted)" font-size="10" font-weight="600">36.3%</text>
        <text x="116" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9.5">2022</text>
        <rect x="140" y="97" width="28" height="79" rx="6" fill="#f472b6" opacity="0.95"/>
        <text x="154" y="90" text-anchor="middle" fill="#f472b6" font-size="10.5" font-weight="700">29.6%</text>
        <text x="154" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9.5">2024</text>

        <line x1="194" y1="26" x2="194" y2="196" stroke="var(--lab-border)" stroke-dasharray="4 4"/>

        <text x="266" y="22" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">Vuln. por carencias</text>
        <rect x="216" y="106" width="28" height="70" rx="6" fill="#fbbf24" opacity="0.55"/>
        <text x="230" y="99" text-anchor="middle" fill="var(--lab-muted)" font-size="10" font-weight="600">26.4%</text>
        <text x="230" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9.5">2018</text>
        <rect x="254" y="98" width="28" height="78" rx="6" fill="#fbbf24" opacity="0.75"/>
        <text x="268" y="91" text-anchor="middle" fill="var(--lab-muted)" font-size="10" font-weight="600">29.4%</text>
        <text x="268" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9.5">2022</text>
        <rect x="292" y="90" width="28" height="86" rx="6" fill="#fbbf24" opacity="0.95"/>
        <text x="306" y="83" text-anchor="middle" fill="#fbbf24" font-size="10.5" font-weight="700">32.2%</text>
        <text x="306" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9.5">2024</text>

        <line x1="342" y1="26" x2="342" y2="196" stroke="var(--lab-border)" stroke-dasharray="4 4"/>

        <text x="394" y="22" text-anchor="middle" fill="#34d399" font-size="10" font-weight="700">2024 Claves</text>
        <rect x="358" y="48" width="28" height="128" rx="6" fill="#a78bfa" opacity="0.88"/>
        <text x="372" y="41" text-anchor="middle" fill="#a78bfa" font-size="10" font-weight="700">48.2%</text>
        <text x="372" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9">Seg. Soc.</text>
        <rect x="398" y="162" width="28" height="14" rx="5" fill="#fb7185" opacity="0.9"/>
        <text x="412" y="155" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">5.3%</text>
        <text x="412" y="193" text-anchor="middle" fill="var(--lab-muted)" font-size="9">Extrema</text>
      </svg>
    `,
  }),

  'monopsonio-laboral': () => ({
    kicker: 'Apuntes de clase (pág. 4) — Bloque E · Joan Robinson',
    title: 'Monopsonio laboral: CMgL (doble pendiente) vs. Competencia',
    caption: 'Al ser único comprador de trabajo, subir salario a un nuevo trabajador encarece toda la nómina: CMgL sube el doble de rápido que la oferta laboral, reduciendo empleo (Lm < L*) y salario (wm < w*).',
    html: `
      ${svgHeader('0 0 460 220', 'Diagrama de monopsonio laboral mostrando CMgL, Oferta laboral y VPMgL')}
        <line x1="54" y1="184" x2="424" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.3"/>
        <line x1="54" y1="22" x2="54" y2="184" stroke="var(--lab-border-strong)" stroke-width="1.3"/>
        <path d="M 54,44 L 336,156" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M 54,158 L 360,54" fill="none" stroke="#34d399" stroke-width="2.6" stroke-linecap="round"/>
        <path d="M 54,158 L 220,26" fill="none" stroke="#a78bfa" stroke-width="2.9" stroke-linecap="round"/>
        <line x1="156" y1="85" x2="156" y2="184" stroke="#a78bfa" stroke-dasharray="4 4"/>
        <line x1="54" y1="123" x2="156" y2="123" stroke="#a78bfa" stroke-dasharray="4 4"/>
        <line x1="238" y1="118" x2="238" y2="184" stroke="#fbbf24" stroke-dasharray="4 4"/>
        <line x1="54" y1="118" x2="238" y2="118" stroke="#fbbf24" stroke-dasharray="4 4"/>
        <circle cx="156" cy="85" r="4.5" fill="#a78bfa"/>
        <circle cx="156" cy="123" r="5" fill="#fb7185"/>
        <circle cx="238" cy="118" r="4.5" fill="#fbbf24"/>
        <text x="226" y="34" fill="#a78bfa" font-size="10.2" font-weight="700">CMgL (doble pend.)</text>
        <text x="364" y="54" fill="#34d399" font-size="10.2" font-weight="700">Oferta w(L)</text>
        <text x="342" y="160" text-anchor="start" fill="#38bdf8" font-size="10.2" font-weight="700">VPMgL (Demanda)</text>
        <text x="48" y="126" text-anchor="end" fill="#fb7185" font-size="9.8" font-weight="700">wm</text>
        <text x="48" y="114" text-anchor="end" fill="#fbbf24" font-size="9.8" font-weight="700">w*</text>
        <text x="156" y="200" text-anchor="middle" fill="#fb7185" font-size="10" font-weight="700">Lm</text>
        <text x="238" y="200" text-anchor="middle" fill="#fbbf24" font-size="10" font-weight="700">L*</text>
        <text x="422" y="202" text-anchor="end" fill="var(--lab-muted)" font-size="10">Trabajo (L)</text>
      </svg>
    `,
  }),
};

/**
 * Renderiza una lamina editorial (foto, grafica de datos o duo asimetrico foto + grafica)
 * fusionada de forma organica al tema del laboratorio.
 */
export function renderEditorialVisual(spec) {
  if (!spec) return '';
  const chartData = spec.chart && CHARTS[spec.chart] ? CHARTS[spec.chart]() : null;

  const photoHtml = spec.image
    ? `
      <figure class="ed-plate ed-plate-photo">
        <div class="ed-photo-frame">
          <img src="${spec.image}" alt="${spec.imageAlt || spec.photoTitle || 'Ilustración editorial'}" loading="eager" decoding="async">
          <div class="ed-photo-scrim"></div>
          ${spec.photoBadge ? `<span class="ed-photo-badge">${spec.photoBadge}</span>` : ''}
        </div>
        <figcaption class="ed-plate-cap">
          <strong>${spec.photoTitle || ''}</strong>
          <span>${spec.photoCaption || ''}</span>
        </figcaption>
      </figure>
    `
    : '';

  const chartHtml = chartData
    ? `
      <figure class="ed-plate ed-plate-chart">
        <div class="ed-plate-kicker">${chartData.kicker}</div>
        <div class="ed-plate-title">${chartData.title}</div>
        <div class="ed-plate-body">${chartData.html}</div>
        <figcaption class="ed-plate-cap"><span>${chartData.caption}</span></figcaption>
      </figure>
    `
    : '';

  if (photoHtml && chartHtml) {
    return `<div class="ed-visual-duo">${photoHtml}${chartHtml}</div>`;
  }
  return `<div class="ed-visual-single">${photoHtml || chartHtml}</div>`;
}
