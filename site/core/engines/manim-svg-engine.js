/**
 * core/engines/manim-svg-engine.js
 * Motor 1: Geometria cartesiana exacta, integracion numerica, biseccion,
 * anti-colision de etiquetas y reproductor continuo a 60 FPS estilo 3Blue1Brown.
 */

import { safeRenderMath } from '../katex-safe.js';
import { trackEvent } from '../feedback-analytics.js';

export const easeOutCubic = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);

export const easeOutQuart = (t) => 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 4);

export const easeInOutCubic = (t) => {
  const x = Math.min(1, Math.max(0, t));
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const easeOutBack = (t) => {
  const x = Math.min(1, Math.max(0, t));
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export const windowProgress = (time, start, end) => {
  if (time <= start) return 0;
  if (time >= end) return 1;
  return (time - start) / (end - start);
};

export function createViewport(w, h, pad, xMax, yMax, xMin = 0, yMin = 0) {
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;
  return {
    w, h, pad, xMin, xMax, yMin, yMax, plotW, plotH,
    toX: (x) => pad.left + ((x - xMin) / (xMax - xMin)) * plotW,
    toY: (y) => pad.top + plotH - ((y - yMin) / (yMax - yMin)) * plotH,
    fromX: (px) => xMin + ((px - pad.left) / plotW) * (xMax - xMin),
    fromY: (py) => yMin + ((pad.top + plotH - py) / plotH) * (yMax - yMin),
  };
}

export function bisectRoot(fn, a, b, iterations = 50) {
  let lo = a;
  let hi = b;
  let fa = fn(lo);
  for (let i = 0; i < iterations; i++) {
    const mid = 0.5 * (lo + hi);
    const fm = fn(mid);
    if (fa * fm <= 0) {
      hi = mid;
    } else {
      lo = mid;
      fa = fm;
    }
  }
  return 0.5 * (lo + hi);
}

export function integrateTrap(fn, a, b, steps = 60) {
  if (b <= a) return 0;
  const dx = (b - a) / steps;
  let sum = 0;
  for (let i = 0; i < steps; i++) {
    sum += 0.5 * (fn(a + i * dx) + fn(a + (i + 1) * dx)) * dx;
  }
  return sum;
}

export function resolveLabelCollisions(items, minGap = 16) {
  const sorted = items.map((it) => ({ ...it })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].y - sorted[i - 1].y < minGap) {
      sorted[i].y = sorted[i - 1].y + minGap;
    }
  }
  return sorted;
}

export function buildPathD(vp, fn, x0, x1, steps = 80) {
  const pts = [];
  for (let i = 0; i <= steps; i++) {
    const x = x0 + ((x1 - x0) * i) / steps;
    const y = fn(x);
    if (Number.isFinite(y) && y >= vp.yMin - (vp.yMax - vp.yMin) * 0.04 && y <= vp.yMax * 1.04) {
      pts.push(`${vp.toX(x).toFixed(2)},${vp.toY(y).toFixed(2)}`);
    }
  }
  return pts.length > 1 ? `M ${pts[0]} L ${pts.slice(1).join(' L ')}` : '';
}

export function animateStroke(pathEl, p) {
  if (!pathEl) return;
  const clamped = Math.min(1, Math.max(0, p));
  const e = easeOutQuart(clamped);
  let len = Number(pathEl.dataset.len);
  if (!Number.isFinite(len) || len <= 0) {
    len = typeof pathEl.getTotalLength === 'function' ? pathEl.getTotalLength() : 650;
    pathEl.dataset.len = String(len);
  }
  const hasNativeDash = pathEl.getAttribute('stroke-dasharray');
  if (hasNativeDash) {
    // Preserve dashed appearance cleanly while revealing smoothly
    pathEl.style.opacity = clamped <= 0 ? '0' : (0.95 * e).toFixed(4);
    return;
  }
  pathEl.style.strokeDasharray = `${len}`;
  pathEl.style.strokeDashoffset = `${(len * (1 - e)).toFixed(2)}`;
  pathEl.style.opacity = clamped > 0.002 ? '1' : '0';
}

