/**
 * superlab-microeconomia/models/micro-models.js
 * Estudio interactivo multi-modelo con 5 simuladores exactos codificados por color,
 * TODOS con animacion fluida a 60 FPS estilo 3Blue1Brown y transicion instantanea.
 */

import { safeRenderMath } from '../../../core/katex-safe.js';
import {
  createViewport,
  buildPathD,
  animateStroke,
  animateLineDraw,
  popPoint,
  revealArea,
  fadeLabel,
  windowProgress,
  createManimPlayer,
} from '../../../core/engines/manim-svg-engine.js';

const fmt = (n, d = 1) => (Number.isFinite(n) ? Number(n).toLocaleString('es-MX', { maximumFractionDigits: d }) : '–');

export const MICRO_SIMS = [
  { id: 'market', label: 'Mercado e Impuesto', color: '#34d399' },
  { id: 'fpp', label: 'FPP y Ventaja Comparativa', color: '#38bdf8' },
  { id: 'trade', label: 'Comercio y Aranceles', color: '#fbbf24' },
  { id: 'externality', label: 'Externalidad y Pigou', color: '#fb7185' },
  { id: 'firm', label: 'Costos y Monopolio', color: '#a78bfa' },
];

export function mountMicroStudio({ switcherEl, svgEl, playerEl, controlsEl, kpisEl, sound }) {
  let activeSim = 'market';
  let currentPlayer = null;

  const st = {
    // Market
    dShift: 0, sShift: 0, t: 10, bd: 1.0, bs: 1.0,
    // FPP (Tarea 2 P1)
    nMaiz: 300, nCafe: 60, sMaiz: 200, sCafe: 100, priceCafe: 3.5,
    // Trade (Tarea 4 P3 Acero)
    pw: 40, tau: 5,
    // Externality (Tarea 5 P1 Ladrilleras)
    ext: 10, tax: 10,
    // Firm / Monopoly (Bloque E P3 Autobuses)
    firmMode: 'monopoly', aMono: 90, cmgMono: 10,
  };

  function cleanupPlayer() {
    if (currentPlayer && typeof currentPlayer.destroy === 'function') {
      currentPlayer.destroy();
    }
    currentPlayer = null;
  }

  function renderSwitcher() {
    switcherEl.innerHTML = MICRO_SIMS.map(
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

  function sliderHtml(id, label, min, max, step, value, fmtVal) {
    return `
      <div class="ctrl-block">
        <div class="ctrl-row"><label for="${id}">${label}</label><span class="lab-num" id="${id}-v">${fmtVal}</span></div>
        <input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}">
      </div>
    `;
  }

  // 1. MERCADO E IMPUESTO (60 FPS)
  function renderMarket() {
    controlsEl.innerHTML =
      sliderHtml('sm-d', 'Desplazamiento Demanda', -25, 25, 1, st.dShift, (st.dShift >= 0 ? '+' : '') + st.dShift) +
      sliderHtml('sm-s', 'Desplazamiento Oferta (+ = más costos)', -20, 25, 1, st.sShift, (st.sShift >= 0 ? '+' : '') + st.sShift) +
      sliderHtml('sm-t', 'Impuesto unitario (t)', 0, 36, 1, st.t, `$${st.t}`) +
      sliderHtml('sm-bd', 'Rigidez demanda (alta = inelástica)', 0.4, 2.4, 0.1, st.bd, st.bd.toFixed(1)) +
      sliderHtml('sm-bs', 'Rigidez oferta (alta = inelástica)', 0.4, 2.4, 0.1, st.bs, st.bs.toFixed(1));

    const calc = () => {
      const a = 100 + st.dShift;
      const c = 10 + st.sShift;
      const D = (q) => a - st.bd * q;
      const S = (q) => c + st.bs * q;
      const Q0 = Math.max(1, (a - c) / (st.bd + st.bs));
      const P0 = D(Q0);
      const Qt = Math.max(0, (a - c - st.t) / (st.bd + st.bs));
      const Pc = D(Qt);
      const Pv = Pc - st.t;
      const rec = st.t * Qt;
      const pie = 0.5 * st.t * (Q0 - Qt);
      const shareC = st.t > 0 ? ((Pc - P0) / st.t) * 100 : (st.bd / (st.bd + st.bs)) * 100;
      return { a, c, D, S, Q0, P0, Qt, Pc, Pv, rec, pie, shareC };
    };

    let m = calc();

    function drawSvg() {
      const xmax = Math.max(60, Math.ceil((m.Q0 * 1.9) / 10) * 10);
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, xmax, 130);
      const poly = (pts) => pts.map(([x, y]) => `${vp.toX(x).toFixed(1)},${vp.toY(y).toFixed(1)}`).join(' ');
      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <g id="m-axes">
          <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(xmax)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
          <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(130)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
          <text x="${vp.toX(xmax)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Cantidad (Q)</text>
          <text x="${vp.toX(0) + 8}" y="${vp.toY(130) - 8}" fill="var(--lab-muted)" font-size="12">Precio (P, $)</text>
        </g>
        <g id="m-areas">
          <polygon id="ar-ec" points="${poly([[0, m.a], [0, m.Pc], [m.Qt, m.Pc]])}" fill="#38bdf8"/>
          <polygon id="ar-ep" points="${poly([[0, m.c], [0, m.Pv], [m.Qt, m.Pv]])}" fill="#34d399"/>
          ${st.t > 0 ? `<polygon id="ar-rec" points="${poly([[0, m.Pv], [0, m.Pc], [m.Qt, m.Pc], [m.Qt, m.Pv]])}" fill="#fbbf24"/>` : ''}
          ${st.t > 0 ? `<polygon id="ar-pie" points="${poly([[m.Qt, m.Pc], [m.Qt, m.Pv], [m.Q0, m.P0]])}" fill="#fb7185"/>` : ''}
        </g>
        <path id="c-d" d="${buildPathD(vp, m.D, 0, xmax)}" fill="none" stroke="#38bdf8" stroke-width="2.9" stroke-linecap="round"/>
        <text id="lbl-d" x="${vp.toX(xmax * 0.84)}" y="${vp.toY(Math.max(8, m.D(xmax * 0.84))) - 10}" fill="#38bdf8" font-size="12.5" font-weight="700">Demanda</text>
        <path id="c-s" d="${buildPathD(vp, m.S, 0, xmax)}" fill="none" stroke="#34d399" stroke-width="2.9" stroke-linecap="round"/>
        <text id="lbl-s" x="${vp.toX(xmax * 0.84)}" y="${vp.toY(Math.min(122, m.S(xmax * 0.84))) - 10}" fill="#34d399" font-size="12.5" font-weight="700">Oferta</text>
        ${st.t > 0 ? `<path id="c-sh" d="${buildPathD(vp, (q) => m.S(q) + st.t, 0, xmax)}" fill="none" stroke="#fbbf24" stroke-width="2.2" stroke-dasharray="6 4"/>` : ''}
        <g id="g-eq" style="transform-origin:${vp.toX(m.Q0)}px ${vp.toY(m.P0)}px">
          <circle cx="${vp.toX(m.Q0)}" cy="${vp.toY(m.P0)}" r="11" fill="rgba(56,189,248,0.22)"/>
          <circle cx="${vp.toX(m.Q0)}" cy="${vp.toY(m.P0)}" r="5" fill="var(--lab-ink)"/>
        </g>
        ${st.t > 0 ? `
          <g id="g-tx">
            <line id="tx-wedge" x1="${vp.toX(m.Qt)}" y1="${vp.toY(m.Pv)}" x2="${vp.toX(m.Qt)}" y2="${vp.toY(m.Pc)}" stroke="var(--lab-ink)" stroke-width="3" stroke-linecap="round"/>
            <g id="pt-pc" style="transform-origin:${vp.toX(m.Qt)}px ${vp.toY(m.Pc)}px"><circle cx="${vp.toX(m.Qt)}" cy="${vp.toY(m.Pc)}" r="5.5" fill="#38bdf8" stroke="var(--lab-ink)" stroke-width="1.4"/></g>
            <g id="pt-pv" style="transform-origin:${vp.toX(m.Qt)}px ${vp.toY(m.Pv)}px"><circle cx="${vp.toX(m.Qt)}" cy="${vp.toY(m.Pv)}" r="5.5" fill="#34d399" stroke="var(--lab-ink)" stroke-width="1.4"/></g>
          </g>
        ` : ''}
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#38bdf8"><span class="kpi-label">Precio comprador (Pc)</span><strong class="lab-kpi-value">$${fmt(m.Pc, 1)}</strong><span class="kpi-sub">Equilibrio libre: $${fmt(m.P0, 1)}</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">Precio vendedor (Pv)</span><strong class="lab-kpi-value">$${fmt(m.Pv, 1)}</strong><span class="kpi-sub">Cantidad Qt = ${fmt(m.Qt, 1)}</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Recaudación (Ámbar)</span><strong class="lab-kpi-value">$${fmt(m.rec, 0)}</strong><span class="kpi-sub">Pagan compradores: ${fmt(m.shareC, 0)}%</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Peso muerto (Coral)</span><strong class="lab-kpi-value">$${fmt(m.pie, 1)}</strong><span class="kpi-sub">ΔQ = −${fmt(m.Q0 - m.Qt, 1)} u</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Demanda', title: 'Demanda en zafiro', body: 'Cada punto refleja la disposición marginal a pagar del consumidor.', formula: '\\(P_d(Q) = a - b_d Q\\)' },
      { start: 2.4, shortTitle: 'Oferta y E*', title: 'Oferta en esmeralda y equilibrio', body: 'El cruce competitivo \\(E^*\\) maximiza el excedente total cuando \\(P_d = P_s\\).', formula: '\\(Q^* = \\frac{a - c}{b_d + b_s}\\)' },
      { start: 5.0, shortTitle: 'Cuña Ámbar', title: 'Impuesto unitario y brecha Pc − Pv', body: 'La cuña fiscal separa lo que paga el comprador (\\(P_c\\)) de lo que recibe el vendedor (\\(P_v\\)).', formula: '\\(P_c - P_v = t\\)' },
      { start: 7.5, shortTitle: 'Excedentes', title: 'Excedentes y recaudación', body: 'Se redistribuye bienestar hacia la recaudación fiscal en ámbar.', formula: '\\(\\mathrm{Rec} = t \\cdot Q_t\\)' },
      { start: 9.6, shortTitle: 'PIE Coral', title: 'Pérdida de eficiencia en coral', body: 'Triángulo de intercambios mutuamente beneficiosos que dejan de ocurrir.', formula: '\\(\\mathrm{PIE} = \\frac{1}{2}t(Q^* - Q_t)\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 12,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-microeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 12 : t;
        animateStroke(svgEl.querySelector('#c-d'), windowProgress(tm, 0, 2.3));
        fadeLabel(svgEl.querySelector('#lbl-d'), windowProgress(tm, 1.4, 2.4));
        animateStroke(svgEl.querySelector('#c-s'), windowProgress(tm, 2.3, 4.5));
        fadeLabel(svgEl.querySelector('#lbl-s'), windowProgress(tm, 3.6, 4.6));
        popPoint(svgEl.querySelector('#g-eq'), windowProgress(tm, 4.1, 5.1));
        animateStroke(svgEl.querySelector('#c-sh'), windowProgress(tm, 5.0, 6.8));
        animateLineDraw(svgEl.querySelector('#tx-wedge'), windowProgress(tm, 5.4, 7.0));
        popPoint(svgEl.querySelector('#pt-pc'), windowProgress(tm, 6.2, 7.3));
        popPoint(svgEl.querySelector('#pt-pv'), windowProgress(tm, 6.2, 7.3));
        revealArea(svgEl.querySelector('#ar-ec'), windowProgress(tm, 7.4, 9.2), 0.16);
        revealArea(svgEl.querySelector('#ar-ep'), windowProgress(tm, 7.4, 9.2), 0.15);
        revealArea(svgEl.querySelector('#ar-rec'), windowProgress(tm, 7.8, 9.5), 0.25);
        revealArea(svgEl.querySelector('#ar-pie'), windowProgress(tm, 9.6, 11.6), 0.36);
      },
    });

    const wire = (id, key, fmtFn) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[key] = parseFloat(el.value);
        v.textContent = fmtFn(st[key]);
        m = calc();
        drawSvg();
        drawKpis();
        currentPlayer.setSimulatorMode();
      });
    };
    wire('sm-d', 'dShift', (x) => (x >= 0 ? '+' : '') + x);
    wire('sm-s', 'sShift', (x) => (x >= 0 ? '+' : '') + x);
    wire('sm-t', 't', (x) => `$${x}`);
    wire('sm-bd', 'bd', (x) => x.toFixed(1));
    wire('sm-bs', 'bs', (x) => x.toFixed(1));
  }

  // 2. FPP Y VENTAJA COMPARATIVA (60 FPS)
  function renderFpp() {
    controlsEl.innerHTML =
      sliderHtml('f-nm', 'Norte · Máx. Maíz (t)', 100, 400, 10, st.nMaiz, `${st.nMaiz} t`) +
      sliderHtml('f-nc', 'Norte · Máx. Café (t)', 30, 180, 5, st.nCafe, `${st.nCafe} t`) +
      sliderHtml('f-sm', 'Sur · Máx. Maíz (t)', 100, 400, 10, st.sMaiz, `${st.sMaiz} t`) +
      sliderHtml('f-sc', 'Sur · Máx. Café (t)', 30, 180, 5, st.sCafe, `${st.sCafe} t`) +
      sliderHtml('f-p', 'Precio intercambio (t Maíz / t Café)', 1.0, 6.0, 0.1, st.priceCafe, `${st.priceCafe.toFixed(1)}`);

    const calc = () => {
      const coN = st.nMaiz / st.nCafe;
      const coS = st.sMaiz / st.sCafe;
      const lo = Math.min(coN, coS);
      const hi = Math.max(coN, coS);
      const wins = st.priceCafe > lo && st.priceCafe < hi;
      return { coN, coS, lo, hi, wins };
    };
    let m = calc();

    function drawSvg() {
      const xm = Math.max(st.nCafe, st.sCafe) * 1.28;
      const ym = Math.max(st.nMaiz, st.sMaiz) * 1.15;
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 62 }, xm, ym);
      const poly = (pts) => pts.map(([x, y]) => `${vp.toX(x).toFixed(1)},${vp.toY(y).toFixed(1)}`).join(' ');
      const endTradeX = Math.min(xm, st.nMaiz / st.priceCafe);
      const endTradeY = Math.max(0, st.nMaiz - endTradeX * st.priceCafe);
      const gainX = endTradeX * 0.48;
      const gainY = st.nMaiz - gainX * st.priceCafe;

      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(xm)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(ym)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(xm)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Café (toneladas)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(ym) - 8}" fill="var(--lab-muted)" font-size="12">Maíz (toneladas)</text>
        <polygon id="fpp-area-n" points="${poly([[0, 0], [0, st.nMaiz], [st.nCafe, 0]])}" fill="#38bdf8"/>
        <polygon id="fpp-area-s" points="${poly([[0, 0], [0, st.sMaiz], [st.sCafe, 0]])}" fill="#34d399"/>
        <line id="fpp-n" x1="${vp.toX(0)}" y1="${vp.toY(st.nMaiz)}" x2="${vp.toX(st.nCafe)}" y2="${vp.toY(0)}" stroke="#38bdf8" stroke-width="3" stroke-linecap="round"/>
        <text id="fpp-lbl-n" x="${vp.toX(st.nCafe * 0.45)}" y="${vp.toY(st.nMaiz * 0.55) - 10}" fill="#38bdf8" font-size="13" font-weight="700">FPP Norte (CO = ${fmt(m.coN, 1)})</text>
        <line id="fpp-s" x1="${vp.toX(0)}" y1="${vp.toY(st.sMaiz)}" x2="${vp.toX(st.sCafe)}" y2="${vp.toY(0)}" stroke="#34d399" stroke-width="3" stroke-linecap="round"/>
        <text id="fpp-lbl-s" x="${vp.toX(st.sCafe * 0.56)}" y="${vp.toY(st.sMaiz * 0.44) + 18}" fill="#34d399" font-size="13" font-weight="700">FPP Sur (CO = ${fmt(m.coS, 1)})</text>
        <g id="fpp-spec-n" style="transform-origin:${vp.toX(0)}px ${vp.toY(st.nMaiz)}px">
          <circle cx="${vp.toX(0)}" cy="${vp.toY(st.nMaiz)}" r="10" fill="rgba(56,189,248,0.22)"/>
          <circle cx="${vp.toX(0)}" cy="${vp.toY(st.nMaiz)}" r="5" fill="#38bdf8" stroke="var(--lab-ink)" stroke-width="1.4"/>
        </g>
        <g id="fpp-spec-s" style="transform-origin:${vp.toX(st.sCafe)}px ${vp.toY(0)}px">
          <circle cx="${vp.toX(st.sCafe)}" cy="${vp.toY(0)}" r="10" fill="rgba(52,211,153,0.22)"/>
          <circle cx="${vp.toX(st.sCafe)}" cy="${vp.toY(0)}" r="5" fill="#34d399" stroke="var(--lab-ink)" stroke-width="1.4"/>
        </g>
        ${m.wins ? `
          <line id="fpp-trade" x1="${vp.toX(0)}" y1="${vp.toY(st.nMaiz)}" x2="${vp.toX(endTradeX)}" y2="${vp.toY(endTradeY)}" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="7 5" stroke-linecap="round"/>
          <g id="fpp-gain" style="transform-origin:${vp.toX(gainX)}px ${vp.toY(gainY)}px">
            <circle cx="${vp.toX(gainX)}" cy="${vp.toY(gainY)}" r="12" fill="rgba(251,191,36,0.25)"/>
            <circle cx="${vp.toX(gainX)}" cy="${vp.toY(gainY)}" r="5.5" fill="#fbbf24" stroke="var(--lab-ink)" stroke-width="1.5"/>
          </g>
          <text id="fpp-lbl-g" x="${vp.toX(gainX) + 12}" y="${vp.toY(gainY) - 6}" fill="#fbbf24" font-size="12.5" font-weight="700">Consumo fuera de FPP</text>
        ` : ''}
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#38bdf8"><span class="kpi-label">CO Café · Norte</span><strong class="lab-kpi-value">${fmt(m.coN, 2)}</strong><span class="kpi-sub">t maíz / t café</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">CO Café · Sur</span><strong class="lab-kpi-value">${fmt(m.coS, 2)}</strong><span class="kpi-sub">t maíz / t café</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Rango beneficioso</span><strong class="lab-kpi-value">${fmt(m.lo, 2)}–${fmt(m.hi, 2)}</strong><span class="kpi-sub">Ambos ganan: ${m.wins ? 'SÍ ✓' : 'NO'}</span></div>
          <div class="kpi-tile" style="--tile-c:#a78bfa"><span class="kpi-label">Especialización</span><strong class="lab-kpi-value" style="font-size:18px">${m.coS < m.coN ? 'Sur: Café · Norte: Maíz' : m.coN < m.coS ? 'Norte: Café · Sur: Maíz' : 'Sin ventaja'}</strong><span class="kpi-sub">Consumo fuera de FPP</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'FPP Norte', title: 'Frontera de Norte (zafiro)', body: 'La pendiente mide el costo de oportunidad de producir 1 tonelada extra de café en términos de maíz sacrificado.', formula: '\\(\\mathrm{CO}_{\\text{café}}^N = \\frac{\\text{Maíz}_{\\max}}{\\text{Café}_{\\max}}\\)' },
      { start: 2.7, shortTitle: 'FPP Sur', title: 'Frontera de Sur (esmeralda)', body: 'Comparar pendientes revela la ventaja comparativa, incluso si una región tuviera ventaja absoluta en ambos bienes.', formula: '\\(\\mathrm{CO}_{\\text{café}}^S < \\mathrm{CO}_{\\text{café}}^N\\)' },
      { start: 5.4, shortTitle: 'Especialización', title: 'Especialización en el bien más barato', body: 'Cada región produce en el extremo donde su costo de oportunidad es menor.', formula: '\\(\\text{Norte} \\to \\text{Maíz},\\; \\text{Sur} \\to \\text{Café}\\)' },
      { start: 8.0, shortTitle: 'Intercambio', title: 'Ganancias del comercio (ámbar)', body: 'Cualquier precio relativo estrictamente entre ambos costos de oportunidad permite consumir fuera de la FPP.', formula: '\\(\\mathrm{CO}_S < P_{\\text{café}} < \\mathrm{CO}_N\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 11,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-microeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 11 : t;
        animateLineDraw(svgEl.querySelector('#fpp-n'), windowProgress(tm, 0, 2.4));
        revealArea(svgEl.querySelector('#fpp-area-n'), windowProgress(tm, 0.8, 2.6), 0.10);
        fadeLabel(svgEl.querySelector('#fpp-lbl-n'), windowProgress(tm, 1.5, 2.6));
        animateLineDraw(svgEl.querySelector('#fpp-s'), windowProgress(tm, 2.6, 5.0));
        revealArea(svgEl.querySelector('#fpp-area-s'), windowProgress(tm, 3.4, 5.2), 0.10);
        fadeLabel(svgEl.querySelector('#fpp-lbl-s'), windowProgress(tm, 4.0, 5.2));
        popPoint(svgEl.querySelector('#fpp-spec-n'), windowProgress(tm, 5.4, 6.8));
        popPoint(svgEl.querySelector('#fpp-spec-s'), windowProgress(tm, 6.0, 7.4));
        animateLineDraw(svgEl.querySelector('#fpp-trade'), windowProgress(tm, 7.8, 9.8));
        popPoint(svgEl.querySelector('#fpp-gain'), windowProgress(tm, 9.2, 10.6));
        fadeLabel(svgEl.querySelector('#fpp-lbl-g'), windowProgress(tm, 9.5, 10.8));
      },
    });

    [['f-nm', 'nMaiz', (x) => `${x} t`], ['f-nc', 'nCafe', (x) => `${x} t`], ['f-sm', 'sMaiz', (x) => `${x} t`], ['f-sc', 'sCafe', (x) => `${x} t`], ['f-p', 'priceCafe', (x) => x.toFixed(1)]].forEach(([id, k, fn]) => {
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

  // 3. COMERCIO Y ARANCELES (60 FPS)
  function renderTrade() {
    controlsEl.innerHTML =
      sliderHtml('tr-pw', 'Precio mundial Pw ($/t)', 24, 48, 1, st.pw, `$${st.pw}`) +
      sliderHtml('tr-tau', 'Arancel τ ($/t)', 0, 20, 1, st.tau, `$${st.tau}`) +
      `<p class="ctrl-hint" style="margin-top:14px">Calibrado con el Problema 3 de tu Tarea 4 (Acero): \\(Q_d = 200 - 2P\\), \\(Q_s = 3P - 50\\), autarquía \\(P = 50, Q = 100\\).</p>`;

    const calc = () => {
      const D = (q) => 100 - 0.5 * q;
      const S = (q) => (q + 50) / 3;
      const Qd = (p) => Math.max(0, 200 - 2 * p);
      const Qs = (p) => Math.max(0, 3 * p - 50);
      const Paut = 50;
      const Pint = Math.min(Paut, st.pw + st.tau);
      const qs0 = Qs(st.pw);
      const qd0 = Qd(st.pw);
      const qs1 = Qs(Pint);
      const qd1 = Qd(Pint);
      const imp = Math.max(0, qd1 - qs1);
      const rec = (Pint - st.pw) * imp;
      const dwlProd = 0.5 * (Pint - st.pw) * Math.max(0, qs1 - qs0);
      const dwlCons = 0.5 * (Pint - st.pw) * Math.max(0, qd0 - qd1);
      return { D, S, Paut, Pint, qs0, qd0, qs1, qd1, imp, rec, dwlProd, dwlCons };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 180, 105);
      const poly = (pts) => pts.map(([x, y]) => `${vp.toX(x).toFixed(1)},${vp.toY(y).toFixed(1)}`).join(' ');
      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(180)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(105)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(180)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Cantidad de acero (Q)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(105) - 8}" fill="var(--lab-muted)" font-size="12">Precio ($/t)</text>
        <polygon id="tr-rec" points="${poly([[m.qs1, st.pw], [m.qs1, m.Pint], [m.qd1, m.Pint], [m.qd1, st.pw]])}" fill="#fbbf24"/>
        <polygon id="tr-dwl-p" points="${poly([[m.qs0, st.pw], [m.qs1, st.pw], [m.qs1, m.Pint]])}" fill="#fb7185"/>
        <polygon id="tr-dwl-c" points="${poly([[m.qd1, m.Pint], [m.qd1, st.pw], [m.qd0, st.pw]])}" fill="#a78bfa"/>
        <path id="tr-d" d="${buildPathD(vp, m.D, 0, 180)}" fill="none" stroke="#38bdf8" stroke-width="2.9" stroke-linecap="round"/>
        <path id="tr-s" d="${buildPathD(vp, m.S, 0, 180)}" fill="none" stroke="#34d399" stroke-width="2.9" stroke-linecap="round"/>
        <g id="tr-aut" style="transform-origin:${vp.toX(100)}px ${vp.toY(50)}px">
          <circle cx="${vp.toX(100)}" cy="${vp.toY(50)}" r="9" fill="rgba(255,255,255,0.16)"/>
          <circle cx="${vp.toX(100)}" cy="${vp.toY(50)}" r="4.5" fill="var(--lab-ink)"/>
        </g>
        <line id="tr-pw-line" x1="${vp.toX(0)}" y1="${vp.toY(st.pw)}" x2="${vp.toX(180)}" y2="${vp.toY(st.pw)}" stroke="#94a3b8" stroke-width="1.8" stroke-dasharray="5 4"/>
        <line id="tr-imp0" x1="${vp.toX(m.qs0)}" y1="${vp.toY(st.pw)}" x2="${vp.toX(m.qd0)}" y2="${vp.toY(st.pw)}" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>
        <line id="tr-pint-line" x1="${vp.toX(0)}" y1="${vp.toY(m.Pint)}" x2="${vp.toX(180)}" y2="${vp.toY(m.Pint)}" stroke="#fbbf24" stroke-width="2.6"/>
        <text id="tr-lbl-pw" x="${vp.toX(176)}" y="${vp.toY(st.pw) + 15}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Pw = $${st.pw}</text>
        <text id="tr-lbl-pi" x="${vp.toX(176)}" y="${vp.toY(m.Pint) - 7}" text-anchor="end" fill="#fbbf24" font-size="12.5" font-weight="700">Pw + τ = $${m.Pint}</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#38bdf8"><span class="kpi-label">Importaciones</span><strong class="lab-kpi-value">${fmt(m.imp, 0)}</strong><span class="kpi-sub">Sin arancel: ${fmt(Math.max(0, m.qd0 - m.qs0), 0)}</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Recaudación (Ámbar)</span><strong class="lab-kpi-value">$${fmt(m.rec, 0)}</strong><span class="kpi-sub">τ prohibitivo ≥ $${m.Paut - st.pw}</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Triángulo sobreprod. (Coral)</span><strong class="lab-kpi-value">$${fmt(m.dwlProd, 1)}</strong><span class="kpi-sub">Producción doméstica cara</span></div>
          <div class="kpi-tile" style="--tile-c:#a78bfa"><span class="kpi-label">Triángulo subconsumo (Violeta)</span><strong class="lab-kpi-value">$${fmt(m.dwlCons, 1)}</strong><span class="kpi-sub">PIE total = $${fmt(m.dwlProd + m.dwlCons, 1)}</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Autarquía', title: 'Equilibrio doméstico sin comercio', body: 'Sin importaciones, el mercado de acero cierra en \\(P_{\\text{aut}} = 50\\), \\(Q = 100\\).', formula: '\\(Q_d(P) = Q_s(P) \\Rightarrow P = 50\\)' },
      { start: 2.6, shortTitle: 'Libre Comercio', title: 'Apertura al precio mundial Pw', body: 'Al ser \\(P_w < P_{\\text{aut}}\\), el país importa la brecha \\(Q_d(P_w) - Q_s(P_w)\\).', formula: '\\(M_0 = Q_d(P_w) - Q_s(P_w)\\)' },
      { start: 5.4, shortTitle: 'Arancel τ', title: 'Arancel y recaudación (ámbar)', body: 'El precio interno sube a \\(P_w + \\tau\\): caen importaciones y el fisco recauda el rectángulo ámbar.', formula: '\\(\\mathrm{Rec} = \\tau \\cdot M_1\\)' },
      { start: 8.2, shortTitle: 'Dos Triángulos', title: 'Doble pérdida de eficiencia (coral + violeta)', body: 'Sobreproducción doméstica ineficiente (coral) más consumo perdido (violeta).', formula: '\\(\\mathrm{PIE} = \\frac{1}{2}\\tau\\Delta Q_s + \\frac{1}{2}\\tau|\\Delta Q_d|\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 11,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-microeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 11 : t;
        animateStroke(svgEl.querySelector('#tr-d'), windowProgress(tm, 0, 1.9));
        animateStroke(svgEl.querySelector('#tr-s'), windowProgress(tm, 0.5, 2.3));
        popPoint(svgEl.querySelector('#tr-aut'), windowProgress(tm, 1.9, 2.7));
        animateLineDraw(svgEl.querySelector('#tr-pw-line'), windowProgress(tm, 2.6, 4.2));
        animateLineDraw(svgEl.querySelector('#tr-imp0'), windowProgress(tm, 3.6, 5.1));
        fadeLabel(svgEl.querySelector('#tr-lbl-pw'), windowProgress(tm, 3.8, 5.0));
        animateLineDraw(svgEl.querySelector('#tr-pint-line'), windowProgress(tm, 5.4, 7.0));
        fadeLabel(svgEl.querySelector('#tr-lbl-pi'), windowProgress(tm, 6.2, 7.4));
        revealArea(svgEl.querySelector('#tr-rec'), windowProgress(tm, 6.4, 8.0), 0.30);
        revealArea(svgEl.querySelector('#tr-dwl-p'), windowProgress(tm, 8.2, 9.8), 0.48);
        revealArea(svgEl.querySelector('#tr-dwl-c'), windowProgress(tm, 8.8, 10.6), 0.48);
      },
    });

    [['tr-pw', 'pw'], ['tr-tau', 'tau']].forEach(([id, k]) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[k] = parseFloat(el.value);
        v.textContent = `$${st[k]}`;
        m = calc();
        drawSvg();
        drawKpis();
        currentPlayer.setSimulatorMode();
      });
    });
  }

  // 4. EXTERNALIDAD Y PIGOU (60 FPS)
  function renderExternality() {
    controlsEl.innerHTML =
      sliderHtml('ex-e', 'Daño externo por unidad e ($)', 0, 24, 1, st.ext, `$${st.ext}`) +
      sliderHtml('ex-t', 'Impuesto pigouviano aplicado t ($)', 0, 30, 1, st.tax, `$${st.tax}`) +
      `<p class="ctrl-hint" style="margin-top:14px">Calibrado con las Ladrilleras del Bajío (Tarea 5 P1): prueba fijar \\(t = e\\) vs. sobre-gravar \\(t = 2e\\) para ver cómo cambia el bienestar social.</p>`;

    const calc = () => {
      const D = (q) => 100 - 0.5 * q;
      const Sp = (q) => 20 + 0.5 * q;
      const Ss = (q) => 20 + st.ext + 0.5 * q;
      const Qm = 80;
      const Qopt = Math.max(0, 80 - st.ext);
      const Qt = Math.max(0, 80 - st.tax);
      const Pc = D(Qt);
      const Pv = Sp(Qt);
      const EC = 0.5 * Qt * (100 - Pc);
      const EP = 0.5 * Qt * (Pv - 20);
      const Rec = st.tax * Qt;
      const Dano = st.ext * Qt;
      const W = EC + EP + Rec - Dano;
      const W0 = 1600 + 1600 - st.ext * 80;
      return { D, Sp, Ss, Qm, Qopt, Qt, Pc, Pv, Dano, W, W0 };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 120, 110);
      const poly = (pts) => pts.map(([x, y]) => `${vp.toX(x).toFixed(1)},${vp.toY(y).toFixed(1)}`).join(' ');
      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(120)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(110)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(120)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Producción de ladrillos (Q)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(110) - 8}" fill="var(--lab-muted)" font-size="12">Precio / Costo ($)</text>
        <polygon id="ex-dwl" points="${poly([[m.Qopt, m.D(m.Qopt)], [m.Qt, m.D(m.Qt)], [m.Qt, m.Ss(m.Qt)]])}" fill="#fb7185"/>
        <path id="ex-d" d="${buildPathD(vp, m.D, 0, 120)}" fill="none" stroke="#38bdf8" stroke-width="2.9" stroke-linecap="round"/>
        <path id="ex-sp" d="${buildPathD(vp, m.Sp, 0, 120)}" fill="none" stroke="#34d399" stroke-width="2.6" stroke-linecap="round"/>
        <path id="ex-ss" d="${buildPathD(vp, m.Ss, 0, 120)}" fill="none" stroke="#fb7185" stroke-width="2.9" stroke-linecap="round"/>
        <path id="ex-st" d="${buildPathD(vp, (q) => m.Sp(q) + st.tax, 0, 120)}" fill="none" stroke="#fbbf24" stroke-width="2.3" stroke-dasharray="6 4"/>
        <g id="ex-qm" style="transform-origin:${vp.toX(m.Qm)}px ${vp.toY(m.D(m.Qm))}px">
          <circle cx="${vp.toX(m.Qm)}" cy="${vp.toY(m.D(m.Qm))}" r="9" fill="rgba(52,211,153,0.22)"/>
          <circle cx="${vp.toX(m.Qm)}" cy="${vp.toY(m.D(m.Qm))}" r="5" fill="#34d399"/>
        </g>
        <g id="ex-qopt" style="transform-origin:${vp.toX(m.Qopt)}px ${vp.toY(m.D(m.Qopt))}px">
          <circle cx="${vp.toX(m.Qopt)}" cy="${vp.toY(m.D(m.Qopt))}" r="11" fill="rgba(251,113,133,0.24)"/>
          <circle cx="${vp.toX(m.Qopt)}" cy="${vp.toY(m.D(m.Qopt))}" r="6" fill="#fb7185" stroke="var(--lab-ink)" stroke-width="1.4"/>
        </g>
        <g id="ex-qt" style="transform-origin:${vp.toX(m.Qt)}px ${vp.toY(m.Pc)}px">
          <circle cx="${vp.toX(m.Qt)}" cy="${vp.toY(m.Pc)}" r="10" fill="rgba(251,191,36,0.25)"/>
          <circle cx="${vp.toX(m.Qt)}" cy="${vp.toY(m.Pc)}" r="5.5" fill="#fbbf24" stroke="var(--lab-ink)" stroke-width="1.4"/>
        </g>
        <text id="ex-lbl-ss" x="${vp.toX(112)}" y="${vp.toY(m.Ss(112)) - 6}" text-anchor="end" fill="#fb7185" font-size="12" font-weight="700">CMg Social</text>
        <text id="ex-lbl-sp" x="${vp.toX(112)}" y="${vp.toY(m.Sp(112)) + 15}" text-anchor="end" fill="#34d399" font-size="12" font-weight="700">CMg Privado</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#38bdf8"><span class="kpi-label">Q óptima social</span><strong class="lab-kpi-value">${fmt(m.Qopt, 0)}</strong><span class="kpi-sub">Q actual (con t): ${fmt(m.Qt, 0)}</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Daño a vecinos</span><strong class="lab-kpi-value">−$${fmt(m.Dano, 0)}</strong><span class="kpi-sub">Sin impuesto: −$${fmt(st.ext * 80, 0)}</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">Bienestar Social (W)</span><strong class="lab-kpi-value">$${fmt(m.W, 0)}</strong><span class="kpi-sub">ΔW vs. libre: ${m.W >= m.W0 ? '+' : ''}$${fmt(m.W - m.W0, 0)}</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Diagnóstico Pigou</span><strong class="lab-kpi-value" style="font-size:18px">${st.tax === st.ext ? 'Óptimo exacto ✓' : st.tax > st.ext ? 'Sobre-gravado' : 'Sub-gravado'}</strong><span class="kpi-sub">Óptimo en t* = $${st.ext}</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Mercado Libre', title: 'Equilibrio privado (sobreproducción)', body: 'Las ladrilleras solo consideran su \\(\\mathrm{CMg}_{\\text{priv}}\\) y producen \\(Q_m = 80\\), ignorando el humo.', formula: '\\(P_d(Q_m) = \\mathrm{CMg}_{\\text{priv}}(Q_m)\\)' },
      { start: 2.7, shortTitle: 'CMg Social', title: 'Costo marginal social en coral', body: 'Al sumar el daño externo \\(e\\) por ladrillo, la curva social sube y revela el óptimo \\(Q^* < Q_m\\).', formula: '\\(\\mathrm{CMg}_{\\text{soc}} = \\mathrm{CMg}_{\\text{priv}} + e\\)' },
      { start: 5.5, shortTitle: 'Pigou t*', title: 'Impuesto pigouviano en ámbar', body: 'Fijar \\(t = e\\) hace coincidir el costo privado con el social e internaliza la externalidad.', formula: '\\(t^* = e \\Rightarrow Q_t = Q^*\\)' },
      { start: 8.2, shortTitle: 'Bienestar W', title: 'Diagnóstico de eficiencia social', body: 'Si \\(t \\neq e\\), subsiste un triángulo de pérdida social; con \\(t = e\\) esa área desaparece.', formula: '\\(W = \\mathrm{EC} + \\mathrm{EP} + \\mathrm{Rec} - e \\cdot Q_t\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 11,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-microeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 11 : t;
        animateStroke(svgEl.querySelector('#ex-d'), windowProgress(tm, 0, 1.9));
        animateStroke(svgEl.querySelector('#ex-sp'), windowProgress(tm, 0.5, 2.3));
        fadeLabel(svgEl.querySelector('#ex-lbl-sp'), windowProgress(tm, 1.6, 2.5));
        popPoint(svgEl.querySelector('#ex-qm'), windowProgress(tm, 1.9, 2.8));
        animateStroke(svgEl.querySelector('#ex-ss'), windowProgress(tm, 2.7, 4.8));
        fadeLabel(svgEl.querySelector('#ex-lbl-ss'), windowProgress(tm, 4.0, 5.0));
        popPoint(svgEl.querySelector('#ex-qopt'), windowProgress(tm, 4.4, 5.4));
        animateStroke(svgEl.querySelector('#ex-st'), windowProgress(tm, 5.5, 7.4));
        popPoint(svgEl.querySelector('#ex-qt'), windowProgress(tm, 6.8, 7.9));
        revealArea(svgEl.querySelector('#ex-dwl'), windowProgress(tm, 8.2, 10.4), 0.42);
      },
    });

    [['ex-e', 'ext'], ['ex-t', 'tax']].forEach(([id, k]) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[k] = parseFloat(el.value);
        v.textContent = `$${st[k]}`;
        m = calc();
        drawSvg();
        drawKpis();
        currentPlayer.setSimulatorMode();
      });
    });
  }

  // 5. COSTOS Y MONOPOLIO (60 FPS)
  function renderFirm() {
    controlsEl.innerHTML =
      sliderHtml('fm-a', 'Intercepto de demanda (a)', 60, 120, 2, st.aMono, `$${st.aMono}`) +
      sliderHtml('fm-c', 'Costo marginal constante (CMg)', 5, 40, 1, st.cmgMono, `$${st.cmgMono}`) +
      `<p class="ctrl-hint" style="margin-top:14px">Compara <strong>Monopolio (IMg = CMg)</strong> vs. <strong>Competencia (P = CMg)</strong> usando el problema de autobuses (Bloque E P3: \\(P = a - 2Q\\)).</p>`;

    const calc = () => {
      const D = (q) => st.aMono - 2 * q;
      const MR = (q) => st.aMono - 4 * q;
      const Qm = Math.max(0, (st.aMono - st.cmgMono) / 4);
      const Pm = D(Qm);
      const Qc = Math.max(0, (st.aMono - st.cmgMono) / 2);
      const profit = (Pm - st.cmgMono) * Qm;
      const pie = 0.5 * (Pm - st.cmgMono) * (Qc - Qm);
      const lerner = Pm > 0 ? ((Pm - st.cmgMono) / Pm) * 100 : 0;
      return { D, MR, Qm, Pm, Qc, profit, pie, lerner };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 62, 125);
      const poly = (pts) => pts.map(([x, y]) => `${vp.toX(x).toFixed(1)},${vp.toY(y).toFixed(1)}`).join(' ');
      svgEl.setAttribute('viewBox', '0 0 760 420');
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(62)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(125)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(62)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Cantidad (Q)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(125) - 8}" fill="var(--lab-muted)" font-size="12">Precio / Costo ($)</text>
        <polygon id="fm-prof" points="${poly([[0, st.cmgMono], [0, m.Pm], [m.Qm, m.Pm], [m.Qm, st.cmgMono]])}" fill="#a78bfa"/>
        <polygon id="fm-pie" points="${poly([[m.Qm, st.cmgMono], [m.Qm, m.Pm], [m.Qc, st.cmgMono]])}" fill="#fb7185"/>
        <path id="fm-d" d="${buildPathD(vp, m.D, 0, Math.min(62, st.aMono / 2))}" fill="none" stroke="#38bdf8" stroke-width="2.9" stroke-linecap="round"/>
        <line id="fm-cmg" x1="${vp.toX(0)}" y1="${vp.toY(st.cmgMono)}" x2="${vp.toX(62)}" y2="${vp.toY(st.cmgMono)}" stroke="#34d399" stroke-width="2.7" stroke-linecap="round"/>
        <path id="fm-mr" d="${buildPathD(vp, m.MR, 0, Math.min(62, st.aMono / 4))}" fill="none" stroke="#a78bfa" stroke-width="2.5" stroke-dasharray="6 4"/>
        <line id="fm-proj" x1="${vp.toX(m.Qm)}" y1="${vp.toY(st.cmgMono)}" x2="${vp.toX(m.Qm)}" y2="${vp.toY(m.Pm)}" stroke="#a78bfa" stroke-width="2" stroke-dasharray="4 4"/>
        <g id="fm-qc" style="transform-origin:${vp.toX(m.Qc)}px ${vp.toY(st.cmgMono)}px">
          <circle cx="${vp.toX(m.Qc)}" cy="${vp.toY(st.cmgMono)}" r="9" fill="rgba(52,211,153,0.22)"/>
          <circle cx="${vp.toX(m.Qc)}" cy="${vp.toY(st.cmgMono)}" r="5" fill="#34d399" stroke="var(--lab-ink)" stroke-width="1.3"/>
        </g>
        <g id="fm-qm" style="transform-origin:${vp.toX(m.Qm)}px ${vp.toY(m.Pm)}px">
          <circle cx="${vp.toX(m.Qm)}" cy="${vp.toY(m.Pm)}" r="11" fill="rgba(167,139,250,0.26)"/>
          <circle cx="${vp.toX(m.Qm)}" cy="${vp.toY(m.Pm)}" r="6" fill="#a78bfa" stroke="var(--lab-ink)" stroke-width="1.5"/>
        </g>
        <text id="fm-lbl-qc" x="${vp.toX(m.Qc) + 8}" y="${vp.toY(st.cmgMono) - 9}" fill="#34d399" font-size="12" font-weight="700">Competencia Qc</text>
        <text id="fm-lbl-qm" x="${vp.toX(m.Qm) + 10}" y="${vp.toY(m.Pm) - 7}" fill="#a78bfa" font-size="12.5" font-weight="700">Monopolio (Qm, Pm)</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#a78bfa"><span class="kpi-label">Monopolio (Qm, Pm)</span><strong class="lab-kpi-value">${fmt(m.Qm, 1)} · $${fmt(m.Pm, 1)}</strong><span class="kpi-sub">Competencia Qc = ${fmt(m.Qc, 1)}</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">Margen operativo</span><strong class="lab-kpi-value">$${fmt(m.profit, 0)}</strong><span class="kpi-sub">(Pm − CMg) × Qm</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Índice de Lerner</span><strong class="lab-kpi-value">${fmt(m.lerner, 1)}%</strong><span class="kpi-sub">(Pm − CMg) / Pm</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">PIE Monopolio (Coral)</span><strong class="lab-kpi-value">$${fmt(m.pie, 0)}</strong><span class="kpi-sub">Subproducción = ${fmt(m.Qc - m.Qm, 1)}</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Demanda', title: 'Demanda con poder de mercado', body: 'El monopolista enfrenta toda la curva de demanda del mercado: para vender más debe bajar el precio.', formula: '\\(P(Q) = a - 2Q\\)' },
      { start: 2.5, shortTitle: 'CMg y Qc', title: 'Referencia competitiva (P = CMg)', body: 'En competencia perfecta el precio cae hasta el costo marginal y se produce \\(Q_c\\).', formula: '\\(P_c = \\mathrm{CMg} \\Rightarrow Q_c = \\frac{a - \\mathrm{CMg}}{2}\\)' },
      { start: 5.2, shortTitle: 'IMg = CMg', title: 'Regla de oro del monopolio', body: 'El ingreso marginal tiene el doble de pendiente; el monopolista fija \\(Q_m\\) donde \\(\\mathrm{IMg} = \\mathrm{CMg}\\) y lee \\(P_m\\) en la demanda.', formula: '\\(\\mathrm{IMg}(Q) = a - 4Q = \\mathrm{CMg}\\)' },
      { start: 8.0, shortTitle: 'Margen y PIE', title: 'Beneficio violeta y peso muerto coral', body: 'Restringir la cantidad de \\(Q_c\\) a \\(Q_m\\) crea poder de mercado (Lerner) y pérdida social irrecuperable.', formula: '\\(L = \\frac{P_m - \\mathrm{CMg}}{P_m}\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 11,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-microeconomia',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 11 : t;
        animateStroke(svgEl.querySelector('#fm-d'), windowProgress(tm, 0, 2.3));
        animateLineDraw(svgEl.querySelector('#fm-cmg'), windowProgress(tm, 2.4, 4.4));
        popPoint(svgEl.querySelector('#fm-qc'), windowProgress(tm, 3.8, 4.9));
        fadeLabel(svgEl.querySelector('#fm-lbl-qc'), windowProgress(tm, 4.2, 5.1));
        animateStroke(svgEl.querySelector('#fm-mr'), windowProgress(tm, 5.1, 6.8));
        animateLineDraw(svgEl.querySelector('#fm-proj'), windowProgress(tm, 6.2, 7.4));
        popPoint(svgEl.querySelector('#fm-qm'), windowProgress(tm, 6.9, 7.9));
        fadeLabel(svgEl.querySelector('#fm-lbl-qm'), windowProgress(tm, 7.2, 8.2));
        revealArea(svgEl.querySelector('#fm-prof'), windowProgress(tm, 8.0, 9.6), 0.25);
        revealArea(svgEl.querySelector('#fm-pie'), windowProgress(tm, 8.9, 10.6), 0.42);
      },
    });

    [['fm-a', 'aMono'], ['fm-c', 'cmgMono']].forEach(([id, k]) => {
      const el = controlsEl.querySelector(`#${id}`);
      const v = controlsEl.querySelector(`#${id}-v`);
      el.addEventListener('input', () => {
        st[k] = parseFloat(el.value);
        v.textContent = `$${st[k]}`;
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
    if (activeSim === 'market') renderMarket();
    else if (activeSim === 'fpp') renderFpp();
    else if (activeSim === 'trade') renderTrade();
    else if (activeSim === 'externality') renderExternality();
    else if (activeSim === 'firm') renderFirm();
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
