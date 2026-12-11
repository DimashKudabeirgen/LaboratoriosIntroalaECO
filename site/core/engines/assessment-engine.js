/**
 * core/engines/assessment-engine.js
 * Motor 5: Sistema de Practica y Evaluacion en 3 Niveles (Estandar CIDE)
 * con filtro por bloque tematico, ficha de teoria y formula integrada en cada
 * reactivo, barra de dominio persistida, V/F razonado, pistas escalonadas,
 * cronometro opcional de examen y rubrica interactiva de 4 criterios.
 */

import { safeRenderMath } from '../katex-safe.js';
import { isNumMatch } from './tables-engine.js';
import { trackEvent } from '../feedback-analytics.js';

export function mountAssessment(
  container,
  data,
  {
    store,
    labSlug = 'lab',
    sound = null,
    tracker = null,
    blocks = [],
    initialBlock = 'all',
    onJumpTheory = null,
    onJumpFormula = null,
    onJumpSim = null,
    onJumpTable = null,
  } = {}
) {
  let activeLevel = 1;
  let activeBlock = initialBlock || 'all';
  const completed = store ? store.get('assess_done', {}) : {};
  let timerSec = (data.examMinutes || 30) * 60;
  let timerId = null;

  const totalItems =
    (data.level1?.quiz?.length || 0) +
    (data.level1?.vf?.length || 0) +
    (data.level2?.problems?.length || 0) +
    (data.level3?.examBank?.length ? 1 : 0) +
    (data.level3?.integration ? 1 : 0) +
    (data.level3?.essay ? 1 : 0);

  function blockInfo(blockId) {
    return blocks.find((b) => b.id === blockId) || { id: blockId, short: `Bloque ${blockId}`, color: 'var(--lab-accent)', simId: null };
  }

  function renderTheoryBoxHtml(item, { asDrawer = false } = {}) {
    if (!item.theory && !item.formula && !item.source) return '';
    return `
      <div class="q-theory-box ${asDrawer ? 'is-drawer' : ''}">
        <div class="q-theory-head">
          <span class="class-note-tag">Fundamento teórico y fórmula</span>
          ${item.source ? `<span class="q-source-tag">${item.source}</span>` : ''}
        </div>
        ${item.theory ? `<p class="q-theory-text">${item.theory}</p>` : ''}
        ${item.formula ? `<div class="q-theory-formula">${item.formula}</div>` : ''}
        ${renderJumpRowHtml(item.blockId)}
      </div>
    `;
  }

  function renderJumpRowHtml(blockId) {
    if (!blockId && !onJumpTheory && !onJumpFormula && !onJumpSim && !onJumpTable) return '';
    const btns = [];
    if (blockId && onJumpTheory) {
      btns.push(`<button type="button" class="q-jump-btn" data-aj-theory="${blockId}">Repasar Teoría Bloque ${blockId}</button>`);
    }
    if (blockId && onJumpFormula) {
      btns.push(`<button type="button" class="q-jump-btn" data-aj-formula="${blockId}">Ver Fórmulas</button>`);
    }
    if (onJumpSim && blockId) {
      btns.push(`<button type="button" class="q-jump-btn" data-aj-sim="${blockId}">Abrir Gráfica</button>`);
    }
    if (onJumpTable && blockId) {
      btns.push(`<button type="button" class="q-jump-btn" data-aj-table="${blockId}">Ir a Tabla</button>`);
    }
    return btns.length ? `<div class="q-jump-row">${btns.join('')}</div>` : '';
  }

  function wireJumpButtons(rootEl) {
    rootEl.querySelectorAll('[data-aj-theory]').forEach((b) => {
      b.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onJumpTheory) onJumpTheory(b.dataset.ajTheory);
      });
    });
    rootEl.querySelectorAll('[data-aj-formula]').forEach((b) => {
      b.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onJumpFormula) onJumpFormula(b.dataset.ajFormula);
      });
    });
    rootEl.querySelectorAll('[data-aj-sim]').forEach((b) => {
      b.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onJumpSim) onJumpSim(b.dataset.ajSim);
      });
    });
    rootEl.querySelectorAll('[data-aj-table]').forEach((b) => {
      b.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onJumpTable) onJumpTable(b.dataset.ajTable);
      });
    });
  }

  function renderBlockFilterBar(countResolver) {
    if (!blocks.length) return '';
    const allCount = countResolver('all');
    return `
      <div style="margin-bottom:18px">
        <div class="ed-sub-label">Filtra preguntas por bloque temático</div>
        <div class="fc-filters" data-el="blk-filters">
          <button type="button" data-ab="all" class="${activeBlock === 'all' ? 'is-on' : ''}" style="--chip-c:var(--lab-accent)">Todos (${allCount})</button>
          ${blocks
            .map((b) => {
              const cnt = countResolver(b.id);
              return `<button type="button" data-ab="${b.id}" class="${activeBlock === b.id ? 'is-on' : ''}" style="--chip-c:${b.color}"><span class="chip-bar" style="background:${b.color}"></span>${b.short} (${cnt})</button>`;
            })
            .join('')}
        </div>
      </div>
    `;
  }

  function wireBlockFilterBar(stage) {
    stage.querySelectorAll('[data-ab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBlock = btn.dataset.ab;
        if (sound) sound.playTap();
        render();
      });
    });
  }

  function markDone(id) {
    completed[id] = true;
    if (store) store.set('assess_done', completed);
    updateBar();
  }

  function updateBar() {
    const count = Object.keys(completed).length;
    const pct = totalItems ? Math.round((count / totalItems) * 100) : 0;
    const fill = container.querySelector('[data-el="bar-fill"]');
    const label = container.querySelector('[data-el="bar-label"]');
    if (fill) fill.style.width = `${pct}%`;
    if (label) label.textContent = `${pct}% dominado (${count} / ${totalItems} bloques)`;
  }

  function fmtClock(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function render() {
    if (timerId) {
      window.clearInterval(timerId);
      timerId = null;
    }

    const lvl1Total = (data.level1?.quiz?.length || 0) + (data.level1?.vf?.length || 0);
    const lvl2Total = data.level2?.problems?.length || 0;

    container.innerHTML = `
      <div style="margin-bottom:16px">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px">
          <span class="lab-num" style="font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--lab-muted)">Progreso de dominio</span>
          <span class="lab-num" data-el="bar-label" style="font-size:12.5px;font-weight:600;color:var(--lab-accent)"></span>
        </div>
        <div class="assess-bar-track"><div class="assess-bar-fill" data-el="bar-fill" style="width:0%"></div></div>
      </div>

      <div class="ed-sub-label">Elige nivel de evaluación CIDE</div>
      <div class="fc-filters" style="margin-bottom:20px" data-el="lvl-tabs">
        <button type="button" data-lvl="1" class="${activeLevel === 1 ? 'is-on' : ''}" style="--chip-c:var(--lab-accent)">Nivel 1 · Fundamentos y V/F (${lvl1Total})</button>
        <button type="button" data-lvl="2" class="${activeLevel === 2 ? 'is-on' : ''}" style="--chip-c:var(--lab-accent)">Nivel 2 · Tarea CIDE (${lvl2Total})</button>
        <button type="button" data-lvl="3" class="${activeLevel === 3 ? 'is-on' : ''}" style="--chip-c:var(--lab-danger)">Nivel 3 · ${data.level3?.examBank?.length ? `Simulacro Cronometrado (${data.level3.examBank.length} preguntas)` : 'Examen Parcial y Juicio Crítico'}</button>
      </div>

      <div data-el="stage"></div>
    `;

    container.querySelectorAll('[data-lvl]').forEach((b) => {
      b.addEventListener('click', () => {
        activeLevel = Number(b.dataset.lvl);
        if (sound) sound.playTap();
        render();
      });
    });

    const stage = container.querySelector('[data-el="stage"]');
    if (activeLevel === 1) renderLevel1(stage);
    if (activeLevel === 2) renderLevel2(stage);
    if (activeLevel === 3) renderLevel3(stage);

    updateBar();
    safeRenderMath(container);
  }

  function renderLevel1(stage) {
    const allQuiz = data.level1?.quiz || [];
    const allVf = data.level1?.vf || [];

    const filteredQuiz = allQuiz
      .map((item, origIdx) => ({ item, origIdx }))
      .filter(({ item }) => activeBlock === 'all' || item.blockId === activeBlock);
    const filteredVf = allVf
      .map((item, origIdx) => ({ item, origIdx }))
      .filter(({ item }) => activeBlock === 'all' || item.blockId === activeBlock);

    const filterHtml = renderBlockFilterBar((blk) => {
      if (blk === 'all') return allQuiz.length + allVf.length;
      return allQuiz.filter((x) => x.blockId === blk).length + allVf.filter((x) => x.blockId === blk).length;
    });

    const quizHtml = filteredQuiz
      .map(({ item: q, origIdx }) => {
        const bInfo = q.blockId ? blockInfo(q.blockId) : null;
        const hasTheory = Boolean(q.theory || q.formula || q.source);
        return `
        <div class="assess-card" data-quiz="${origIdx}" style="${bInfo ? `--blk-c:${bInfo.color}` : ''}">
          <div class="exam-q-head">
            <span class="ed-kicker">Diagnóstico ${String(origIdx + 1).padStart(2, '0')}</span>
            ${q.blockId ? `<span class="blk-tag">Bloque ${q.blockId}</span>` : ''}
            ${q.source ? `<span class="q-source-tag">${q.source}</span>` : ''}
            ${
              hasTheory
                ? `<button type="button" class="q-theory-toggle" data-toggle-qtheory>Ver teoría y fórmula</button>`
                : ''
            }
          </div>
          ${
            hasTheory
              ? `<div class="q-theory-drawer" data-qtheory-drawer hidden>${renderTheoryBoxHtml(q, { asDrawer: true })}</div>`
              : ''
          }
          <p class="rw-q-prompt" style="margin:10px 0 14px">${q.prompt}</p>
          <div class="rw-options">
            ${q.options
              .map(
                (opt, oi) =>
                  `<button type="button" class="rw-opt" data-opt="${oi}"><span class="rw-opt-letter">${String.fromCharCode(65 + oi)}</span><span>${opt}</span></button>`
              )
              .join('')}
          </div>
          <div class="assess-feedback" data-fb hidden></div>
        </div>
      `;
      })
      .join('');

    const vfHtml = filteredVf
      .map(({ item, origIdx }) => {
        const bInfo = item.blockId ? blockInfo(item.blockId) : null;
        const hasTheory = Boolean(item.theory || item.formula || item.source);
        return `
        <div class="assess-card" data-vf="${origIdx}" style="${bInfo ? `--blk-c:${bInfo.color}` : ''}">
          <div class="exam-q-head">
            <span class="ed-kicker">Verdadero o Falso Razonado ${String(origIdx + 1).padStart(2, '0')} · Sección I CIDE</span>
            ${item.blockId ? `<span class="blk-tag">Bloque ${item.blockId}</span>` : ''}
            ${item.source ? `<span class="q-source-tag">${item.source}</span>` : ''}
            ${
              hasTheory
                ? `<button type="button" class="q-theory-toggle" data-toggle-qtheory>Ver teoría y fórmula</button>`
                : ''
            }
          </div>
          ${
            hasTheory
              ? `<div class="q-theory-drawer" data-qtheory-drawer hidden>${renderTheoryBoxHtml(item, { asDrawer: true })}</div>`
              : ''
          }
          <p class="rw-q-prompt" style="margin:10px 0 8px">${item.statement}</p>
          <p style="margin:0 0 12px;font-size:13.5px;color:var(--lab-muted)">Sin justificación vale cero; escribe tu mecanismo económico en máximo 5 líneas antes de comprobar.</p>
          <div style="display:flex;gap:8px;margin-bottom:10px">
            <button type="button" data-pick="true" style="padding:7px 14px;border-radius:8px;border:1px solid var(--lab-border-strong);background:var(--lab-bg);font-weight:600;font-size:13px">Verdadero</button>
            <button type="button" data-pick="false" style="padding:7px 14px;border-radius:8px;border:1px solid var(--lab-border-strong);background:var(--lab-bg);font-weight:600;font-size:13px">Falso</button>
          </div>
          <textarea rows="3" placeholder="Redacta aquí tu justificación (mecanismo, curvas o elasticidades)..." style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--lab-border-strong);background:var(--lab-bg);font-size:14px"></textarea>
          <div style="margin-top:10px">
            <button type="button" data-check-vf style="padding:8px 14px;border-radius:8px;border:0;background:var(--lab-accent);color:#fff;font-weight:600;font-size:13px">Comprobar y ver rúbrica</button>
          </div>
          <div class="assess-feedback" data-fb hidden></div>
        </div>
      `;
      })
      .join('');

    const emptyNotice =
      !filteredQuiz.length && !filteredVf.length
        ? `<div class="assess-card"><p style="margin:0">No hay reactivos de Nivel 1 registrados todavía en este filtro.</p></div>`
        : '';

    stage.innerHTML = filterHtml + quizHtml + vfHtml + emptyNotice;
    wireBlockFilterBar(stage);
    wireJumpButtons(stage);

    stage.querySelectorAll('[data-toggle-qtheory]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const card = btn.closest('.assess-card');
        const drawer = card?.querySelector('[data-qtheory-drawer]');
        if (!drawer) return;
        drawer.hidden = !drawer.hidden;
        btn.textContent = drawer.hidden ? 'Ver teoría y fórmula' : 'Ocultar teoría';
        if (sound) sound.playTap();
        if (!drawer.hidden) safeRenderMath(drawer);
      });
    });

    stage.querySelectorAll('[data-quiz]').forEach((card) => {
      const idx = Number(card.dataset.quiz);
      const q = allQuiz[idx];
      const fb = card.querySelector('[data-fb]');
      card.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ok = Number(btn.dataset.opt) === q.answer;
          fb.hidden = false;
          fb.className = `assess-feedback ${ok ? 'is-ok' : 'is-err'}`;
          fb.innerHTML = `<strong>${ok ? 'Correcto.' : 'Revisa este punto.'}</strong> ${q.explanation}${renderTheoryBoxHtml(q)}`;
          wireJumpButtons(fb);
          safeRenderMath(fb);
          trackEvent('quiz_attempt', { lab: labSlug, id: `q-${idx}`, ok });
          if (tracker) tracker.record(q.blockId || null, 'theory', ok);
          if (sound) (ok ? sound.playSuccess() : sound.playError());
          if (ok) markDone(`q-${idx}`);
        });
      });
    });

    stage.querySelectorAll('[data-vf]').forEach((card) => {
      const idx = Number(card.dataset.vf);
      const item = allVf[idx];
      const fb = card.querySelector('[data-fb]');
      let picked = null;
      const btns = card.querySelectorAll('[data-pick]');
      btns.forEach((b) => {
        b.addEventListener('click', () => {
          picked = b.dataset.pick === 'true';
          btns.forEach((x) => {
            const on = x === b;
            x.style.background = on ? 'var(--lab-accent)' : 'var(--lab-bg)';
            x.style.color = on ? '#fff' : 'var(--lab-ink)';
          });
        });
      });
      card.querySelector('[data-check-vf]').addEventListener('click', () => {
        if (picked === null) {
          fb.hidden = false;
          fb.className = 'assess-feedback is-err';
          fb.textContent = 'Primero elige Verdadero o Falso.';
          return;
        }
        const ok = picked === item.answer;
        fb.hidden = false;
        fb.className = `assess-feedback ${ok ? 'is-ok' : 'is-err'}`;
        fb.innerHTML = `<div><strong>Veredicto: ${item.answer ? 'Verdadero' : 'Falso'}</strong> (${ok ? 'acertaste' : 'incorrecto'}).</div><div style="margin-top:6px"><strong>Rúbrica clave:</strong> ${item.rubric}</div>${renderTheoryBoxHtml(item)}`;
        wireJumpButtons(fb);
        safeRenderMath(fb);
        if (tracker) tracker.record(item.blockId || null, 'theory', ok);
        if (sound) (ok ? sound.playSuccess() : sound.playError());
        if (ok) markDone(`vf-${idx}`);
      });
    });
  }

  function renderProblemCard(prob, idKey, badgeLabel) {
    const bInfo = prob.blockId ? blockInfo(prob.blockId) : null;
    const hasTheory = Boolean(prob.theory || prob.formula || prob.source);
    return `
      <div class="assess-card" data-prob="${idKey}" style="${bInfo ? `--blk-c:${bInfo.color}` : ''}">
        <div class="exam-q-head">
          <span class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--lab-accent)">${badgeLabel}</span>
          ${prob.blockId ? `<span class="blk-tag">Bloque ${prob.blockId}</span>` : ''}
          ${prob.source ? `<span class="q-source-tag">${prob.source}</span>` : ''}
        </div>
        <h3 style="margin:8px 0 8px;font-size:17px">${prob.title}</h3>
        <div style="font-size:14.5px;line-height:1.6;margin-bottom:12px">${prob.prompt}</div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-bottom:12px">
          ${prob.inputs
            .map(
              (inp, i) => `
              <label style="display:grid;gap:4px;font-size:13px;font-weight:600">
                <span>${inp.label} <small style="color:var(--lab-muted);font-weight:400">(${inp.unit || ''})</small></span>
                <input type="text" inputmode="decimal" data-pinp="${i}" placeholder="Tu resultado" style="padding:8px 10px;border-radius:8px;border:1px solid var(--lab-border-strong);background:var(--lab-bg)">
              </label>
            `
            )
            .join('')}
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap">
          <button type="button" data-pcheck style="padding:8px 14px;border-radius:8px;border:0;background:var(--lab-accent);color:#fff;font-weight:600;font-size:13px">Comprobar resultados</button>
          <button type="button" data-phint style="padding:8px 14px;border-radius:8px;border:1px solid var(--lab-border-strong);background:transparent;font-weight:600;font-size:13px">Pista escalonada</button>
          <button type="button" data-psol style="padding:8px 14px;border-radius:8px;border:1px solid var(--lab-border-strong);background:transparent;font-weight:600;font-size:13px">Ver solución completa</button>
          ${hasTheory ? `<button type="button" data-ptheory style="padding:8px 14px;border-radius:8px;border:1px solid var(--lab-border-strong);background:transparent;font-weight:600;font-size:13px">Ver teoría y fórmulas base</button>` : ''}
        </div>
        <div class="assess-feedback" data-pfb hidden></div>
        <div class="assess-feedback" data-phintbox hidden></div>
        <div class="assess-feedback" data-psolbox hidden></div>
        <div data-ptheorybox hidden>${renderTheoryBoxHtml(prob, { asDrawer: true })}</div>
      </div>
    `;
  }

  function wireProblemCard(card, prob, idKey) {
    let hintStep = 0;
    const fb = card.querySelector('[data-pfb]');
    const hintBox = card.querySelector('[data-phintbox]');
    const solBox = card.querySelector('[data-psolbox]');
    const theoryBox = card.querySelector('[data-ptheorybox]');

    wireJumpButtons(card);

    card.querySelector('[data-pcheck]').addEventListener('click', () => {
      let okCount = 0;
      prob.inputs.forEach((inp, i) => {
        const el = card.querySelector(`[data-pinp="${i}"]`);
        const ok = isNumMatch(el.value, inp.expected, { absTol: inp.absTol ?? 0.15, relTol: inp.relTol ?? 0.01 });
        el.style.borderColor = ok ? 'var(--lab-accent)' : 'var(--lab-danger)';
        el.style.background = ok ? 'var(--lab-accent-soft)' : 'var(--lab-danger-soft)';
        if (ok) okCount++;
      });
      fb.hidden = false;
      fb.className = `assess-feedback ${okCount === prob.inputs.length ? 'is-ok' : 'is-err'}`;
      fb.textContent =
        okCount === prob.inputs.length
          ? `¡Excelente! Todos los incisos (${okCount}/${prob.inputs.length}) son correctos.`
          : `Acertaste ${okCount} de ${prob.inputs.length}. Revisa los campos marcados en rojo o abre una pista.`;
      const allOk = okCount === prob.inputs.length;
      if (tracker) tracker.record(prob.blockId || null, 'problems', allOk);
      if (sound) (allOk ? sound.playSuccess() : sound.playError());
      if (allOk) markDone(idKey);
    });

    card.querySelector('[data-phint]').addEventListener('click', () => {
      const hints = prob.hints || [];
      if (!hints.length) return;
      hintStep = Math.min(hints.length, hintStep + 1);
      hintBox.hidden = false;
      hintBox.innerHTML = hints
        .slice(0, hintStep)
        .map((h, i) => `<div style="margin-bottom:6px"><strong>Pista ${i + 1}:</strong> ${h}</div>`)
        .join('');
      safeRenderMath(hintBox);
    });

    card.querySelector('[data-psol]').addEventListener('click', () => {
      solBox.hidden = !solBox.hidden;
      solBox.innerHTML = `<strong>Solución paso a paso y verificación:</strong><div style="margin-top:8px;line-height:1.65">${prob.solution}</div>${renderJumpRowHtml(prob.blockId)}`;
      wireJumpButtons(solBox);
      safeRenderMath(solBox);
    });

    const pTheoryBtn = card.querySelector('[data-ptheory]');
    if (pTheoryBtn && theoryBox) {
      pTheoryBtn.addEventListener('click', () => {
        theoryBox.hidden = !theoryBox.hidden;
        pTheoryBtn.textContent = theoryBox.hidden ? 'Ver teoría y fórmulas base' : 'Ocultar teoría base';
        if (sound) sound.playTap();
        if (!theoryBox.hidden) safeRenderMath(theoryBox);
      });
    }
  }

  function renderLevel2(stage) {
    const probs = data.level2?.problems || [];
    const filtered = probs
      .map((p, origIdx) => ({ p, origIdx }))
      .filter(({ p }) => activeBlock === 'all' || p.blockId === activeBlock);

    const filterHtml = renderBlockFilterBar((blk) =>
      blk === 'all' ? probs.length : probs.filter((x) => x.blockId === blk).length
    );

    const cardsHtml = filtered.length
      ? filtered
          .map(({ p, origIdx }) => renderProblemCard(p, `l2-${origIdx}`, `Nivel 2 · Problema ${origIdx + 1} (Tarea CIDE)`))
          .join('')
      : `<div class="assess-card"><p style="margin:0">No hay problemas de Nivel 2 en este bloque; cambia a Todos o revisa Nivel 1 y Nivel 3.</p></div>`;

    stage.innerHTML = filterHtml + cardsHtml;
    wireBlockFilterBar(stage);
    filtered.forEach(({ p, origIdx }) => {
      const card = stage.querySelector(`[data-prob="l2-${origIdx}"]`);
      if (card) wireProblemCard(card, p, `l2-${origIdx}`);
    });
  }

  function renderLevel3(stage) {
    const bank = data.level3?.examBank || [];
    const integ = data.level3?.integration;
    const essay = data.level3?.essay;

    let examOrder = bank.map((_, i) => i);
    let answers = {};
    let submitted = false;
    let examDurationMin = data.level3?.examBankMinutes || 45;
    let activeFilter = 'all';
    timerSec = examDurationMin * 60;

    function renderExamBankHtml() {
      if (!bank.length) return '';
      const answeredCount = Object.keys(answers).filter((k) => answers[k] !== '' && answers[k] != null).length;

      let score = 0;
      const byBlock = {};
      if (submitted) {
        bank.forEach((q, origIdx) => {
          const ok = evalBankItem(q, answers[origIdx]);
          if (ok) score++;
          const bk = q.blockId || 'General';
          byBlock[bk] = byBlock[bk] || { ok: 0, total: 0 };
          byBlock[bk].total++;
          if (ok) byBlock[bk].ok++;
        });
      }
      const pct = bank.length ? Math.round((score / bank.length) * 100) : 0;

      const visibleOrder =
        submitted && activeFilter === 'wrong'
          ? examOrder.filter((origIdx) => !evalBankItem(bank[origIdx], answers[origIdx]))
          : examOrder;

      return `
        <div class="exam-cockpit">
          <div class="exam-cockpit-left">
            <span class="ed-kicker" style="background:var(--lab-danger-soft);color:var(--lab-danger)">Simulacro Real CIDE · ${bank.length} Reactivos Mixtos</span>
            <div class="exam-timer-row">
              <div class="lab-num exam-clock" data-el="timer-val">${fmtClock(timerSec)}</div>
              <div class="exam-meta-stat">Respondidas: <strong>${answeredCount} / ${bank.length}</strong></div>
            </div>
          </div>
          <div class="exam-cockpit-actions">
            <select data-el="exam-mins" aria-label="Duración del examen" class="exam-select" ${submitted ? 'disabled' : ''}>
              <option value="30" ${examDurationMin === 30 ? 'selected' : ''}>30 min (intenso)</option>
              <option value="45" ${examDurationMin === 45 ? 'selected' : ''}>45 min (estándar)</option>
              <option value="60" ${examDurationMin === 60 ? 'selected' : ''}>60 min (completo)</option>
            </select>
            <button type="button" data-tact="toggle" class="exam-btn-primary">${timerId ? 'Pausar reloj' : 'Iniciar reloj'}</button>
            <button type="button" data-tact="shuffle" class="exam-btn-ghost">Mezclar orden</button>
            ${
              !submitted
                ? `<button type="button" data-tact="submit" class="exam-btn-submit">Entregar y calificar (${answeredCount}/${bank.length})</button>`
                : `<button type="button" data-tact="retry" class="exam-btn-submit">Nuevo intento mezclado</button>`
            }
          </div>
        </div>

        <div class="exam-nav-grid" aria-label="Navegador de reactivos">
          ${examOrder
            .map((origIdx, pos) => {
              const q = bank[origIdx];
              const hasAns = answers[origIdx] !== '' && answers[origIdx] != null;
              let cls = hasAns ? 'is-ans' : '';
              if (submitted) {
                cls = evalBankItem(q, answers[origIdx]) ? 'is-ok' : 'is-err';
              }
              return `<a href="#exq-${origIdx}" class="exam-nav-dot ${cls}" title="Pregunta ${pos + 1} (Bloque ${q.blockId || '-'})">${pos + 1}</a>`;
            })
            .join('')}
        </div>

        ${
          submitted
            ? `
          <div class="exam-score-banner ${pct >= 70 ? 'is-pass' : 'is-warn'}">
            <div>
              <div class="ed-sub-label" style="margin-bottom:4px">Resultado del simulacro</div>
              <div class="exam-score-big lab-num">${score} / ${bank.length} <span>(${pct}%)</span></div>
              <p style="margin:4px 0 0;font-size:14px;color:var(--lab-body)">${
                pct >= 85
                  ? 'Dominio sobresaliente en teoría y ejercicios bajo presión de tiempo.'
                  : pct >= 70
                  ? 'Buen desempeño; haz clic en cualquier bloque abajo para repasar su teoría.'
                  : 'Hay áreas clave por fortalecer; haz clic en un bloque débil o revisa Debilidades.'
              }</p>
            </div>
            <div class="exam-block-breakdown">
              ${Object.entries(byBlock)
                .map(
                  ([bk, st]) =>
                    `<button type="button" class="exam-bk-chip ${st.ok / st.total < 0.7 ? 'is-weak' : ''}" data-aj-theory="${bk}" title="Ir a teoría del Bloque ${bk}"><span>Bloque ${bk}</span><strong class="lab-num">${st.ok}/${st.total}</strong></button>`
                )
                .join('')}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;width:100%">
              <button type="button" data-efilter="all" class="exam-btn-ghost ${activeFilter === 'all' ? 'is-on' : ''}">Ver todas (${bank.length})</button>
              <button type="button" data-efilter="wrong" class="exam-btn-ghost ${activeFilter === 'wrong' ? 'is-on' : ''}">Solo errores (${bank.length - score})</button>
            </div>
          </div>
        `
            : ''
        }

        <div class="exam-q-list">
          ${visibleOrder
            .map((origIdx) => {
              const pos = examOrder.indexOf(origIdx) + 1;
              const q = bank[origIdx];
              const ans = answers[origIdx];
              const ok = submitted ? evalBankItem(q, ans) : null;
              const kindLabel = q.type === 'num' ? 'Ejercicio numérico' : q.kind || 'Teoría y aplicación';
              const bInfo = q.blockId ? blockInfo(q.blockId) : null;

              return `
                <article class="assess-card exam-q-card ${submitted ? (ok ? 'is-ok' : 'is-err') : ''}" id="exq-${origIdx}" style="${bInfo ? `--blk-c:${bInfo.color}` : ''}">
                  <div class="exam-q-head">
                    <span class="fm-num">${String(pos).padStart(2, '0')}</span>
                    <span class="blk-tag">Bloque ${q.blockId || 'General'}</span>
                    <span class="blk-tag">${kindLabel}</span>
                    ${submitted && q.source ? `<span class="q-source-tag">${q.source}</span>` : ''}
                    ${submitted ? `<span class="exam-verdict ${ok ? 'is-ok' : 'is-err'}">${ok ? 'Correcta ✓' : 'Incorrecta ✕'}</span>` : ''}
                  </div>
                  <p class="rw-q-prompt" style="margin:10px 0 14px">${q.prompt}</p>

                  ${
                    q.type === 'num'
                      ? `
                      <div class="exam-num-row">
                        <label style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                          <span style="font-size:13.5px;font-weight:600;color:var(--lab-muted)">${q.inputLabel || 'Tu respuesta numérica'}:</span>
                          <input type="text" inputmode="decimal" data-qnum="${origIdx}" value="${ans ?? ''}" placeholder="Ej. ${q.placeholder || '0'}" ${submitted ? 'disabled' : ''} class="exam-num-input">
                          ${q.unit ? `<span style="font-size:13px;color:var(--lab-muted)">${q.unit}</span>` : ''}
                        </label>
                        ${submitted ? `<span class="lab-num" style="font-size:13.5px;font-weight:700;color:var(--lab-accent)">Valor exacto: ${q.expected}${q.unit ? ' ' + q.unit : ''}</span>` : ''}
                      </div>
                    `
                      : `
                      <div class="rw-options">
                        ${q.options
                          .map((opt, oi) => {
                            let cls = '';
                            if (!submitted && Number(ans) === oi && ans != null && ans !== '') {
                              cls = 'is-picked';
                            } else if (submitted) {
                              if (oi === q.answer) cls = 'is-ok';
                              else if (Number(ans) === oi && ans != null && ans !== '') cls = 'is-err';
                            }
                            return `<button type="button" class="rw-opt ${cls}" data-qmc="${origIdx}" data-oi="${oi}" ${submitted ? 'disabled' : ''}><span class="rw-opt-letter">${String.fromCharCode(65 + oi)}</span><span>${opt}</span></button>`;
                          })
                          .join('')}
                      </div>
                    `
                  }

                  ${
                    submitted
                      ? `
                    <div class="assess-feedback ${ok ? 'is-ok' : 'is-err'}" style="border-radius:12px">
                      <strong>${ok ? 'Razonamiento verificado:' : 'Solución y mecanismo:'}</strong> ${q.explanation}
                      ${renderTheoryBoxHtml(q)}
                    </div>
                  `
                      : ''
                  }
                </article>
              `;
            })
            .join('')}
        </div>
      `;
    }

    function evalBankItem(q, val) {
      if (val == null || val === '') return false;
      if (q.type === 'num') {
        return isNumMatch(String(val), q.expected, { absTol: q.absTol ?? 0.2, relTol: q.relTol ?? 0.015 });
      }
      return Number(val) === q.answer;
    }

    function paintLevel3() {
      stage.innerHTML = `
        ${
          bank.length
            ? renderExamBankHtml()
            : `
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;padding:12px 16px;border-radius:var(--lab-radius);border:1px solid var(--lab-border-strong);background:var(--lab-surface);margin-bottom:14px">
            <div>
              <div class="ed-kicker" style="background:var(--lab-danger-soft);color:var(--lab-danger)">Simulador de Examen Parcial</div>
              <div class="lab-num" data-el="timer-val" style="font-size:24px;font-weight:700;margin-top:4px">${fmtClock(timerSec)}</div>
            </div>
            <div style="display:flex;gap:8px">
              <button type="button" data-tact="toggle" class="exam-btn-primary">Iniciar reloj</button>
              <button type="button" data-tact="reset" class="exam-btn-ghost">Reiniciar</button>
            </div>
          </div>
        `
        }
        ${bank.length && (integ || essay) ? `<div class="ed-sub-label" style="margin-top:34px">Sección de desarrollo largo y ensayo CIDE (opcional)</div>` : ''}
        ${integ ? renderProblemCard(integ, 'l3-integ', 'Desarrollo Largo · Problema de Integración') : ''}
        ${
          essay
            ? `
          <div class="assess-card" data-essay>
            <div class="ed-kicker" style="background:var(--lab-danger-soft);color:var(--lab-danger)">Ensayo Crítico · Juicio, Evidencia y Argumentación (Formato CIDE)</div>
            <h3 class="ed-card-title" style="font-size:19px">${essay.title}</h3>
            <p style="margin:0 0 12px;font-size:14.8px;line-height:1.65;color:var(--lab-body)">${essay.prompt}</p>
            <textarea rows="6" data-essay-text placeholder="Redacta tu argumento (meta: 200-350 palabras)..." style="width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--lab-border-strong);background:var(--lab-bg);font-size:14.5px"></textarea>
            <div class="lab-num" data-wc style="font-size:12.5px;color:var(--lab-muted);margin:6px 0 12px">0 palabras (meta: 200–350)</div>
            <div style="font-size:13.5px;font-weight:700;margin-bottom:8px">Checklist de los 4 criterios obligatorios CIDE:</div>
            <div style="display:grid;gap:7px;margin-bottom:14px">
              ${essay.criteria
                .map(
                  (c, i) => `
                  <label style="display:flex;gap:8px;align-items:flex-start;font-size:13.8px;cursor:pointer">
                    <input type="checkbox" data-crit="${i}" style="margin-top:3px;accent-color:var(--lab-accent)">
                    <span>${c}</span>
                  </label>
                `
                )
                .join('')}
            </div>
            <button type="button" data-essay-guide class="exam-btn-ghost">Ver guía de argumentación modelo</button>
            <div class="assess-feedback" data-essay-box hidden></div>
          </div>
        `
            : ''
        }
      `;

      wireLevel3();
      safeRenderMath(stage);
    }

    function submitExam() {
      if (submitted) return;
      submitted = true;
      if (timerId) {
        window.clearInterval(timerId);
        timerId = null;
      }
      let score = 0;
      bank.forEach((q, origIdx) => {
        const ok = evalBankItem(q, answers[origIdx]);
        if (ok) score++;
        if (tracker) tracker.record(q.blockId || null, q.type === 'num' ? 'problems' : 'theory', ok);
      });
      if (sound) (score / bank.length >= 0.7 ? sound.playSuccess() : sound.playError());
      if (score / bank.length >= 0.7) markDone('l3-exam20');
      trackEvent('exam20_submit', { lab: labSlug, score, total: bank.length });
      paintLevel3();
      stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function wireLevel3() {
      wireJumpButtons(stage);
      const timerVal = stage.querySelector('[data-el="timer-val"]');
      const btnToggle = stage.querySelector('[data-tact="toggle"]');
      const btnReset = stage.querySelector('[data-tact="reset"]');
      const btnShuffle = stage.querySelector('[data-tact="shuffle"]');
      const btnSubmit = stage.querySelector('[data-tact="submit"]');
      const btnRetry = stage.querySelector('[data-tact="retry"]');
      const selMins = stage.querySelector('[data-el="exam-mins"]');

      if (selMins) {
        selMins.addEventListener('change', () => {
          examDurationMin = Number(selMins.value);
          if (timerId) { window.clearInterval(timerId); timerId = null; }
          timerSec = examDurationMin * 60;
          paintLevel3();
        });
      }

      if (btnToggle) {
        btnToggle.addEventListener('click', () => {
          if (submitted) return;
          if (timerId) {
            window.clearInterval(timerId);
            timerId = null;
            btnToggle.textContent = 'Reanudar reloj';
          } else {
            btnToggle.textContent = 'Pausar reloj';
            timerId = window.setInterval(() => {
              timerSec = Math.max(0, timerSec - 1);
              if (timerVal) timerVal.textContent = fmtClock(timerSec);
              if (timerSec === 0) {
                window.clearInterval(timerId);
                timerId = null;
                if (bank.length && !submitted) submitExam();
              }
            }, 1000);
          }
        });
      }

      if (btnReset) {
        btnReset.addEventListener('click', () => {
          if (timerId) { window.clearInterval(timerId); timerId = null; }
          timerSec = (data.examMinutes || 30) * 60;
          if (timerVal) timerVal.textContent = fmtClock(timerSec);
          if (btnToggle) btnToggle.textContent = 'Iniciar reloj';
        });
      }

      if (btnShuffle) {
        btnShuffle.addEventListener('click', () => {
          examOrder = [...examOrder].sort(() => Math.random() - 0.5);
          if (sound) sound.playTap();
          paintLevel3();
        });
      }

      if (btnSubmit) {
        btnSubmit.addEventListener('click', submitExam);
      }

      if (btnRetry) {
        btnRetry.addEventListener('click', () => {
          submitted = false;
          answers = {};
          activeFilter = 'all';
          examOrder = [...examOrder].sort(() => Math.random() - 0.5);
          timerSec = examDurationMin * 60;
          if (sound) sound.playTap();
          paintLevel3();
        });
      }

      stage.querySelectorAll('[data-efilter]').forEach((b) => {
        b.addEventListener('click', () => {
          activeFilter = b.dataset.efilter;
          paintLevel3();
        });
      });

      stage.querySelectorAll('[data-qmc]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const qi = Number(btn.dataset.qmc);
          const oi = Number(btn.dataset.oi);
          answers[qi] = oi;
          if (sound) sound.playTap();
          const card = btn.closest('.exam-q-card');
          card.querySelectorAll('[data-qmc]').forEach((x) => x.classList.toggle('is-picked', x === btn));
          const navDot = stage.querySelector(`.exam-nav-dot[href="#exq-${qi}"]`);
          if (navDot) navDot.classList.add('is-ans');
          const count = Object.keys(answers).filter((k) => answers[k] !== '' && answers[k] != null).length;
          const meta = stage.querySelector('.exam-meta-stat strong');
          if (meta) meta.textContent = `${count} / ${bank.length}`;
          const sub = stage.querySelector('[data-tact="submit"]');
          if (sub) sub.textContent = `Entregar y calificar (${count}/${bank.length})`;
        });
      });

      stage.querySelectorAll('[data-qnum]').forEach((inp) => {
        inp.addEventListener('input', () => {
          const qi = Number(inp.dataset.qnum);
          answers[qi] = inp.value.trim();
          const navDot = stage.querySelector(`.exam-nav-dot[href="#exq-${qi}"]`);
          if (navDot) navDot.classList.toggle('is-ans', answers[qi] !== '');
          const count = Object.keys(answers).filter((k) => answers[k] !== '' && answers[k] != null).length;
          const meta = stage.querySelector('.exam-meta-stat strong');
          if (meta) meta.textContent = `${count} / ${bank.length}`;
          const sub = stage.querySelector('[data-tact="submit"]');
          if (sub) sub.textContent = `Entregar y calificar (${count}/${bank.length})`;
        });
      });

      if (integ) {
        const card = stage.querySelector('[data-prob="l3-integ"]');
        if (card) wireProblemCard(card, integ, 'l3-integ');
      }

      if (essay) {
        const ta = stage.querySelector('[data-essay-text]');
        const wc = stage.querySelector('[data-wc]');
        const checks = [...stage.querySelectorAll('[data-crit]')];
        const box = stage.querySelector('[data-essay-box]');
        ta.addEventListener('input', () => {
          const words = ta.value.trim() ? ta.value.trim().split(/\s+/).length : 0;
          wc.textContent = `${words} palabras (meta: 200–350)`;
        });
        checks.forEach((ch) => {
          ch.addEventListener('change', () => {
            if (checks.every((x) => x.checked)) markDone('l3-essay');
          });
        });
        stage.querySelector('[data-essay-guide]').addEventListener('click', () => {
          box.hidden = !box.hidden;
          box.innerHTML = `<strong>Guía de argumentación modelo:</strong><div style="margin-top:6px;line-height:1.6">${essay.modelGuide}</div>`;
          safeRenderMath(box);
        });
      }
    }

    paintLevel3();
  }

  render();
}