export function animateLineDraw(lineEl, p) {
  if (!lineEl) return;
  const clamped = Math.min(1, Math.max(0, p));
  if (lineEl.dataset.x2 == null) {
    lineEl.dataset.x1 = lineEl.getAttribute('x1') || '0';
    lineEl.dataset.y1 = lineEl.getAttribute('y1') || '0';
    lineEl.dataset.x2 = lineEl.getAttribute('x2') || '0';
    lineEl.dataset.y2 = lineEl.getAttribute('y2') || '0';
  }
  const x1 = parseFloat(lineEl.dataset.x1);
  const y1 = parseFloat(lineEl.dataset.y1);
  const x2 = parseFloat(lineEl.dataset.x2);
  const y2 = parseFloat(lineEl.dataset.y2);
  const e = easeOutQuart(clamped);
  lineEl.setAttribute('x2', (x1 + (x2 - x1) * e).toFixed(2));
  lineEl.setAttribute('y2', (y1 + (y2 - y1) * e).toFixed(2));
  lineEl.style.opacity = clamped > 0.002 ? '1' : '0';
}

export function animateBar(rectEl, p) {
  if (!rectEl) return;
  const clamped = Math.min(1, Math.max(0, p));
  if (rectEl.dataset.ty == null) {
    rectEl.dataset.ty = rectEl.getAttribute('y') || '0';
    rectEl.dataset.th = rectEl.getAttribute('height') || '0';
  }
  const ty = parseFloat(rectEl.dataset.ty);
  const th = parseFloat(rectEl.dataset.th);
  const baseY = ty + th;
  const e = easeOutQuart(clamped);
  const curH = th * e;
  rectEl.setAttribute('y', (baseY - curH).toFixed(2));
  rectEl.setAttribute('height', Math.max(0, curH).toFixed(2));
  rectEl.style.opacity = clamped > 0.002 ? (rectEl.dataset.op || '0.84') : '0';
}

export function popPoint(groupEl, p) {
  if (!groupEl) return;
  const clamped = Math.min(1, Math.max(0, p));
  const s = clamped <= 0 ? 0 : easeOutBack(clamped);
  groupEl.style.opacity = clamped > 0.002 ? '1' : '0';
  groupEl.style.transform = `scale(${s.toFixed(4)})`;
}

export function revealArea(el, p, maxOpacity = 0.22) {
  if (!el) return;
  const clamped = Math.min(1, Math.max(0, p));
  el.style.opacity = (maxOpacity * easeOutCubic(clamped)).toFixed(4);
}

export function fadeLabel(el, p) {
  if (!el) return;
  const clamped = Math.min(1, Math.max(0, p));
  const e = easeOutCubic(clamped);
  el.style.opacity = e.toFixed(4);
}

