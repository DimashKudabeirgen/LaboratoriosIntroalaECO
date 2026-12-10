/**
 * superlab-examen-intensivo/models/exam-models.js
 * 5 Simuladores interactivos animados a 60 FPS para preparar las 7 sesiones del examen:
 *  1) comunes      (E1): Tragedia de los Comunes F(n) = A*n - n^2 y licencia optima (Tarea 5 Prob. 5c-d)
 *  2) empresa-mono (E2/E3): Competencia vs. Monopolio, IMg < P, Margen de Lerner y PIE
 *  3) lorenz       (E4): Curva de Lorenz y Coeficiente de Gini (pre vs. post redistribucion)
 *  4) pib-deflactor(E5): PIB Nominal, PIB Real y Deflactor (economia 2 bienes)
 *  5) inpc-fisher  (E6): INPC vs. Deflactor, Salario Real y Ecuacion Exacta de Fisher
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

export const EXAM_SIMS = [
  { id: 'comunes', label: 'Recursos Comunes (Ostrom)', color: '#34d399' },
  { id: 'empresa-mono', label: 'Monopolio vs. Competencia', color: '#a78bfa' },
  { id: 'lorenz', label: 'Lorenz, Gini y Redistribución', color: '#f472b6' },
  { id: 'pib-deflactor', label: 'PIB Nominal, Real y Deflactor', color: '#22d3ee' },
  { id: 'inpc-fisher', label: 'INPC, Salario Real y Fisher', color: '#fbbf24' },
];

export function mountExamStudio({ switcherEl, svgEl, playerEl, controlsEl, kpisEl, sound }) {
  let activeSim = 'comunes';
  let currentPlayer = null;

  const st = {
    // 1. Comunes F(n) = A*n - n^2
    lakeA: 24, boatCost: 4, license: 0,
    // 2. Monopolio vs Competencia P = a - bQ
    aMono: 90, bMono: 2, mcMono: 10,
    // 3. Lorenz y Gini
    giniExp: 2.4, redistrib: 25,
    // 4. PIB Nominal vs Real (Base 2025: Pm0=2, Qm0=100, Pl0=5, Ql0=40)
    pm: 3.0, qm: 110, pl: 6.0, ql: 50,
    // 5. INPC vs Deflactor & Fisher
    dImp: 18, dCap: 8, wNom: 10800, iRate: 10, piRate: 6,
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
    switcherEl.innerHTML = EXAM_SIMS.map(
      (s) =>
        `<button type="button" data-sim="${s.id}" class="${s.id === activeSim ? 'is-on' : ''}" style="--chip-c:${s.color}"><span class="chip-bar" style="background:${s.color}"></span>${s.label}</button>`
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

  // 1. RECURSOS COMUNES F(n) = A*n - n^2 (60 FPS)
  function renderComunes() {
    controlsEl.innerHTML =
      sliderHtml('cm-a', 'Productividad del lago (A en F(n) = An − n²)', 16, 32, 2, st.lakeA, `${st.lakeA}`) +
      sliderHtml('cm-c', 'Costo por lancha ($ miles)', 2, 12, 1, st.boatCost, `$${st.boatCost}`) +
      sliderHtml('cm-t', 'Licencia anual por lancha ($ miles)', 0, 16, 1, st.license, `$${st.license}`) +
      `<p class="ctrl-hint" style="margin-top:12px">Basado en el Problema 5(c)–(d) de tu Tarea CIDE: con acceso libre entra mientras \\(\\mathrm{IMe}(n) = c + \\tau\\). El óptimo social ocurre donde \\(\\mathrm{IMg}(n) = A - 2n = c\\).</p>`;

    const calc = () => {
      const IMe = (n) => Math.max(0, st.lakeA - n);
      const IMg = (n) => Math.max(0, st.lakeA - 2 * n);
      const cEff = st.boatCost + st.license;
      const nFree = Math.max(0, st.lakeA - cEff);
      const nOpt = Math.max(0, (st.lakeA - st.boatCost) / 2);
      const tauOpt = Math.max(0, (st.lakeA - st.boatCost) / 2);
      const gainFree = (st.lakeA - st.boatCost) * nFree - nFree * nFree;
      const gainOpt = (st.lakeA - st.boatCost) * nOpt - nOpt * nOpt;
      const rev = st.license * nFree;
      return { IMe, IMg, cEff, nFree, nOpt, tauOpt, gainFree, gainOpt, rev };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, 34, 34);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      const maxIMg = Math.min(32, st.lakeA / 2);
      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(34)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(34)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(34)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Número de lanchas (n)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(34) - 8}" fill="var(--lab-muted)" font-size="12">Pesca por lancha / Costo ($k)</text>

        <path id="cm-ime" d="${buildPathD(vp, m.IMe, 0, st.lakeA)}" fill="none" stroke="#38bdf8" stroke-width="2.9" stroke-linecap="round"/>
        <text id="cm-l-ime" x="${vp.toX(st.lakeA - 2)}" y="${vp.toY(3)}" fill="#38bdf8" font-size="12" font-weight="700">IMe = A − n</text>

        <path id="cm-img" d="${buildPathD(vp, m.IMg, 0, maxIMg)}" fill="none" stroke="#34d399" stroke-width="2.9" stroke-linecap="round"/>
        <text id="cm-l-img" x="${vp.toX(maxIMg) + 6}" y="${vp.toY(2)}" fill="#34d399" font-size="12" font-weight="700">IMg = A − 2n</text>

        <line id="cm-cost" x1="${vp.toX(0)}" y1="${vp.toY(m.cEff)}" x2="${vp.toX(32)}" y2="${vp.toY(m.cEff)}" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="6 4"/>
        <text id="cm-l-cost" x="${vp.toX(32)}" y="${vp.toY(m.cEff) - 8}" text-anchor="end" fill="#fbbf24" font-size="11.5" font-weight="700">Costo privado c + τ = $${m.cEff}</text>

        <line id="cm-lopt" x1="${vp.toX(m.nOpt)}" y1="${vp.toY(0)}" x2="${vp.toX(m.nOpt)}" y2="${vp.toY(st.boatCost)}" stroke="#34d399" stroke-width="1.8" stroke-dasharray="4 4"/>
        <g id="cm-p-opt" style="transform-origin:${vp.toX(m.nOpt)}px ${vp.toY(st.boatCost)}px">
          <circle cx="${vp.toX(m.nOpt)}" cy="${vp.toY(st.boatCost)}" r="10" fill="rgba(52,211,153,0.22)"/>
          <circle cx="${vp.toX(m.nOpt)}" cy="${vp.toY(st.boatCost)}" r="5" fill="#34d399"/>
        </g>

        <g id="cm-p-free" style="transform-origin:${vp.toX(m.nFree)}px ${vp.toY(m.cEff)}px">
          <circle cx="${vp.toX(m.nFree)}" cy="${vp.toY(m.cEff)}" r="11" fill="rgba(251,113,133,0.24)"/>
          <circle cx="${vp.toX(m.nFree)}" cy="${vp.toY(m.cEff)}" r="5.5" fill="#fb7185" stroke="var(--lab-ink)" stroke-width="1.4"/>
        </g>
        <text id="cm-l-eq" x="${vp.toX(m.nFree) + 8}" y="${vp.toY(m.cEff) - 10}" fill="#fb7185" font-size="12" font-weight="700">n = ${fmt(m.nFree, 1)}</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Lanchas activas (con τ = $${st.license})</span><strong class="lab-kpi-value">${fmt(m.nFree, 1)}</strong><span class="kpi-sub">Óptimo social n*: ${fmt(m.nOpt, 1)}</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">Ganancia social neta</span><strong class="lab-kpi-value">$${fmt(m.gainFree, 1)}k</strong><span class="kpi-sub">Máxima posible (n*): $${fmt(m.gainOpt, 1)}k</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Licencia óptima τ*</span><strong class="lab-kpi-value">$${fmt(m.tauOpt, 1)}k</strong><span class="kpi-sub">Recaudación actual: $${fmt(m.rev, 1)}k</span></div>
          <div class="kpi-tile" style="--tile-c:#38bdf8"><span class="kpi-label">Estado del recurso</span><strong class="lab-kpi-value" style="font-size:17px">${Math.abs(m.nFree - m.nOpt) < 0.6 ? 'Óptimo alcanzado' : m.nFree > m.nOpt ? 'Sobreexplotado' : 'Subutilizado'}</strong><span class="kpi-sub">IMe > IMg por externalidad</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'IMe (Cian)', title: 'Ingreso Medio por lancha (A − n)', body: 'Con acceso libre cada pescador evalúa el producto medio del lago, ignorando el daño marginal sobre las demás lanchas.', formula: '\\(\\mathrm{IMe}(n) = \\frac{F(n)}{n} = A - n\\)' },
      { start: 2.3, shortTitle: 'IMg (Esmeralda)', title: 'Producto Marginal Social (A − 2n)', body: 'La última lancha reduce la captura de todas las anteriores: el beneficio marginal social cae el doble de rápido.', formula: '\\(\\mathrm{IMg}(n) = A - 2n\\)' },
      { start: 4.8, shortTitle: 'Costo + Licencia', title: 'Costo privado c y licencia pigouviana τ', body: 'Sin licencia (τ=0) entran demasiadas lanchas hasta que la renta se disipa a cero. Fijar τ* = IMg vs IMe corrige el exceso.', formula: '\\(\\tau^* = \\mathrm{IMe}(n^*) - c\\)' },
      { start: 7.4, shortTitle: 'Equilibrio', title: 'Comparación Acceso Libre vs. Óptimo n*', body: 'Desliza la licencia τ hasta que el punto coral alcance la vertical esmeralda n* y observa subir la ganancia neta.', formula: '\\(n_{\\text{libre}} = A - c,\\quad n^* = \\frac{A-c}{2}\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 9.8,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-examen-intensivo',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 9.8 : t;
        animateStroke(svgEl.querySelector('#cm-ime'), windowProgress(tm, 0, 2.1));
        fadeLabel(svgEl.querySelector('#cm-l-ime'), windowProgress(tm, 1.2, 2.2));
        animateStroke(svgEl.querySelector('#cm-img'), windowProgress(tm, 2.3, 4.5));
        fadeLabel(svgEl.querySelector('#cm-l-img'), windowProgress(tm, 3.6, 4.6));
        animateLineDraw(svgEl.querySelector('#cm-cost'), windowProgress(tm, 4.8, 7.0));
        fadeLabel(svgEl.querySelector('#cm-l-cost'), windowProgress(tm, 6.0, 7.1));
        animateLineDraw(svgEl.querySelector('#cm-lopt'), windowProgress(tm, 7.2, 8.4));
        popPoint(svgEl.querySelector('#cm-p-opt'), windowProgress(tm, 7.5, 8.7));
        popPoint(svgEl.querySelector('#cm-p-free'), windowProgress(tm, 8.0, 9.2));
        fadeLabel(svgEl.querySelector('#cm-l-eq'), windowProgress(tm, 8.5, 9.5));
      },
    });

    [['cm-a', 'lakeA', (x) => `${x}`], ['cm-c', 'boatCost', (x) => `$${x}`], ['cm-t', 'license', (x) => `$${x}`]].forEach(([id, k, fn]) => {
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

  // 2. MONOPOLIO VS COMPETENCIA (60 FPS)
  function renderEmpresaMono() {
    controlsEl.innerHTML =
      sliderHtml('em-a', 'Disposición máxima a pagar (a en P = a − bQ)', 60, 120, 5, st.aMono, `$${st.aMono}`) +
      sliderHtml('em-b', 'Pendiente de demanda (b)', 1, 3, 0.5, st.bMono, `${st.bMono}`) +
      sliderHtml('em-mc', 'Costo Marginal constante (CMg)', 5, 45, 5, st.mcMono, `$${st.mcMono}`) +
      `<p class="ctrl-hint" style="margin-top:12px">Caso exacto del Problema 3 (Autobuses, Tarea 5): \\(P = 90 - 2Q, CMg = 10\\). Observa que \\(IMg = a - 2bQ\\) corta en la mitad de \\(Q_c\\) y verifica la regla del margen de Lerner.</p>`;

    const calc = () => {
      const D = (q) => Math.max(0, st.aMono - st.bMono * q);
      const IMg = (q) => Math.max(0, st.aMono - 2 * st.bMono * q);
      const qComp = Math.max(1, (st.aMono - st.mcMono) / st.bMono);
      const qMono = qComp / 2;
      const pMono = D(qMono);
      const pie = 0.5 * (pMono - st.mcMono) * (qComp - qMono);
      const ecMono = 0.5 * (st.aMono - pMono) * qMono;
      const profitGross = (pMono - st.mcMono) * qMono;
      const lerner = pMono > 0 ? (pMono - st.mcMono) / pMono : 0;
      const elastAbs = pMono / (st.bMono * qMono);
      return { D, IMg, qComp, qMono, pMono, pie, ecMono, profitGross, lerner, elastAbs };
    };
    let m = calc();

    function drawSvg() {
      const qMax = Math.max(45, st.aMono / st.bMono + 6);
      const vp = createViewport(760, 420, { top: 30, right: 38, bottom: 48, left: 58 }, qMax, st.aMono + 12);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      const piePts = `${vp.toX(m.qMono)},${vp.toY(m.pMono)} ${vp.toX(m.qComp)},${vp.toY(st.mcMono)} ${vp.toX(m.qMono)},${vp.toY(st.mcMono)}`;
      const ecPts = `${vp.toX(0)},${vp.toY(st.aMono)} ${vp.toX(m.qMono)},${vp.toY(m.pMono)} ${vp.toX(0)},${vp.toY(m.pMono)}`;

      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(qMax)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(st.aMono + 12)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(qMax)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">Cantidad (Q)</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(st.aMono + 12) - 8}" fill="var(--lab-muted)" font-size="12">Precio y Costos ($)</text>

        <polygon id="em-ec" data-op="0.18" points="${ecPts}" fill="#38bdf8"/>
        <rect id="em-prof" data-op="0.20" x="${vp.toX(0)}" y="${vp.toY(m.pMono)}" width="${Math.max(2, vp.toX(m.qMono) - vp.toX(0))}" height="${Math.max(2, vp.toY(st.mcMono) - vp.toY(m.pMono))}" fill="#a78bfa"/>
        <polygon id="em-pie" data-op="0.30" points="${piePts}" fill="#fb7185"/>

        <path id="em-d" d="${buildPathD(vp, m.D, 0, st.aMono / st.bMono)}" fill="none" stroke="#38bdf8" stroke-width="2.8" stroke-linecap="round"/>
        <text id="em-l-d" x="${vp.toX((st.aMono / st.bMono) * 0.86)}" y="${vp.toY(m.D((st.aMono / st.bMono) * 0.86)) - 8}" fill="#38bdf8" font-size="12" font-weight="700">Demanda</text>

        <path id="em-img" d="${buildPathD(vp, m.IMg, 0, st.aMono / (2 * st.bMono))}" fill="none" stroke="#a78bfa" stroke-width="2.6" stroke-dasharray="6 4"/>
        <text id="em-l-img" x="${vp.toX(m.qMono * 0.68)}" y="${vp.toY(m.IMg(m.qMono * 0.68)) + 16}" fill="#a78bfa" font-size="12" font-weight="700">IMg</text>

        <line id="em-mc-l" x1="${vp.toX(0)}" y1="${vp.toY(st.mcMono)}" x2="${vp.toX(qMax * 0.94)}" y2="${vp.toY(st.mcMono)}" stroke="#fbbf24" stroke-width="2.8" stroke-linecap="round"/>
        <text id="em-l-mc" x="${vp.toX(qMax * 0.94)}" y="${vp.toY(st.mcMono) - 8}" text-anchor="end" fill="#fbbf24" font-size="12" font-weight="700">CMg = $${st.mcMono}</text>

        <line id="em-dash" x1="${vp.toX(m.qMono)}" y1="${vp.toY(0)}" x2="${vp.toX(m.qMono)}" y2="${vp.toY(m.pMono)}" stroke="var(--lab-muted)" stroke-dasharray="4 4"/>
        <g id="em-p-c" style="transform-origin:${vp.toX(m.qComp)}px ${vp.toY(st.mcMono)}px">
          <circle cx="${vp.toX(m.qComp)}" cy="${vp.toY(st.mcMono)}" r="5" fill="#fbbf24"/>
        </g>
        <g id="em-p-m" style="transform-origin:${vp.toX(m.qMono)}px ${vp.toY(m.pMono)}px">
          <circle cx="${vp.toX(m.qMono)}" cy="${vp.toY(m.pMono)}" r="11" fill="rgba(167,139,250,0.26)"/>
          <circle cx="${vp.toX(m.qMono)}" cy="${vp.toY(m.pMono)}" r="5.5" fill="#a78bfa" stroke="var(--lab-ink)" stroke-width="1.5"/>
        </g>
        <text id="em-l-m" x="${vp.toX(m.qMono) + 8}" y="${vp.toY(m.pMono) - 10}" fill="#a78bfa" font-size="12" font-weight="700">(Qₘ=${fmt(m.qMono, 1)}, Pₘ=$${fmt(m.pMono, 1)})</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#a78bfa"><span class="kpi-label">Monopolio (Qₘ, Pₘ)</span><strong class="lab-kpi-value">${fmt(m.qMono, 1)} u · $${fmt(m.pMono, 1)}</strong><span class="kpi-sub">Competencia: ${fmt(m.qComp, 1)} u · $${st.mcMono}</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Pérdida Irrecuperable (PIE)</span><strong class="lab-kpi-value">$${fmt(m.pie, 0)}</strong><span class="kpi-sub">½ · (Pₘ − CMg) · (Qc − Qm)</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Margen de Lerner (1/|εd|)</span><strong class="lab-kpi-value">${fmt(m.lerner * 100, 1)}%</strong><span class="kpi-sub">|εd| en Qₘ = ${fmt(m.elastAbs, 2)}</span></div>
          <div class="kpi-tile" style="--tile-c:#38bdf8"><span class="kpi-label">EC Monopolio / IT − CV</span><strong class="lab-kpi-value">$${fmt(m.ecMono, 0)} / $${fmt(m.profitGross, 0)}</strong><span class="kpi-sub">Recuerda restar CF si lo hay</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Demanda & IMg', title: 'Ingreso Marginal con doble pendiente', body: 'Para vender una unidad adicional el monopolista baja el precio a todas las anteriores, por eso \\(IMg < P\\).', formula: '\\(IMg = a - 2bQ\\)' },
      { start: 2.4, shortTitle: 'CMg y Qₘ', title: 'Regla de oro del monopolio: IMg = CMg', body: 'El monopolista elige la cantidad \\(Q_m\\) donde \\(IMg = CMg\\), pero sube a leer el precio sobre la Demanda.', formula: '\\(IMg(Q_m) = CMg\\)' },
      { start: 5.0, shortTitle: 'Equilibrio (Qm, Pm)', title: 'Precio Pm y Beneficio vs. Excedente', body: 'Cobra \\(P_m > CMg\\) dejando el rectángulo violeta de margen bruto y reduciendo el excedente del consumidor (azul).', formula: '\\(\\frac{P_m - CMg}{P_m} = \\frac{1}{|\\varepsilon_d|}\\)' },
      { start: 7.5, shortTitle: 'PIE (Coral)', title: 'Pérdida Irrecuperable de Eficiencia', body: 'Quedan sin realizarse unidades entre \\(Q_m\\) y \\(Q_c\\) donde los compradores valoraban el bien por encima del costo marginal.', formula: '\\(\\mathrm{PIE} = \\tfrac{1}{2}(P_m - CMg)(Q_c - Q_m)\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 10.0,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-examen-intensivo',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 10.0 : t;
        animateStroke(svgEl.querySelector('#em-d'), windowProgress(tm, 0, 2.0));
        fadeLabel(svgEl.querySelector('#em-l-d'), windowProgress(tm, 1.0, 2.1));
        animateStroke(svgEl.querySelector('#em-img'), windowProgress(tm, 0.8, 2.6));
        fadeLabel(svgEl.querySelector('#em-l-img'), windowProgress(tm, 1.8, 2.7));
        animateLineDraw(svgEl.querySelector('#em-mc-l'), windowProgress(tm, 2.4, 4.4));
        fadeLabel(svgEl.querySelector('#em-l-mc'), windowProgress(tm, 3.4, 4.5));
        animateLineDraw(svgEl.querySelector('#em-dash'), windowProgress(tm, 4.6, 5.6));
        popPoint(svgEl.querySelector('#em-p-m'), windowProgress(tm, 5.0, 6.4));
        popPoint(svgEl.querySelector('#em-p-c'), windowProgress(tm, 5.2, 6.5));
        fadeLabel(svgEl.querySelector('#em-l-m'), windowProgress(tm, 5.8, 6.8));
        animateBar(svgEl.querySelector('#em-ec'), windowProgress(tm, 6.0, 7.6));
        animateBar(svgEl.querySelector('#em-prof'), windowProgress(tm, 6.5, 8.0));
        animateBar(svgEl.querySelector('#em-pie'), windowProgress(tm, 7.5, 9.4));
      },
    });

    [['em-a', 'aMono', (x) => `$${x}`], ['em-b', 'bMono', (x) => `${x}`], ['em-mc', 'mcMono', (x) => `$${x}`]].forEach(([id, k, fn]) => {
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

  // 3. CURVA DE LORENZ Y COEFICIENTE DE GINI (60 FPS)
  function renderLorenz() {
    controlsEl.innerHTML =
      sliderHtml('lz-exp', 'Desigualdad de mercado (exponente α)', 1.2, 4.0, 0.1, st.giniExp, `${st.giniExp.toFixed(1)}`) +
      sliderHtml('lz-red', 'Redistribución fiscal progresiva (%)', 0, 60, 5, st.redistrib, `${st.redistrib}%`) +
      `<p class="ctrl-hint" style="margin-top:12px">Cuando la curva de Lorenz \\(L(p) = p^\\alpha\\) se aleja de la diagonal de 45°, crece el área \\(A\\) y sube \\(G = \\frac{\\alpha - 1}{\\alpha + 1}\\). Compara Gini de mercado vs. Gini disponible tras impuestos/transferencias (Lustig &amp; Esquivel).</p>`;

    const calc = () => {
      const gPre = (st.giniExp - 1) / (st.giniExp + 1);
      const effAlpha = 1 + (st.giniExp - 1) * (1 - st.redistrib / 100);
      const gPost = (effAlpha - 1) / (effAlpha + 1);
      const bot20Post = Math.pow(0.2, effAlpha) * 100;
      const top20Post = (1 - Math.pow(0.8, effAlpha)) * 100;
      return { gPre, effAlpha, gPost, bot20Post, top20Post };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 30, right: 44, bottom: 48, left: 60 }, 100, 100);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      const lPreFn = (x) => 100 * Math.pow(x / 100, st.giniExp);
      const lPostFn = (x) => 100 * Math.pow(x / 100, m.effAlpha);
      const areaPts = [];
      for (let x = 0; x <= 100; x += 4) areaPts.push(`${vp.toX(x)},${vp.toY(lPostFn(x))}`);
      for (let x = 100; x >= 0; x -= 4) areaPts.push(`${vp.toX(x)},${vp.toY(x)}`);

      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(100)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(100)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(100)}" y="${vp.toY(0) + 32}" text-anchor="end" fill="var(--lab-muted)" font-size="12">% acumulado de hogares</text>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(100) - 8}" fill="var(--lab-muted)" font-size="12">% acumulado del ingreso</text>

        <polygon id="lz-area" data-op="0.22" points="${areaPts.join(' ')}" fill="#f472b6"/>
        <line id="lz-diag" x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(100)}" y2="${vp.toY(100)}" stroke="var(--lab-muted)" stroke-width="1.9" stroke-dasharray="6 5"/>
        <text id="lz-l-diag" x="${vp.toX(48)}" y="${vp.toY(53)}" fill="var(--lab-muted)" font-size="11.5" font-weight="600">Igualdad perfecta (45°)</text>

        <path id="lz-pre" d="${buildPathD(vp, lPreFn, 0, 100)}" fill="none" stroke="#fbbf24" stroke-width="2.4" stroke-dasharray="5 4"/>
        <path id="lz-post" d="${buildPathD(vp, lPostFn, 0, 100)}" fill="none" stroke="#f472b6" stroke-width="3.2" stroke-linecap="round"/>

        <text id="lz-l-pre" x="${vp.toX(72)}" y="${vp.toY(lPreFn(72)) + 16}" fill="#fbbf24" font-size="12" font-weight="700">Pre-fiscal (G = ${m.gPre.toFixed(2)})</text>
        <text id="lz-l-post" x="${vp.toX(60)}" y="${vp.toY(lPostFn(60)) - 10}" text-anchor="end" fill="#f472b6" font-size="12.5" font-weight="700">Post-fiscal (G = ${m.gPost.toFixed(2)})</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Gini de Mercado (pre-fiscal)</span><strong class="lab-kpi-value">${m.gPre.toFixed(3)}</strong><span class="kpi-sub">0 = igualdad · 1 = concentración total</span></div>
          <div class="kpi-tile" style="--tile-c:#f472b6"><span class="kpi-label">Gini Disponible (post-fiscal)</span><strong class="lab-kpi-value">${m.gPost.toFixed(3)}</strong><span class="kpi-sub">México ~0.43 · OCDE ~0.31</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">Participación 20% más pobre</span><strong class="lab-kpi-value">${m.bot20Post.toFixed(1)}%</strong><span class="kpi-sub">Del ingreso total tras política</span></div>
          <div class="kpi-tile" style="--tile-c:#a78bfa"><span class="kpi-label">Participación 20% más rico</span><strong class="lab-kpi-value">${m.top20Post.toFixed(1)}%</strong><span class="kpi-sub">Ratio 20% rico / 20% pobre: ${(m.top20Post / Math.max(0.2, m.bot20Post)).toFixed(1)}×</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Línea 45°', title: 'Igualdad perfecta de ingresos', body: 'Si todos ganaran exactamente lo mismo, el X% de los hogares acumularía exactamente el X% del ingreso.', formula: '\\(G = 0\\)' },
      { start: 2.3, shortTitle: 'Lorenz Pre', title: 'Distribución primaria de mercado', body: 'La curva amarilla muestra el ingreso antes de impuestos y transferencias sociales.', formula: '\\(G = \\frac{A}{A + B} = 2A\\)' },
      { start: 4.9, shortTitle: 'Lorenz Post', title: 'Efecto redistributivo de impuestos y gasto', body: 'Impuestos progresivos y transferencias focalizadas acercan la curva rosa hacia la diagonal de 45°.', formula: '\\(\\Delta G = G_{\\text{pre}} - G_{\\text{post}}\\)' },
      { start: 7.4, shortTitle: 'Área A (Rosa)', title: 'Interpretación del área de desigualdad', body: 'Mide cuánto se desvía la distribución disponible de la igualdad perfecta (México ~0.43 vs. OCDE ~0.31).', formula: '\\(G \\in [0, 1]\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 9.6,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-examen-intensivo',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 9.6 : t;
        animateLineDraw(svgEl.querySelector('#lz-diag'), windowProgress(tm, 0, 2.0));
        fadeLabel(svgEl.querySelector('#lz-l-diag'), windowProgress(tm, 1.0, 2.1));
        animateStroke(svgEl.querySelector('#lz-pre'), windowProgress(tm, 2.3, 4.6));
        fadeLabel(svgEl.querySelector('#lz-l-pre'), windowProgress(tm, 3.6, 4.7));
        animateStroke(svgEl.querySelector('#lz-post'), windowProgress(tm, 4.9, 7.2));
        fadeLabel(svgEl.querySelector('#lz-l-post'), windowProgress(tm, 6.2, 7.3));
        animateBar(svgEl.querySelector('#lz-area'), windowProgress(tm, 7.4, 9.2));
      },
    });

    [['lz-exp', 'giniExp', (x) => `${x.toFixed(1)}`], ['lz-red', 'redistrib', (x) => `${x}%`]].forEach(([id, k, fn]) => {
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

  // 4. PIB NOMINAL, REAL Y DEFLACTOR (60 FPS)
  function renderPibDeflactor() {
    controlsEl.innerHTML =
      sliderHtml('ex-pm', 'Precio Manzanas año t (Base 2025 = $2)', 1, 6, 0.5, st.pm, `$${st.pm.toFixed(1)}`) +
      sliderHtml('ex-qm', 'Cantidad Manzanas año t (Base = 100)', 60, 160, 5, st.qm, `${st.qm} u`) +
      sliderHtml('ex-pl', 'Precio Lápices año t (Base 2025 = $5)', 3, 10, 0.5, st.pl, `$${st.pl.toFixed(1)}`) +
      sliderHtml('ex-ql', 'Cantidad Lápices año t (Base = 40)', 20, 80, 5, st.ql, `${st.ql} u`) +
      `<p class="ctrl-hint" style="margin-top:12px">Economía base (2025): \\(\\mathrm{PIB}_{2025} = 2(100) + 5(40) = \\$400\\). El <strong>PIB Real</strong> fija precios de 2025 ($2 y $5); el Deflactor mide el salto en precios respecto a la base.</p>`;

    const calc = () => {
      const basePib = 400;
      const pibReal = 2 * st.qm + 5 * st.ql;
      const pibNom = st.pm * st.qm + st.pl * st.ql;
      const deflator = pibReal > 0 ? (100 * pibNom) / pibReal : 100;
      const realGrowth = ((pibReal - basePib) / basePib) * 100;
      const defInf = deflator - 100;
      return { basePib, pibReal, pibNom, deflator, realGrowth, defInf };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 34, right: 40, bottom: 50, left: 60 }, 100, 1450);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      const barW = vp.toX(18) - vp.toX(0);
      const yB = Math.min(1400, m.basePib);
      const yR = Math.min(1400, m.pibReal);
      const yN = Math.min(1400, m.pibNom);

      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(100)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(1450)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(0) + 8}" y="${vp.toY(1450) - 8}" fill="var(--lab-muted)" font-size="12">Producción agregada ($)</text>

        <line id="pb-ref" x1="${vp.toX(0)}" y1="${vp.toY(yB)}" x2="${vp.toX(96)}" y2="${vp.toY(yB)}" stroke="var(--lab-muted)" stroke-width="1.5" stroke-dasharray="5 5"/>
        <rect id="pb-b-base" data-op="0.72" x="${vp.toX(12)}" y="${vp.toY(yB)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(yB))}" rx="10" fill="var(--lab-muted)"/>
        <text id="pb-l-base" x="${vp.toX(21)}" y="${vp.toY(yB) - 10}" text-anchor="middle" fill="var(--lab-ink)" font-size="12.5" font-weight="700">$${fmt(m.basePib, 0)}</text>

        <rect id="pb-b-real" data-op="0.90" x="${vp.toX(41)}" y="${vp.toY(yR)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(yR))}" rx="10" fill="#34d399"/>
        <text id="pb-l-real" x="${vp.toX(50)}" y="${vp.toY(yR) - 10}" text-anchor="middle" fill="#34d399" font-size="13" font-weight="700">$${fmt(m.pibReal, 0)}</text>

        <rect id="pb-b-nom" data-op="0.90" x="${vp.toX(70)}" y="${vp.toY(yN)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(yN))}" rx="10" fill="#22d3ee"/>
        <text id="pb-l-nom" x="${vp.toX(79)}" y="${vp.toY(yN) - 10}" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="700">$${fmt(m.pibNom, 0)}</text>

        <line id="pb-gap" x1="${vp.toX(60)}" y1="${vp.toY(yR)}" x2="${vp.toX(69)}" y2="${vp.toY(yN)}" stroke="#fbbf24" stroke-width="2.6" stroke-dasharray="4 3"/>
        <text id="pb-l-gap" x="${vp.toX(64.5)}" y="${vp.toY(Math.max(yR, yN)) - 26}" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Deflactor = ${fmt(m.deflator, 1)}</text>

        <text x="${vp.toX(21)}" y="${vp.toY(0) + 22}" text-anchor="middle" fill="var(--lab-muted)" font-size="11.5">Año Base (2025)</text>
        <text x="${vp.toX(50)}" y="${vp.toY(0) + 22}" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="600">PIB Real (P₀ · Qₜ)</text>
        <text x="${vp.toX(79)}" y="${vp.toY(0) + 22}" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="600">PIB Nominal (Pₜ · Qₜ)</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#22d3ee"><span class="kpi-label">PIB Nominal (Pₜ · Qₜ)</span><strong class="lab-kpi-value">$${fmt(m.pibNom, 0)}</strong><span class="kpi-sub">Precios corrientes</span></div>
          <div class="kpi-tile" style="--tile-c:#34d399"><span class="kpi-label">PIB Real (P₂₀₂₅ · Qₜ)</span><strong class="lab-kpi-value">$${fmt(m.pibReal, 0)}</strong><span class="kpi-sub">Crecimiento real: ${m.realGrowth >= 0 ? '+' : ''}${fmt(m.realGrowth, 1)}%</span></div>
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">Deflactor del PIB (Dₜ)</span><strong class="lab-kpi-value">${fmt(m.deflator, 1)}</strong><span class="kpi-sub">100 · (PIB_N / PIB_R)</span></div>
          <div class="kpi-tile" style="--tile-c:#fb7185"><span class="kpi-label">Inflación acumulada</span><strong class="lab-kpi-value">${m.defInf >= 0 ? '+' : ''}${fmt(m.defInf, 1)}%</strong><span class="kpi-sub">Respecto al año base 2025</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'Base 2025', title: 'Año Base: Nominal = Real ($400)', body: 'En el año base el Deflactor siempre vale 100.', formula: '\\(D_{2025} = 100\\)' },
      { start: 2.3, shortTitle: 'PIB Real', title: 'Aísla cantidades producidas', body: 'Multiplica cantidades del año t por precios congelados de 2025.', formula: '\\(\\mathrm{PIB}_R = \\sum P_0 Q_t\\)' },
      { start: 4.9, shortTitle: 'PIB Nominal', title: 'Valor corriente (precios × cantidades)', body: 'Puede crecer solo por inflación sin producir más bienes.', formula: '\\(\\mathrm{PIB}_N = \\sum P_t Q_t\\)' },
      { start: 7.4, shortTitle: 'Deflactor', title: 'Índice implícito de precios internos', body: 'Separa el efecto de precios respecto al año base.', formula: '\\(D_t = 100 \\cdot \\frac{\\mathrm{PIB}_N}{\\mathrm{PIB}_R}\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 9.8,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-examen-intensivo',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 9.8 : t;
        animateLineDraw(svgEl.querySelector('#pb-ref'), windowProgress(tm, 0, 1.5));
        animateBar(svgEl.querySelector('#pb-b-base'), windowProgress(tm, 0.2, 2.0));
        fadeLabel(svgEl.querySelector('#pb-l-base'), windowProgress(tm, 1.2, 2.2));
        animateBar(svgEl.querySelector('#pb-b-real'), windowProgress(tm, 2.3, 4.6));
        fadeLabel(svgEl.querySelector('#pb-l-real'), windowProgress(tm, 3.6, 4.8));
        animateBar(svgEl.querySelector('#pb-b-nom'), windowProgress(tm, 4.9, 7.1));
        fadeLabel(svgEl.querySelector('#pb-l-nom'), windowProgress(tm, 6.1, 7.3));
        animateLineDraw(svgEl.querySelector('#pb-gap'), windowProgress(tm, 7.4, 9.0));
        fadeLabel(svgEl.querySelector('#pb-l-gap'), windowProgress(tm, 8.1, 9.5));
      },
    });

    [['ex-pm', 'pm', (x) => `$${x.toFixed(1)}`], ['ex-qm', 'qm', (x) => `${x} u`], ['ex-pl', 'pl', (x) => `$${x.toFixed(1)}`], ['ex-ql', 'ql', (x) => `${x} u`]].forEach(([id, k, fn]) => {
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

  // 5. INPC VS DEFLACTOR, SALARIO REAL Y FISHER (60 FPS)
  function renderInpcFisher() {
    controlsEl.innerHTML =
      sliderHtml('if-imp', 'Δ Precio consumo IMPORTADO (afecta INPC, NO Deflactor)', -5, 45, 1, st.dImp, `${st.dImp >= 0 ? '+' : ''}${st.dImp}%`) +
      sliderHtml('if-cap', 'Δ Precio maquinaria NACIONAL (afecta Deflactor, NO INPC)', -5, 45, 1, st.dCap, `${st.dCap >= 0 ? '+' : ''}${st.dCap}%`) +
      sliderHtml('if-w', 'Salario nominal actual (Base = $10,000)', 8000, 14000, 100, st.wNom, `$${st.wNom.toLocaleString('es-MX')}`) +
      sliderHtml('if-i', 'Tasa nominal pactada (i %)', 1, 20, 0.5, st.iRate, `${st.iRate.toFixed(1)}%`) +
      sliderHtml('if-pi', 'Inflación general INPC (π %)', 0, 20, 0.5, st.piRate, `${st.piRate.toFixed(1)}%`) +
      `<p class="ctrl-hint" style="margin-top:12px">Izquierda: contraste de cobertura entre INPC (canasta con importados) y Deflactor (maquinaria nacional). Derecha: tasa real exacta \\(r = \\frac{1+i}{1+\\pi}-1\\) y salario real deflactado.</p>`;

    const calc = () => {
      const inpcCover = 100 + 0.45 * st.dImp + 5;
      const defCover = 100 + 0.45 * st.dCap + 5;
      const inpcIdx = 100 + st.piRate;
      const wReal = st.wNom / (inpcIdx / 100);
      const rExact = ((1 + st.iRate / 100) / (1 + st.piRate / 100) - 1) * 100;
      const rApprox = st.iRate - st.piRate;
      return { inpcCover, defCover, inpcIdx, wReal, rExact, rApprox };
    };
    let m = calc();

    function drawSvg() {
      const vp = createViewport(760, 420, { top: 34, right: 32, bottom: 48, left: 58 }, 100, 155);
      svgEl.setAttribute('viewBox', '0 0 760 420');
      const barW = vp.toX(11) - vp.toX(0);
      const bInpc = Math.max(15, Math.min(142, m.inpcCover));
      const bDef = Math.max(15, Math.min(142, m.defCover));
      const zeroR = 38;
      const hR = Math.min(68, Math.abs(m.rExact) * 4.5);
      const rPos = m.rExact >= 0;
      const rY = rPos ? vp.toY(zeroR + hR) : vp.toY(zeroR);
      const rColor = rPos ? '#34d399' : '#fb7185';
      const wBar = Math.min(136, (m.wReal / 14000) * 124);

      svgEl.innerHTML = `
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(100)}" y2="${vp.toY(0)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <line x1="${vp.toX(0)}" y1="${vp.toY(0)}" x2="${vp.toX(0)}" y2="${vp.toY(155)}" stroke="var(--lab-border-strong)" stroke-width="1.5"/>
        <text x="${vp.toX(23)}" y="${vp.toY(150)}" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">Cobertura: INPC vs. Deflactor</text>
        <line x1="${vp.toX(4)}" y1="${vp.toY(100)}" x2="${vp.toX(44)}" y2="${vp.toY(100)}" stroke="var(--lab-muted)" stroke-dasharray="4 4"/>
        <rect id="if-b-inpc" data-op="0.90" x="${vp.toX(9)}" y="${vp.toY(bInpc)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(bInpc))}" rx="9" fill="#fbbf24"/>
        <text id="if-l-inpc" x="${vp.toX(14.5)}" y="${vp.toY(bInpc) - 8}" text-anchor="middle" fill="#fbbf24" font-size="12" font-weight="700">${fmt(m.inpcCover, 1)}</text>

        <rect id="if-b-def" data-op="0.90" x="${vp.toX(27)}" y="${vp.toY(bDef)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(bDef))}" rx="9" fill="#22d3ee"/>
        <text id="if-l-def" x="${vp.toX(32.5)}" y="${vp.toY(bDef) - 8}" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">${fmt(m.defCover, 1)}</text>

        <line id="if-div" x1="${vp.toX(50)}" y1="${vp.toY(6)}" x2="${vp.toX(50)}" y2="${vp.toY(148)}" stroke="var(--lab-border)" stroke-width="1.5" stroke-dasharray="5 5"/>

        <text x="${vp.toX(75)}" y="${vp.toY(150)}" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="700">Fisher r y Salario Real</text>
        <line x1="${vp.toX(54)}" y1="${vp.toY(zeroR)}" x2="${vp.toX(72)}" y2="${vp.toY(zeroR)}" stroke="var(--lab-border-strong)" stroke-width="1.4"/>
        <rect id="if-b-r" data-op="0.92" x="${vp.toX(57.5)}" y="${rY}" width="${barW}" height="${Math.max(4, Math.abs(vp.toY(zeroR) - vp.toY(zeroR + hR)))}" rx="9" fill="${rColor}"/>
        <text id="if-l-r" x="${vp.toX(63)}" y="${rPos ? rY - 8 : rY + Math.abs(vp.toY(zeroR) - vp.toY(zeroR + hR)) + 16}" text-anchor="middle" fill="${rColor}" font-size="12" font-weight="700">r: ${m.rExact >= 0 ? '+' : ''}${m.rExact.toFixed(2)}%</text>

        <rect id="if-b-wr" data-op="0.90" x="${vp.toX(78)}" y="${vp.toY(wBar)}" width="${barW}" height="${Math.max(4, vp.toY(0) - vp.toY(wBar))}" rx="9" fill="${m.wReal >= 10000 ? '#34d399' : '#fb7185'}"/>
        <text id="if-l-wr" x="${vp.toX(83.5)}" y="${vp.toY(wBar) - 8}" text-anchor="middle" fill="${m.wReal >= 10000 ? '#34d399' : '#fb7185'}" font-size="12" font-weight="700">$${fmt(m.wReal, 0)}</text>

        <text x="${vp.toX(14.5)}" y="${vp.toY(0) + 22}" text-anchor="middle" fill="#fbbf24" font-size="11.5">INPC</text>
        <text x="${vp.toX(32.5)}" y="${vp.toY(0) + 22}" text-anchor="middle" fill="#22d3ee" font-size="11.5">Deflactor</text>
        <text x="${vp.toX(63)}" y="${vp.toY(0) + 22}" text-anchor="middle" fill="var(--lab-muted)" font-size="11.5">Tasa real r</text>
        <text x="${vp.toX(83.5)}" y="${vp.toY(0) + 22}" text-anchor="middle" fill="var(--lab-muted)" font-size="11.5">Salario real</text>
      `;
    }

    function drawKpis() {
      kpisEl.innerHTML = `
        <div class="bento-kpis-row">
          <div class="kpi-tile" style="--tile-c:#fbbf24"><span class="kpi-label">INPC (sensible a importados)</span><strong class="lab-kpi-value">${fmt(m.inpcCover, 1)}</strong><span class="kpi-sub">vs. Deflactor: ${fmt(m.defCover, 1)}</span></div>
          <div class="kpi-tile" style="--tile-c:${m.rExact >= 0 ? '#34d399' : '#fb7185'}"><span class="kpi-label">Tasa real exacta Fisher (r)</span><strong class="lab-kpi-value">${m.rExact >= 0 ? '+' : ''}${fmt(m.rExact, 2)}%</strong><span class="kpi-sub">Aprox. i − π = ${m.rApprox >= 0 ? '+' : ''}${fmt(m.rApprox, 1)}%</span></div>
          <div class="kpi-tile" style="--tile-c:${m.wReal >= 10000 ? '#34d399' : '#fb7185'}"><span class="kpi-label">Salario real (base = $10,000)</span><strong class="lab-kpi-value">$${fmt(m.wReal, 0)}</strong><span class="kpi-sub">Con INPC = ${fmt(m.inpcIdx, 1)}</span></div>
          <div class="kpi-tile" style="--tile-c:#22d3ee"><span class="kpi-label">Efecto redistributivo</span><strong class="lab-kpi-value" style="font-size:17px">${m.rExact < 0 ? 'Gana deudor' : 'Gana acreedor'}</strong><span class="kpi-sub">Diferencia Fisher: ${fmt(Math.abs(m.rApprox - m.rExact), 2)} pp</span></div>
        </div>
      `;
    }

    drawSvg();
    drawKpis();

    const beats = [
      { start: 0, shortTitle: 'INPC (Importados)', title: 'Canasta de consumo familiar', body: 'Incluye consumo importado (como gasolina o trigo), por eso sube aunque no se produzca localmente.', formula: '\\(\\mathrm{INPC}_t = 100\\frac{\\sum P_t Q_0}{\\sum P_0 Q_0}\\)' },
      { start: 2.4, shortTitle: 'Deflactor (Capital)', title: 'Producción interna nueva', body: 'Capta maquinaria o tractores fabricados en el país, pero ignora bienes importados.', formula: '\\(D_t = 100\\frac{\\mathrm{PIB}_N}{\\mathrm{PIB}_R}\\)' },
      { start: 4.9, shortTitle: 'Fisher r', title: 'Ecuación exacta de Fisher', body: 'Cuando la inflación inesperada rebasa la tasa nominal \\(i\\), la tasa real es negativa y gana el deudor.', formula: '\\(r = \\frac{1+i}{1+\\pi} - 1\\)' },
      { start: 7.4, shortTitle: 'Salario Real', title: 'Deflactación e ilusión salarial', body: 'Si la nómina sube menos que el INPC, el salario real cae (Stantcheva Vídeo U4).', formula: '\\(W_{\\text{real}} = \\frac{W_{\\text{nom}}}{\\mathrm{INPC}/100}\\)' },
    ];

    currentPlayer = createManimPlayer({
      mountEl: playerEl,
      duration: 9.8,
      beats,
      autoPlayIntro: true,
      labSlug: 'superlab-examen-intensivo',
      onFrame(t, mode) {
        const tm = mode === 'simulator' ? 9.8 : t;
        animateBar(svgEl.querySelector('#if-b-inpc'), windowProgress(tm, 0, 2.1));
        fadeLabel(svgEl.querySelector('#if-l-inpc'), windowProgress(tm, 1.2, 2.2));
        animateBar(svgEl.querySelector('#if-b-def'), windowProgress(tm, 2.4, 4.5));
        fadeLabel(svgEl.querySelector('#if-l-def'), windowProgress(tm, 3.5, 4.6));
        animateLineDraw(svgEl.querySelector('#if-div'), windowProgress(tm, 4.6, 5.1));
        animateBar(svgEl.querySelector('#if-b-r'), windowProgress(tm, 4.9, 7.1));
        fadeLabel(svgEl.querySelector('#if-l-r'), windowProgress(tm, 6.0, 7.2));
        animateBar(svgEl.querySelector('#if-b-wr'), windowProgress(tm, 7.4, 9.4));
        fadeLabel(svgEl.querySelector('#if-l-wr'), windowProgress(tm, 8.3, 9.6));
      },
    });

    [['if-imp', 'dImp', (x) => `${x >= 0 ? '+' : ''}${x}%`], ['if-cap', 'dCap', (x) => `${x >= 0 ? '+' : ''}${x}%`], ['if-w', 'wNom', (x) => `$${x.toLocaleString('es-MX')}`], ['if-i', 'iRate', (x) => `${x.toFixed(1)}%`], ['if-pi', 'piRate', (x) => `${x.toFixed(1)}%`]].forEach(([id, k, fn]) => {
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
    if (activeSim === 'comunes') renderComunes();
    else if (activeSim === 'empresa-mono') renderEmpresaMono();
    else if (activeSim === 'lorenz') renderLorenz();
    else if (activeSim === 'pib-deflactor') renderPibDeflactor();
    else if (activeSim === 'inpc-fisher') renderInpcFisher();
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
