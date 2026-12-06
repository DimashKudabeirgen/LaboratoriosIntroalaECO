/**
 * superlab-macroeconomia/models/macro-models.js
 * 4 Simuladores Macro exactos codificados por color, TODOS con animacion fluida a 60 FPS:
 *  1) OA-DA y Estabilizacion (Choques de demanda, estanflacion y politica fiscal/monetaria)
 *  2) Fondos Prestables (Ahorro, Inversion y Crowding Out)
 *  3) Mercado de Dinero y Banxico (OMA, Multiplicador Bancario y MV=PY)
 *  4) Economia Abierta (Tipo de cambio real y exportaciones netas)
 */

import { safeRenderMath } from '../../../core/katex-safe.js';
import {
  createViewport,
  buildPathD,
  animateStroke,
  animateLineDraw,
  animateBar,
  popPoint,
  fadeLabel,
  windowProgress,
  createManimPlayer,
} from '../../../core/engines/manim-svg-engine.js';

const fmt = (n, d = 1) => (Number.isFinite(n) ? Number(n).toLocaleString('es-MX', { maximumFractionDigits: d }) : '–');

export const MACRO_SIMS = [
  { id: 'oadas', label: 'OA–DA y Estabilización', color: '#fb7185' },
  { id: 'loanable', label: 'Fondos Prestables (Crowding Out)', color: '#34d399' },
  { id: 'money', label: 'Dinero, Banxico y Multiplicador', color: '#fbbf24' },
  { id: 'open', label: 'Economía Abierta y Tipo de Cambio', color: '#22d3ee' },
];