function fmtTime(sec) {
  const s = Math.max(0, Math.floor(sec));
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

/**
 * Crea un reproductor 60 FPS sincronizado con banda narrativa de 2 columnas
 * y transicion inmediata y fluida entre Animacion Guiada (3B1B) y Simulador Interactivo.
 */
export function createManimPlayer({
  mountEl,
  duration = 12,
  beats = [],
  onFrame,
  onModeChange,
  labSlug = 'lab',
  autoPlayIntro = false,
}) {
  let mode = 'guided'; // 'guided' | 'simulator'
  let time = duration;
  let playing = false;
  let speed = 1;
  let stopAt = null;
  let introMode = false;
  let rafId = null;
  let lastTs = null;
  let lastBeatIdx = -1;
  let destroyed = false;

  mountEl.innerHTML = `
    <div class="manim-toolbar">
      <button type="button" data-act="mode-guided" class="is-active">Animación 3B1B</button>
      <button type="button" data-act="mode-sim">Simulador libre</button>
      <button type="button" data-act="play">▶ Reproducir</button>
      <button type="button" data-act="restart" title="Reiniciar animación">↺</button>
      <input type="range" class="manim-scrubber" min="0" max="${duration}" step="0.02" value="${duration}" aria-label="Línea de tiempo">
      <span class="lab-num" data-el="clock" style="font-size:12px;color:var(--lab-muted)">${fmtTime(duration)} / ${fmtTime(duration)}</span>
      <button type="button" data-act="speed" title="Velocidad de reproducción">1x</button>
    </div>
    <div class="manim-beats" data-el="beats"></div>
    <div class="manim-band" data-el="band">
      <div>
        <div class="ed-mono" data-el="beat-kicker" style="font-family:var(--lab-font-display);font-size:12px;font-weight:600;color:var(--lab-accent)"></div>
        <div data-el="beat-title" style="font-family:var(--lab-font-display);font-weight:700;font-size:17px;letter-spacing:-0.022em;line-height:1.25;margin:5px 0 6px;color:var(--lab-ink)"></div>
        <div data-el="beat-body" style="font-size:14.5px;color:var(--lab-body, var(--lab-muted));line-height:1.62"></div>
      </div>
      <div class="manim-band-math">
        <div data-el="beat-formula" style="font-size:16px"></div>
        <div class="lab-num" data-el="beat-metric" style="font-size:13px;color:var(--lab-muted)"></div>
      </div>
    </div>
  `;

  const btnGuided = mountEl.querySelector('[data-act="mode-guided"]');
  const btnSim = mountEl.querySelector('[data-act="mode-sim"]');
  const btnPlay = mountEl.querySelector('[data-act="play"]');
  const btnRestart = mountEl.querySelector('[data-act="restart"]');
  const btnSpeed = mountEl.querySelector('[data-act="speed"]');
  const scrubber = mountEl.querySelector('.manim-scrubber');
  const clock = mountEl.querySelector('[data-el="clock"]');
  const beatsEl = mountEl.querySelector('[data-el="beats"]');
  const bandEl = mountEl.querySelector('[data-el="band"]');
  const kickerEl = mountEl.querySelector('[data-el="beat-kicker"]');
  const titleEl = mountEl.querySelector('[data-el="beat-title"]');
  const bodyEl = mountEl.querySelector('[data-el="beat-body"]');
  const formulaEl = mountEl.querySelector('[data-el="beat-formula"]');
  const metricEl = mountEl.querySelector('[data-el="beat-metric"]');

  beatsEl.innerHTML = beats
    .map((b, idx) => `<button type="button" class="manim-beat-btn" data-beat="${idx}">${String(idx + 1).padStart(2, '0')} · ${b.shortTitle || b.title}</button>`)
    .join('');

  const beatButtons = [...beatsEl.querySelectorAll('.manim-beat-btn')];

  function currentBeatIndex(t) {
    for (let i = beats.length - 1; i >= 0; i--) {
      if (t >= beats[i].start - 0.001) return i;
    }
    return 0;
  }

  function updateNarrative(t, force = false) {
    if (!beats.length) return;
    const idx = currentBeatIndex(t);
    const beat = beats[idx];
    if (idx !== lastBeatIdx || force) {
      lastBeatIdx = idx;
      beatButtons.forEach((b, i) => b.classList.toggle('is-active', i === idx));
      kickerEl.textContent = `Paso ${idx + 1} de ${beats.length}`;
      titleEl.textContent = beat.title;
      bodyEl.innerHTML = beat.body;
      formulaEl.innerHTML = beat.formula || '';
      safeRenderMath(bandEl);
    }
    if (typeof beat.liveMetric === 'function') {
      metricEl.innerHTML = beat.liveMetric();
      if (metricEl.innerHTML.includes('\\(') || metricEl.innerHTML.includes('$$')) {
        safeRenderMath(metricEl);
      }
    } else if (beat.metric) {
      metricEl.textContent = beat.metric;
    } else {
      metricEl.textContent = '';
    }
  }

  function render() {
    if (destroyed) return;
    scrubber.value = String(time);
    clock.textContent = `${fmtTime(time)} / ${fmtTime(duration)}`;
    btnPlay.textContent = playing && !introMode ? '❚❚ Pausar' : '▶ Reproducir';
    btnGuided.classList.toggle('is-active', mode === 'guided');
    btnSim.classList.toggle('is-active', mode === 'simulator');
    updateNarrative(time);
    if (typeof onFrame === 'function') {
      onFrame(time, mode);
    }
  }

  function step(ts) {
    if (!playing || destroyed) return;
    if (lastTs == null) lastTs = ts;
    // Cap dt so tab switches never cause a huge jump
    const dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    const mult = introMode ? Math.max(duration / 1.15, 6) : speed;
    const limit = stopAt != null ? stopAt : duration;
    time = Math.min(limit, time + dt * mult);
    render();
    if (time >= limit - 0.001) {
      time = limit;
      playing = false;
      introMode = false;
      stopAt = null;
      lastTs = null;
      render();
      return;
    }
    rafId = window.requestAnimationFrame(step);
  }

  function play(fromStart = false) {
    if (destroyed) return;
    mode = 'guided';
    introMode = false;
    stopAt = null;
    if (typeof onModeChange === 'function') onModeChange(mode);
    if (fromStart || time >= duration - 0.05) time = 0;
    playing = true;
    lastTs = null;
    trackEvent('animation_play', { lab: labSlug });
    if (rafId) window.cancelAnimationFrame(rafId);
    render();
    rafId = window.requestAnimationFrame(step);
  }

  function playIntro() {
    if (destroyed) return;
    mode = 'guided';
    introMode = true;
    stopAt = duration;
    time = 0;
    playing = true;
    lastTs = null;
    if (rafId) window.cancelAnimationFrame(rafId);
    render();
    rafId = window.requestAnimationFrame(step);
  }

  function playBeat(idx) {
    if (destroyed || !beats[idx]) return;
    mode = 'guided';
    introMode = false;
    const startT = beats[idx].start;
    const nextT = idx < beats.length - 1 ? beats[idx + 1].start : duration;
    time = startT;
    stopAt = Math.min(duration, nextT - 0.02);
    playing = true;
    lastTs = null;
    if (rafId) window.cancelAnimationFrame(rafId);
    render();
    rafId = window.requestAnimationFrame(step);
  }

  function pause() {
    playing = false;
    introMode = false;
    stopAt = null;
    lastTs = null;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    render();
  }

  function setSimulatorMode() {
    pause();
    mode = 'simulator';
    time = duration;
    if (typeof onModeChange === 'function') onModeChange(mode);
    render();
  }

  function destroy() {
    destroyed = true;
    playing = false;
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  btnPlay.addEventListener('click', () => (playing && !introMode ? pause() : play(false)));
  btnRestart.addEventListener('click', () => play(true));
  btnGuided.addEventListener('click', () => play(true));
  btnSim.addEventListener('click', () => setSimulatorMode());

  const speeds = [1, 1.5, 2, 0.75];
  btnSpeed.addEventListener('click', () => {
    const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
    speed = speeds[nextIdx];
    btnSpeed.textContent = `${speed}x`;
  });

  scrubber.addEventListener('input', () => {
    pause();
    mode = 'guided';
    time = parseFloat(scrubber.value);
    render();
  });

  beatButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.beat);
      playBeat(idx);
    });
  });

  if (autoPlayIntro) {
    playIntro();
  } else {
    render();
  }

  return {
    play,
    playIntro,
    playBeat,
    pause,
    destroy,
    setSimulatorMode,
    refresh() {
      updateNarrative(time, true);
      render();
    },
    getState: () => ({ time, mode, playing }),
  };
}
