/**
 * core/engines/mastery-diagnostics.js
 * 1) createMasteryTracker + mountDiagnosticsBento: detector de puntos debiles
 *    por bloque tematico y por tipo de pensamiento (teoria, mundo real, tablas, flashcards).
 * 2) mountRealWorldTranslator: entrenador paso a paso "Mundo Real -> Modelo"
 *    basado en el Diario de Noticias CIDE + contra-argumento anti-complacencia.
 */

import { safeRenderMath } from '../katex-safe.js';
import { renderEditorialVisual } from './editorial-visuals.js';

export function createMasteryTracker(store, blocks = []) {
  const data = store ? store.get('mastery_v1', { blocks: {}, skills: {} }) : { blocks: {}, skills: {} };
  const listeners = new Set();

  function record(blockId, skill, isCorrect) {
    if (blockId) {
      const b = data.blocks[blockId] || { ok: 0, total: 0 };
      b.total += 1;
      if (isCorrect) b.ok += 1;
      data.blocks[blockId] = b;
    }
    if (skill) {
      const s = data.skills[skill] || { ok: 0, total: 0 };
      s.total += 1;
      if (isCorrect) s.ok += 1;
      data.skills[skill] = s;
    }
    if (store) store.set('mastery_v1', data);
    listeners.forEach((fn) => fn(getSummary()));
  }

  function getSummary() {
    const blockRows = blocks.map((b) => {
      const st = data.blocks[b.id] || { ok: 0, total: 0 };
      const pct = st.total ? Math.round((st.ok / st.total) * 100) : null;
      return { ...b, ok: st.ok, total: st.total, pct };
    });
    const weak = [...blockRows]
      .filter((r) => r.total > 0 && r.pct < 75)
      .sort((a, b) => a.pct - b.pct);
    const untouched = blockRows.filter((r) => r.total === 0);
    return { blockRows, weak, untouched, skills: data.skills };
  }

  return {
    record,
    getSummary,
    subscribe(fn) {
      listeners.add(fn);
      fn(getSummary());
      return () => listeners.delete(fn);
    },
    reset() {
      data.blocks = {};
      data.skills = {};
      if (store) store.set('mastery_v1', data);
      listeners.forEach((fn) => fn(getSummary()));
    },
  };
}

export function mountDiagnosticsBento(container, tracker, { onFocusBlock } = {}) {
  function render(summary) {
    const totalAttempts = summary.blockRows.reduce((s, r) => s + r.total, 0);
    const totalOk = summary.blockRows.reduce((s, r) => s + r.ok, 0);
    const globalPct = totalAttempts ? Math.round((totalOk / totalAttempts) * 100) : 0;

    const topWeak = summary.weak.slice(0, 2);

    container.innerHTML = `
      <div class="diag-grid">
        <div class="diag-card diag-focus">
          <span class="kpi-label">Diagnóstico adaptativo</span>
          <div class="diag-big lab-num">${totalAttempts ? `${globalPct}%` : '—'}</div>
          <p class="diag-sub">${
            totalAttempts
              ? `${totalOk} aciertos de ${totalAttempts} retos registrados.`
              : 'Responde flashcards, casos reales o exámenes para detectar tus puntos débiles automáticamente.'
          }</p>
          ${
            topWeak.length
              ? `
              <div class="diag-weak-list">
                <div style="font-size:12px;font-weight:600;color:var(--lab-danger);margin-bottom:6px">Prioridad de repaso detectada:</div>
                ${topWeak
                  .map(
                    (w) =>
                      `<button type="button" class="diag-jump" data-jump-block="${w.id}"><i class="fc-dot" style="background:${w.color}"></i><span>${w.short} (${w.pct}%)</span><strong>Repasar →</strong></button>`
                  )
                  .join('')}
              </div>
            `
              : totalAttempts > 0
              ? `<div class="diag-ok-pill">Sin puntos críticos por debajo de 75%. Sigue subiendo dificultad en Nivel 3.</div>`
              : ''
          }
        </div>

        <div class="diag-card">
          <span class="kpi-label">Mapa de dominio por bloque</span>
          <div class="diag-bars">
            ${summary.blockRows
              .map(
                (r) => `
              <button type="button" class="diag-bar-row" data-jump-block="${r.id}">
                <div class="diag-bar-top">
                  <span><i class="fc-dot" style="background:${r.color}"></i>${r.label}</span>
                  <span class="lab-num" style="color:${r.pct != null && r.pct < 70 ? 'var(--lab-danger)' : 'var(--lab-muted)'}">
                    ${r.pct == null ? 'Sin intentos' : `${r.pct}% (${r.ok}/${r.total})`}
                  </span>
                </div>
                <div class="diag-track">
                  <div class="diag-fill" style="width:${r.pct ?? 0}%;background:${r.color}"></div>
                </div>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-jump-block]').forEach((b) => {
      b.addEventListener('click', () => {
        if (typeof onFocusBlock === 'function') onFocusBlock(b.dataset.jumpBlock);
      });
    });
  }

  return tracker.subscribe(render);
}