export function mountMacroStudio({ switcherEl, svgEl, playerEl, controlsEl, kpisEl, sound }) {
  let activeSim = 'oadas';
  let currentPlayer = null;

  const st = {
    daShift: 0, oaShift: 0,
    deficit: 10, invBoom: 0,
    oma: 10, reservePct: 10,
    nomFx: 18, pLocal: 110, pForeign: 100,
  };

  function cleanupPlayer() {
    if (currentPlayer && typeof currentPlayer.destroy === 'function') {
      currentPlayer.destroy();
    }
    currentPlayer = null;
  }

  function sliderHtml(id, label, min, max, step, value, fmtVal) {
    return `
      <div class="ctrl-block">
        <div class="ctrl-row"><label for="${id}">${label}</label><span class="lab-num" id="${id}-v">${fmtVal}</span></div>
        <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
      </div>
    `;
  }

  function renderSwitcher() {
    switcherEl.innerHTML = MACRO_SIMS.map(
      (s) =>
        `<button type="button" data-sim="${s.id}" class="${s.id === activeSim ? 'is-on' : ''}" style="--chip-c:${s.color}"><i class="fc-dot" style="background:${s.color}"></i>${s.label}</button>`
    ).join('');
    switcherEl.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        if (activeSim === b.dataset.sim) return;
        activeSim = b.dataset.sim;
        if (sound) sound.playTap();
        renderActive();
      });
    });
  }

  // 1. OA-DA Y ESTABILIZACION (60 FPS)
  function renderOaDas() {
    controlsEl.innerHTML =
      sliderHtml('oa-da', 'Choque de Demanda Agregada (C, I, G o M)', -24, 24, 1, st.daShift, (st.daShift >= 0 ? '+' : '') + st.daShift) +
      sliderHtml('oa-oa', 'Choque de Oferta OACP (− = petróleo caro)', -24, 24, 1, st.oaShift, (st.oaShift >= 0 ? '+' : '') + st.oaShift) +
      `<p class="ctrl-hint" style="margin-top:14px">Línea vertical esmeralda = <strong>OALP (Y natural = 100)</strong>. Desplaza OACP a la izquierda (valor negativo) para simular <strong>estanflación</strong>.</p>`;

    const calc = () => {
      const Ynat = 100;
      const DA = (y) => 150 + st.daShift - 0.5 * y;
      const OACP = (y) => 50 - st.oaShift + 0.5 * y;
      const Yeq = Math.max(20, Math.min(180, 100 + st.daShift + st.oaShift));
      const Peq = DA(Yeq);
      const gap = Yeq - Ynat;
      let regime = 'Equilibrio de largo plazo';
      if (gap < -3 && Peq > 103) regime = 'Estanflación (↓Y, ↑P)';
      else if (gap < -3) regime = 'Brecha recesiva (Y < Ynat)';
      else if (gap > 3) regime = 'Sobrecalentamiento (Y > Ynat)';
      return { Ynat, DA, OACP, Yeq, Peq, gap, regime };
    };

    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 200, 180);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(200)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(180)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(200)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">PIB Real (Y)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(180) - 8}" fill="var(--lab-muted)" font-size="12">Nivel de precios (P)</text>
        <line id="c-lras" x1="${vp.toX(100)}" y1="${vp.toY(0)}" x2="${vp.toX(100)}" y2="${vp.toY(175)}" stroke="#34d399" stroke-width="2.8" stroke-dasharray="7 5"/>
        <text id="lbl-lras" x="${vp.toX(100) + 7}" y="${vp.toY(168)}" fill="#34d399" font-size="12" font-weight="700">OALP (Ynat)</text>
        <path id="c-da" d="${buildPathD(vp, m.DA, 15, 185)}" fill="none" stroke="#22d3ee" stroke-width="2.9" stroke-linecap="round"/>
        <text id="lbl-da" x="${vp.toX(176)}" y="${vp.toY(m.DA(176)) - 8}" fill="#22d3ee" font-size="12.5" font-weight="700">DA</text>
        <path id="c-sras" d="${buildPathD(vp, m.OACP, 15, 185)}" fill="none" stroke="#fbbf24" stroke-width="2.9" stroke-linecap="round"/>
        <text id="lbl-sras" x="${vp.toX(176)}" y="${vp.toY(m.OACP(176)) - 8}" fill="#fbbf24" font-size="12.5" font-weight="700">OACP</text>
        <line id="g-mac-gap" x1="${vp.toX(100)}" y1="${vp.toY(m.Peq)}" x2="${vp.toX(m.Yeq)}" y2="${vp.toY(m.Peq)}" stroke="#fb7185" stroke-width="3.5" stroke-linecap="round"/>
        <g id="g-mac-eq" style="transform-origin:${vp.toX(m.Yeq)}px ${vp.toY(m.Peq)}px">
          <circle cx="${vp.toX(m.Yeq)}" cy="${vp.toY(m.Peq)}" r="12" fill="rgba(251,113,133,0.24)"/>
          <circle cx="${vp.toX(m.Yeq)}" cy="${vp.toY(m.Peq)}" r="5.5" fill="#fb7185" stroke="var(--lab-ink)" stroke-width="1.6"/>
        </g>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#22d3ee"><span class="kpi-label">PIB Real Corto Plazo (Y)</span><strong class="lab-kpi-value">${fmt(m.Yeq, 1)}</strong><span class="kpi-sub">Brecha vs Ynat: ${m.gap >= 0 ? '+' : ''}${fmt(m.gap, 1)}</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Nivel de precios (P)</span><strong class="lab-kpi-value">${fmt(m.Peq, 1)}</strong><span class="kpi-sub">Equilibrio base: 100</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Régimen macro</span><strong class="lab-kpi-value" style="font-size:17px">${m.regime}</strong><span class="kpi-sub">CP precios rígidos</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">Ajuste Largo Plazo</span><strong class="lab-kpi-value" style="font-size:17px">Y → 100 (OALP)</strong><span class="kpi-sub">Salarios y expectativas se ajustan</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'OALP', title: 'Producción natural (OALP vertical)', body: 'En el largo plazo el PIB depende de tecnología, capital y trabajo, no de \\(P\\).', formula: '\\(Y = Y_{\\text{nat}}\\)' },
      { start: 2.4, shortTitle: 'DA', title: 'Demanda Agregada (pendiente negativa)', body: 'Efecto riqueza, efecto tasa de interés y efecto tipo de cambio.', formula: '\\(Y = C + I + G + XN\\)' },
      { start: 5.0, shortTitle: 'OACP', title: 'Oferta Agregada de Corto Plazo', body: 'Con salarios y precios rígidos, mayor \\(P\\) estimula temporalmente la producción.', formula: '\\(Y = Y_{\\text{nat}} + \\alpha(P - P^e)\\)' },
      { start: 7.6, shortTitle: 'Equilibrio CP', title: 'Equilibrio y brecha del producto', body: 'Prueba ahora deslizar OACP a negativo para ver <strong>estanflación</strong>.', formula: '\\(DA(Y) = OACP(Y)\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 10.5,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-macroeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 10.5 : t;
        animateLineDraw(svgEl.querySelector('#c-lras'), windowProgress(tm, 0, 2.2));
        fadeLabel(svgEl.querySelector('#lbl-lras'), windowProgress(tm, 1.3, 2.3));
        animateStroke(svgEl.querySelector('#c-da'), windowProgress(tm, 2.3, 4.7));
        fadeLabel(svgEl.querySelector('#lbl-da'), windowProgress(tm, 3.8, 4.8));
        animateStroke(svgEl.querySelector('#c-sras'), windowProgress(tm, 4.9, 7.3));
        fadeLabel(svgEl.querySelector('#lbl-sras'), windowProgress(tm, 6.4, 7.4));
        popPoint(svgEl.querySelector('#g-mac-eq'), windowProgress(tm, 7.5, 8.9));
        animateLineDraw(svgEl.querySelector('#g-mac-gap'), windowProgress(tm, 8.4, 10.0));
      },
    });

    [['oa-da', 'daShift'], ['oa-oa', 'oaShift']].forEach(([id, k]) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[k] = parseFloat(el.value);
        v.textContent = (st[k] >= 0 ? '+' : '') + st[k];
        m = calc();
        drawSvg();
        drawKpis();
        currentPlayer.setSimulatorMode();
      });
    });
  }

  // 2. FONDOS PRESTABLES Y CROWDING OUT (60 FPS)
  function renderLoanable() {
    controlsEl.innerHTML =
      sliderHtml('ln-def', 'Déficit público (G − T)', -15, 25, 1, st.deficit, `$${st.deficit}B`) +
      sliderHtml('ln-inv', 'Incentivo a la inversión privada', -15, 20, 1, st.invBoom, (st.invBoom >= 0 ? '+' : '') + st.invBoom) +
      `<p class="ctrl-hint" style="margin-top:14px">Sube el déficit público: observa cómo la <strong>oferta de ahorro nacional (esmeralda)</strong> se desplaza a la izquierda, sube la tasa real \\(r\\) y cae la inversión privada (<em>crowding out</em>).</p>`;

    const calc = () => {
      const I = (q) => 14 + st.invBoom * 0.25 - 0.12 * q;
      const S0 = (q) => 1 + 0.12 * q;
      const S = (q) => 1 + st.deficit * 0.2 + 0.12 * q;
      const Q0 = (14 - 1) / 0.24;
      const R0 = 14 - 0.12 * Q0;
      const Q1 = Math.max(5, (14 + st.invBoom * 0.25 - (1 + st.deficit * 0.2)) / 0.24);
      const R1 = I(Q1);
      return { I, S0, S, Q0, R0, Q1, R1 };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 110, 18);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(110)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(18)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(110)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Fondos prestables (S = I)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(18) - 8}" fill="var(--lab-muted)" font-size="12">Tasa de interés real (r, %)</text>
        <path id="ln-inv-c" d="${buildPathD(vp, m.I, 0, 105)}" fill="none" stroke="#22d3ee" stroke-width="2.9" stroke-linecap="round"/>
        <text id="ln-lbl-i" x="${vp.toX(95)}" y="${vp.toY(m.I(95)) - 9}" text-anchor="end" fill="#22d3ee" font-size="12.5" font-weight="700">Demanda (Inversión)</text>
        <path id="ln-s0" d="${buildPathD(vp, m.S0, 0, 105)}" fill="none" stroke="var(--lab-muted)" stroke-width="1.7" stroke-dasharray="5 5"/>
        <path id="ln-s1" d="${buildPathD(vp, m.S, 0, 105)}" fill="none" stroke="#34d399" stroke-width="2.9" stroke-linecap="round"/>
        <text id="ln-lbl-s" x="${vp.toX(92)}" y="${vp.toY(Math.min(17, m.S(92))) - 9}" text-anchor="end" fill="#34d399" font-size="12.5" font-weight="700">Oferta (Ahorro)</text>
        <line id="ln-co" x1="${vp.toX(m.Q0)}" y1="${vp.toY(0.5)}" x2="${vp.toX(m.Q1)}" y2="${vp.toY(0.5)}" stroke="#fb7185" stroke-width="4" stroke-linecap="round"/>
        <g id="ln-e0" style="transform-origin:${vp.toX(m.Q0)}px ${vp.toY(m.R0)}px">
          <circle cx="${vp.toX(m.Q0)}" cy="${vp.toY(m.R0)}" r="5" fill="var(--lab-muted)"/>
        </g>
        <g id="ln-e1" style="transform-origin:${vp.toX(m.Q1)}px ${vp.toY(m.R1)}px">
          <circle cx="${vp.toX(m.Q1)}" cy="${vp.toY(m.R1)}" r="12" fill="rgba(251,113,133,0.24)"/>
          <circle cx="${vp.toX(m.Q1)}" cy="${vp.toY(m.R1)}" r="6" fill="#fb7185" stroke="var(--lab-ink)" stroke-width="1.5"/>
        </g>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Tasa de interés real (r*)</span><strong class="lab-kpi-value">${fmt(m.R1, 2)}%</strong><span class="kpi-sub">Base: ${fmt(m.R0, 2)}%</span></div>
          <div class="kpi-tile" style="--tile-c:#22d3ee"><span class="kpi-label">Inversión de equilibrio (I*)</span><strong class="lab-kpi-value">$${fmt(m.Q1, 1)}B</strong><span class="kpi-sub">Cambio: ${m.Q1 >= m.Q0 ? '+' : ''}${fmt(m.Q1 - m.Q0, 1)}B</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">Efecto desplazamiento</span><strong class="lab-kpi-value" style="font-size:18px">${st.deficit > 0 ? 'Crowding out activo' : st.deficit < 0 ? 'Superávit estimula I' : 'Sin déficit'}</strong><span class="kpi-sub">S = Spriv + (T − G)</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Inversión', title: 'Demanda de fondos prestables (cian)', body: 'A menor tasa real \\(r\\), más proyectos de inversión privada resultan rentables.', formula: '\\(I = I(r),\\quad I\'(r) < 0\\)' },
      { start: 2.5, shortTitle: 'Ahorro Base', title: 'Oferta de ahorro nacional inicial', body: 'El ahorro privado más el ahorro público financian la inversión en el equilibrio base \\(r_0\\).', formula: '\\(S = S_{\\text{priv}} + (T - G)\\)' },
      { start: 5.2, shortTitle: 'Déficit Fiscal', title: 'Desplazamiento del ahorro (esmeralda)', body: 'Un déficit fiscal (\\(G > T\\)) reduce el ahorro público y contrae la oferta de fondos hacia la izquierda.', formula: '\\(\\Delta S_{\\text{pub}} = -(G - T) < 0\\)' },
      { start: 7.8, shortTitle: 'Crowding Out', title: 'Sube r* y cae la inversión privada', body: 'El financiamiento más caro desplaza inversión privada: la barra coral muestra \\(\\Delta I\\).', formula: '\\(\\uparrow r^* \\implies \\downarrow I^*\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 10.8,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-macroeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 10.8 : t;
        animateStroke(svgEl.querySelector('#ln-inv-c'), windowProgress(tm, 0, 2.3));
        fadeLabel(svgEl.querySelector('#ln-lbl-i'), windowProgress(tm, 1.4, 2.4));
        animateStroke(svgEl.querySelector('#ln-s0'), windowProgress(tm, 2.5, 4.4));
        popPoint(svgEl.querySelector('#ln-e0'), windowProgress(tm, 4.0, 5.0));
        animateStroke(svgEl.querySelector('#ln-s1'), windowProgress(tm, 5.2, 7.5));
        fadeLabel(svgEl.querySelector('#ln-lbl-s'), windowProgress(tm, 6.5, 7.6));
        popPoint(svgEl.querySelector('#ln-e1'), windowProgress(tm, 7.8, 9.2));
        animateLineDraw(svgEl.querySelector('#ln-co'), windowProgress(tm, 8.6, 10.4));
      },
    });

    [['ln-def', 'deficit', (x) => `$${x}B`], ['ln-inv', 'invBoom', (x) => (x >= 0 ? '+' : '') + x]].forEach(([id, k, fn]) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[k] = parseFloat(el.value);
        v.textContent = fn(st[k]);
        m = calc();
        drawSvg();
        drawKpis();
        currentPlayer.setSimulatorMode();
      });
    });
  }

  // 3. DINERO, BANXICO Y MULTIPLICADOR (60 FPS)
  function renderMoney() {
    controlsEl.innerHTML =
      sliderHtml('mn-oma', 'OMA Banxico (+ compra bonos / − vende)', -20, 20, 1, st.oma, `${st.oma >= 0 ? '+' : ''}$${st.oma}M`) +
      sliderHtml('mn-res', 'Coeficiente de reservas R (%)', 5, 25, 1, st.reservePct, `${st.reservePct}%`) +
      `<p class="ctrl-hint" style="margin-top:14px">Multiplicador simple \\(m = 1/R\\). Comprar bonos inyecta liquidez y baja \\(i\\); vender bonos retira liquidez y sube \\(i\\).</p>`;

    const calc = () => {
      const mult = 100 / st.reservePct;
      const dM = st.oma * mult;
      const M = Math.max(120, Math.min(840, 500 + dM * 0.6));
      const DM = (mVal) => 16 - 0.016 * mVal;
      const i0 = Math.max(1, DM(500));
      const iEq = Math.max(1, DM(M));
      const Pquant = (M * 4) / 1000;
      return { mult, dM, M, DM, i0, iEq, Pquant };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 900, 18);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(900)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(18)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(900)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Cantidad de dinero (M)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(18) - 8}" fill="var(--lab-muted)" font-size="12">Tasa nominal (i, %)</text>
        <path id="mn-dm" d="${buildPathD(vp, m.DM, 50, 860)}" fill="none" stroke="#22d3ee" stroke-width="2.9" stroke-linecap="round"/>
        <text id="mn-lbl-dm" x="${vp.toX(820)}" y="${vp.toY(m.DM(820)) - 9}" text-anchor="end" fill="#22d3ee" font-size="12.5" font-weight="700">Demanda de Dinero (DM)</text>
        <line id="mn-om0" x1="${vp.toX(500)}" y1="${vp.toY(0)}" x2="${vp.toX(500)}" y2="${vp.toY(17)}" stroke="var(--lab-muted)" stroke-width="1.8" stroke-dasharray="5 5"/>
        <g id="mn-e0" style="transform-origin:${vp.toX(500)}px ${vp.toY(m.i0)}px">
          <circle cx="${vp.toX(500)}" cy="${vp.toY(m.i0)}" r="4.5" fill="var(--lab-muted)"/>
        </g>
        <line id="mn-om1" x1="${vp.toX(m.M)}" y1="${vp.toY(0)}" x2="${vp.toX(m.M)}" y2="${vp.toY(17)}" stroke="#fbbf24" stroke-width="3.2" stroke-linecap="round"/>
        <text id="mn-lbl-om" x="${vp.toX(m.M) + 9}" y="${vp.toY(15.6)}" fill="#fbbf24" font-size="12.5" font-weight="700">OM (Banxico)</text>
        <line id="mn-guide" x1="${vp.toX(m.M)}" y1="${vp.toY(m.iEq)}" x2="${vp.toX(0)}" y2="${vp.toY(m.iEq)}" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="4 4"/>
        <g id="mn-eq" style="transform-origin:${vp.toX(m.M)}px ${vp.toY(m.iEq)}px">
          <circle cx="${vp.toX(m.M)}" cy="${vp.toY(m.iEq)}" r="12" fill="rgba(251,191,36,0.24)"/>
          <circle cx="${vp.toX(m.M)}" cy="${vp.toY(m.iEq)}" r="6" fill="#fbbf24" stroke="var(--lab-ink)" stroke-width="1.6"/>
        </g>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Multiplicador (1/R)</span><strong class="lab-kpi-value">${fmt(m.mult, 1)}×</strong><span class="kpi-sub">ΔM máx: ${m.dM >= 0 ? '+' : ''}$${fmt(m.dM, 0)}M</span></div>
          <div class="kpi-tile" style="--tile-c:#22d3ee"><span class="kpi-label">Tasa objetivo CP (i)</span><strong class="lab-kpi-value">${fmt(m.iEq, 2)}%</strong><span class="kpi-sub">Preferencia por liquidez</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Nivel P largo plazo (MV/Y)</span><strong class="lab-kpi-value">${fmt(m.Pquant, 2)}</strong><span class="kpi-sub">Con V = 4, Y = 1000</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Demanda DM', title: 'Preferencia por la liquidez (cian)', body: 'A menor tasa nominal \\(i\\), cae el costo de oportunidad de mantener dinero líquido y sube \\(M^d\\).', formula: '\\(M^d = L(i, Y)\\)' },
      { start: 2.5, shortTitle: 'Oferta Base', title: 'Oferta monetaria inicial (OM0)', body: 'El banco central fija la oferta monetaria vertical en el nivel inicial \\(M_0 = 500\\).', formula: '\\(i_0 = 8.0\\%\\)' },
      { start: 5.1, shortTitle: 'OMA Banxico', title: 'Operación de mercado abierto y 1/R', body: 'Cada peso inyectado se multiplica por el sistema bancario mediante \\(m = 1/R\\).', formula: '\\(\\Delta M = \\frac{1}{R} \\cdot \\Delta B\\)' },
      { start: 7.8, shortTitle: 'Nueva Tasa i*', title: 'Tasa objetivo CP e inflación LP', body: 'En corto plazo cambia \\(i\\); en largo plazo, con \\(V\\) y \\(Y\\) estables, \\(M\\) determina \\(P\\).', formula: '\\(M \\cdot V = P \\cdot Y\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 10.6,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-macroeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 10.6 : t;
        animateStroke(svgEl.querySelector('#mn-dm'), windowProgress(tm, 0, 2.3));
        fadeLabel(svgEl.querySelector('#mn-lbl-dm'), windowProgress(tm, 1.4, 2.4));
        animateLineDraw(svgEl.querySelector('#mn-om0'), windowProgress(tm, 2.5, 4.4));
        popPoint(svgEl.querySelector('#mn-e0'), windowProgress(tm, 4.0, 5.0));
        animateLineDraw(svgEl.querySelector('#mn-om1'), windowProgress(tm, 5.1, 7.4));
        fadeLabel(svgEl.querySelector('#mn-lbl-om'), windowProgress(tm, 6.4, 7.5));
        popPoint(svgEl.querySelector('#mn-eq'), windowProgress(tm, 7.8, 9.1));
        animateLineDraw(svgEl.querySelector('#mn-guide'), windowProgress(tm, 8.6, 10.2));
      },
    });

    [['mn-oma', 'oma', (x) => `${x >= 0 ? '+' : ''}$${x}M`], ['mn-res', 'reservePct', (x) => `${x}%`]].forEach(([id, k, fn]) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[k] = parseFloat(el.value);
        v.textContent = fn(st[k]);
        m = calc();
        drawSvg();
        drawKpis();
        currentPlayer.setSimulatorMode();
      });
    });
  }

  // 4. ECONOMIA ABIERTA Y TIPO DE CAMBIO (60 FPS)
  function renderOpen() {
    controlsEl.innerHTML =
      sliderHtml('op-fx', 'Tipo de cambio nominal (MXN por USD)', 14, 24, 0.5, st.nomFx, `$${st.nomFx.toFixed(1)}`) +
      sliderHtml('op-pl', 'Índice de precios México (P)', 90, 140, 1, st.pLocal, `${st.pLocal}`) +
      sliderHtml('op-pf', 'Índice de precios EE. UU. (P*)', 90, 140, 1, st.pForeign, `${st.pForeign}`) +
      `<p class="ctrl-hint" style="margin-top:14px">Si el peso se aprecia en términos reales (cae MXN/USD o sube P más que P*), los bienes mexicanos se encarecen y caen las exportaciones netas \\(XN\\).</p>`;

    const calc = () => {
      const eUsdPerMxn = 1 / st.nomFx;
      const realFx = (eUsdPerMxn * st.pLocal) / st.pForeign;
      const realIdx = (realFx / ((1 / 18) * 1.0)) * 100;
      const xn = (100 - realIdx) * 1.8;
      return { realFx, realIdx, xn };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 100, 150);
      const tcrVal = Math.min(145, Math.max(12, m.realIdx));
      const xnVal = Math.max(12, Math.min(145, 75 + m.xn));
      const barW = vp.toX(22) - vp.toX(0);
      const xnColor = m.xn >= 0 ? '#34d399' : '#fb7185';

      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(100)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(150)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(100)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Competitividad relativa</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(150) - 8}" fill="var(--lab-muted)" font-size="12">Índice TCR (Base = 100)</text>
        <line id="op-ppa" x1="${vp.toX(0)}" y1="${vp.toY(100)}" x2="${vp.toX(100)}" y2="${vp.toY(100)}" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="6 5"/>
        <text id="op-lbl-ppa" x="${vp.toX(98)}" y="${vp.toY(100) - 8}" text-anchor="end" fill="#fbbf24" font-size="11.5" font-weight="600">Paridad PPA = 100</text>
        <rect id="op-bar-tcr" data-op="0.82" x="${vp.toX(20)}" y="${vp.toY(tcrVal)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(tcrVal))}" rx="12" fill="#22d3ee"/>
        <rect id="op-bar-xn" data-op="0.82" x="${vp.toX(58)}" y="${vp.toY(xnVal)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(xnVal))}" rx="12" fill="${xnColor}"/>
        <line id="op-link" x1="${vp.toX(42)}" y1="${vp.toY(tcrVal)}" x2="${vp.toX(58)}" y2="${vp.toY(xnVal)}" stroke="var(--lab-ink)" stroke-width="2" stroke-dasharray="4 4"/>
        <text id="op-lbl-tcr" x="${vp.toX(31)}" y="${vp.toY(tcrVal) - 10}" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="700">TCR: ${fmt(m.realIdx, 1)}</text>
        <text id="op-lbl-xn" x="${vp.toX(69)}" y="${vp.toY(xnVal) - 10}" text-anchor="middle" fill="${xnColor}" font-size="13" font-weight="700">XN: ${m.xn >= 0 ? '+' : ''}${fmt(m.xn, 1)}</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#22d3ee"><span class="kpi-label">Índice Tipo de Cambio Real</span><strong class="lab-kpi-value">${fmt(m.realIdx, 1)}</strong><span class="kpi-sub">${m.realIdx > 102 ? 'Peso apreciado (caro)' : m.realIdx < 98 ? 'Peso depreciado (competitivo)' : 'Cerca de PPA'}</span></div>
          <div class="kpi-tile" style="--tile-c:${m.xn >= 0 ? '#34d399' : '#fb7185'}"><span class="kpi-label">Efecto en Exportaciones Netas</span><strong class="lab-kpi-value">${m.xn >= 0 ? '+' : ''}${fmt(m.xn, 1)}</strong><span class="kpi-sub">Identidad: XN = S − I</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Tipo nominal FIX</span><strong class="lab-kpi-value">$${st.nomFx.toFixed(1)}</strong><span class="kpi-sub">MXN por 1 USD</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Referencia PPA', title: 'Paridad del Poder Adquisitivo (Base 100)', body: 'Si un dólar compra lo mismo en México y en EE. UU., el índice de tipo de cambio real se ubica en 100.', formula: '\\(\\varepsilon = \\frac{e \\cdot P}{P^*}\\)' },
      { start: 2.3, shortTitle: 'Tipo Real TCR', title: 'Tipo de cambio real (cian)', body: 'Bajar el tipo nominal MXN/USD o subir la inflación mexicana \\(P\\) aprecia el peso en términos reales.', formula: '\\(\\uparrow \\varepsilon \\Rightarrow \\text{bienes locales más caros}\\)' },
      { start: 5.0, shortTitle: 'Export. Netas', title: 'Respuesta de las exportaciones netas', body: 'Un peso real caro reduce exportaciones y eleva importaciones, empujando \\(XN\\) a la baja.', formula: '\\(XN = X(\\varepsilon) - M(\\varepsilon)\\)' },
      { start: 7.7, shortTitle: 'Identidad Macro', title: 'Vínculo con ahorro e inversión', body: 'En economía abierta, la balanza comercial equivale siempre a la salida neta de capitales.', formula: '\\(XN = S - I = \\mathrm{SNC}\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 10.2,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-macroeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 10.2 : t;
        animateLineDraw(svgEl.querySelector('#op-ppa'), windowProgress(tm, 0, 2.0));
        fadeLabel(svgEl.querySelector('#op-lbl-ppa'), windowProgress(tm, 1.2, 2.2));
        animateBar(svgEl.querySelector('#op-bar-tcr'), windowProgress(tm, 2.3, 4.7));
        fadeLabel(svgEl.querySelector('#op-lbl-tcr'), windowProgress(tm, 3.8, 4.8));
        animateBar(svgEl.querySelector('#op-bar-xn'), windowProgress(tm, 5.0, 7.4));
        fadeLabel(svgEl.querySelector('#op-lbl-xn'), windowProgress(tm, 6.4, 7.5));
        animateLineDraw(svgEl.querySelector('#op-link'), windowProgress(tm, 7.7, 9.6));
      },
    });

    [['op-fx', 'nomFx', (x) => `$${x.toFixed(1)}`], ['op-pl', 'pLocal', (x) => `${x}`], ['op-pf', 'pForeign', (x) => `${x}`]].forEach(([id, k, fn]) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[k] = parseFloat(el.value);
        v.textContent = fn(st[k]);
        m = calc();
        drawSvg();
        drawKpis();
        currentPlayer.setSimulatorMode();
      });
    });
  }

  function renderActive() {
    cleanupPlayer();
    renderSwitcher();
    if (activeSim === 'oadas') renderOaDas();
    else if (activeSim === 'loanable') renderLoanable();
    else if (activeSim === 'money') renderMoney();
    else if (activeSim === 'open') renderOpen();
    safeRenderMath(controlsEl);
  }

  renderActive();

  return {
    jumpTo(simId, preset = null) {
      activeSim = simId;
      if (preset) Object.assign(st, preset);
      renderActive();
    },
  };
}