/**
 * Entrenador interactivo de 4 pasos: "Mundo Real -> Modelo Economico"
 * Fuerza razonamiento antes de revelar respuesta + contra-argumento anti-complacencia.
 */
export function mountRealWorldTranslator(
  container,
  cases,
  { tracker, sound, onLaunchSim, initialBlock = null, onJumpTheory = null, onJumpFormula = null } = {}
) {
  const initialIdx = initialBlock ? cases.findIndex((c) => c.blockId === initialBlock) : -1;
  let caseIdx = initialIdx >= 0 ? initialIdx : 0;
  let stepIdx = 0;
  let answered = {}; // step -> { picked, ok }

  function render() {
    const item = cases[caseIdx];
    const step = item.steps[stepIdx];
    const ans = answered[stepIdx];
    const allDone = item.steps.every((_, i) => answered[i]);

    container.innerHTML = `
      <div class="ed-sub-label">Selecciona un caso real (${cases.length})</div>
      <div class="rw-tabs">
        ${cases
          .map(
            (c, i) =>
              `<button type="button" data-ci="${i}" class="${i === caseIdx ? 'is-on' : ''}" style="--chip-c:${c.color}"><span class="chip-bar" style="background:${c.color}"></span>${c.shortTitle}</button>`
          )
          .join('')}
      </div>

      <div class="rw-card" style="--rw-color:${item.color}">
        <div class="rw-headline-box">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
            <div class="rw-kicker"><span class="chip-bar" style="background:${item.color}"></span>${item.sourceTag} · Caso real → Modelo</div>
            ${
              onJumpTheory || onJumpFormula
                ? `<div class="q-jump-row" style="margin-top:0">
                    ${onJumpTheory ? `<button type="button" class="q-jump-btn" data-rw-th="${item.blockId}">Teoría Bloque ${item.blockId}</button>` : ''}
                    ${onJumpFormula ? `<button type="button" class="q-jump-btn" data-rw-fm="${item.blockId}">Fórmulas</button>` : ''}
                  </div>`
                : ''
            }
          </div>
          <h3 class="rw-title">${item.headline}</h3>
          <p class="rw-context">${item.context}</p>
        </div>
        ${item.visual ? renderEditorialVisual(item.visual) : ''}

        <div class="rw-stepper">
          ${item.steps
            .map(
              (s, i) =>
                `<button type="button" data-si="${i}" class="rw-step-pill ${i === stepIdx ? 'is-cur' : ''} ${
                  answered[i]?.ok ? 'is-ok' : answered[i] ? 'is-err' : ''
                }"><span class="rw-step-num">${String(i + 1).padStart(2, '0')}</span><span>${s.short}</span></button>`
            )
            .join('')}
        </div>

        <div class="rw-question">
          <div class="ed-sub-label" style="margin-bottom:8px">Razonamiento · Paso ${String(stepIdx + 1).padStart(2, '0')} de ${String(item.steps.length).padStart(2, '0')}</div>
          <div class="rw-q-prompt">${step.prompt}</div>
          <div class="rw-options">
            ${step.options
              .map((opt, oi) => {
                let cls = '';
                if (ans) {
                  if (oi === step.answer) cls = 'is-ok';
                  else if (oi === ans.picked && !ans.ok) cls = 'is-err';
                }
                const letter = String.fromCharCode(65 + oi);
                return `<button type="button" class="rw-opt ${cls}" data-opt="${oi}" ${ans ? 'disabled' : ''}><span class="rw-opt-letter">${letter}</span><span>${opt}</span></button>`;
              })
              .join('')}
          </div>

          ${
            ans
              ? `
            <div class="assess-feedback ${ans.ok ? 'is-ok' : 'is-err'}" style="border-radius:14px">
              <strong>${ans.ok ? 'Razonamiento correcto.' : 'Cuidado con la trampa.'}</strong> ${step.explanation}
              ${
                stepIdx < item.steps.length - 1
                  ? `<div style="margin-top:10px"><button type="button" class="rw-next-btn" data-next-step>Ir al Paso ${stepIdx + 2} →</button></div>`
                  : ''
              }
            </div>
          `
              : ''
          }
        </div>

        ${
          allDone
            ? `
          <div class="rw-synthesis">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:12px">
              <div class="rw-syn-tile">
                <div class="ed-kicker">Dato oficial verificable (México / Global)</div>
                <p>${item.empiricalData}</p>
              </div>
              <div class="rw-syn-tile">
                <div class="ed-kicker" style="color:var(--lab-danger)">Anti-complacencia · Explicación alternativa</div>
                <p>${item.counterArgument}</p>
              </div>
            </div>
            ${
              item.simPreset && typeof onLaunchSim === 'function'
                ? `<div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">
                    <button type="button" class="preset-btn" data-launch-sim>Cargar este caso en el Simulador 60 FPS →</button>
                    ${onJumpTheory ? `<button type="button" class="glass-pill-btn" data-rw-th="${item.blockId}">Repasar Teoría del bloque</button>` : ''}
                  </div>`
                : ''
            }
          </div>
        `
            : ''
        }
      </div>
    `;

    container.querySelectorAll('[data-ci]').forEach((b) => {
      b.addEventListener('click', () => {
        caseIdx = Number(b.dataset.ci);
        stepIdx = 0;
        answered = {};
        if (sound) sound.playTap();
        render();
      });
    });

    container.querySelectorAll('[data-si]').forEach((b) => {
      b.addEventListener('click', () => {
        stepIdx = Number(b.dataset.si);
        if (sound) sound.playTap();
        render();
      });
    });

    container.querySelectorAll('[data-opt]').forEach((b) => {
      b.addEventListener('click', () => {
        const picked = Number(b.dataset.opt);
        const ok = picked === step.answer;
        answered[stepIdx] = { picked, ok };
        if (tracker) tracker.record(item.blockId, 'real_world', ok);
        if (sound) (ok ? sound.playSuccess() : sound.playError());
        render();
      });
    });

    const nextBtn = container.querySelector('[data-next-step]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        stepIdx += 1;
        if (sound) sound.playTap();
        render();
      });
    }

    const simBtn = container.querySelector('[data-launch-sim]');
    if (simBtn && typeof onLaunchSim === 'function') {
      simBtn.addEventListener('click', () => onLaunchSim(item.simPreset));
    }

    container.querySelectorAll('[data-rw-th]').forEach((b) => {
      b.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (typeof onJumpTheory === 'function') onJumpTheory(b.dataset.rwTh);
      });
    });

    container.querySelectorAll('[data-rw-fm]').forEach((b) => {
      b.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (typeof onJumpFormula === 'function') onJumpFormula(b.dataset.rwFm);
      });
    });

    safeRenderMath(container);
  }

  render();
}
