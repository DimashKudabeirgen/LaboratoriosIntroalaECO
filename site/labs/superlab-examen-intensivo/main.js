/**
 * superlab-examen-intensivo/main.js
 */

import { initMathOnLoad, safeRenderMath } from '../../core/katex-safe.js';
import { createLabStore } from '../../core/storage.js';
import { mountFeedbackWidget } from '../../core/feedback-analytics.js';
import { createSoundEngine } from '../../core/engines/sound-engine.js';
import { mountFlashcards } from '../../core/engines/flashcards-engine.js';
import { createMasteryTracker, mountDiagnosticsBento, mountRealWorldTranslator } from '../../core/engines/mastery-diagnostics.js';
import { mountInteractiveTable } from '../../core/engines/tables-engine.js';
import { mountAssessment } from '../../core/engines/assessment-engine.js';
import { renderEditorialVisual } from '../../core/engines/editorial-visuals.js';
import { renderBlockFormulaVault, mountFormulaStudio } from '../../core/engines/formula-vault-engine.js';

import { mountExamHero } from './hero.js';
import { mountExamStudio } from './models/exam-models.js';
import { EXAM_BLOCKS, TEORIA_EXAM } from './content/bloques-teoria.js';
import { CASOS_EXAM_REAL } from './content/mundo-real.js';
import { TABLAS_EXAM } from './content/tablas.js';
import { FLASHCARDS_EXAM } from './content/flashcards.js';
import { EVALUACION_EXAM } from './content/ejercicios.js';

const SLUG = 'superlab-examen-intensivo';
const store = createLabStore(SLUG);
const sound = createSoundEngine(store);
const tracker = createMasteryTracker(store, EXAM_BLOCKS);

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.dataset.theme = store.get('theme', 'dark');
  const themeBtn = document.getElementById('theme-toggle');
  const syncTheme = () => { themeBtn.textContent = document.documentElement.dataset.theme === 'dark' ? 'Modo claro' : 'Modo oscuro'; };
  syncTheme();
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    store.set('theme', next);
    sound.playTap();
    syncTheme();
  });

  const soundBtn = document.getElementById('sound-toggle');
  const syncSound = () => { soundBtn.textContent = sound.isEnabled() ? '🔊 Sonido' : '🔇 Silencio'; };
  syncSound();
  soundBtn.addEventListener('click', () => { sound.toggle(); syncSound(); });

  document.getElementById('hero-blocks').innerHTML = EXAM_BLOCKS.map(
    (b) => `<a class="block-chip" href="#estudio" data-jump-block="${b.id}"><span class="chip-bar" style="background:${b.color}"></span>${b.short}</a>`
  ).join('');

  const studio = mountExamStudio({
    switcherEl: document.getElementById('model-switcher'),
    svgEl: document.getElementById('exam-svg'),
    playerEl: document.getElementById('exam-player'),
    controlsEl: document.getElementById('exam-controls'),
    kpisEl: document.getElementById('exam-kpis'),
    sound,
  });

  mountExamHero(document.getElementById('hero-toy'), {
    sound,
    onJumpSim(simId) {
      studio.jumpTo(simId);
      document.getElementById('simuladores').scrollIntoView({ behavior: 'smooth' });
    },
  });

  const stage = document.getElementById('tab-stage');
  const tabBtns = [...document.querySelectorAll('.subtabs button[data-tab]')];
  let activeTableIdx = 0;

  function renderTab(tab, focusBlockId = null) {
    tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === tab));

    if (tab === 'teoria') {
      stage.innerHTML = TEORIA_EXAM.map(
        (b) => `
        <article class="theory-card" id="blk-${b.blockId}" style="--blk-c:${b.color}">
          <div class="blk-header">
            <div class="blk-header-id">
              <span class="blk-emblem">${b.blockId}</span>
              <div class="blk-meta-stack">
                <span class="blk-label-strong">Bloque ${b.blockId}</span>
                <div class="blk-tag-row">
                  ${(b.tags || [b.sessions]).map((tg) => `<span class="blk-tag">${tg}</span>`).join('')}
                </div>
              </div>
            </div>
            <a href="${b.coreLink.url}" target="_blank" rel="noopener noreferrer" class="core-link-pill" style="--blk-c:${b.color}">${b.coreLink.label} ↗</a>
          </div>
          <h3 class="ed-card-title">${b.title}</h3>
          <p class="ed-card-lead">${b.coreIdea}</p>
          <ul class="theory-points">
            ${b.points.map((p) => `<li>${p}</li>`).join('')}
          </ul>
          ${b.classNote ? `<div class="class-note-box" style="--blk-c:${b.color}"><span class="class-note-tag">Apuntes de clase</span><div class="class-note-body">${b.classNote}</div></div>` : ''}
          ${b.visual ? renderEditorialVisual(b.visual) : ''}
          ${renderBlockFormulaVault(b)}
          <div class="plural-box">${b.pluralNote}</div>
          <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
            <button type="button" class="preset-btn" data-open-sim="${b.simId}">Abrir simulador de este bloque →</button>
            <button type="button" class="glass-pill-btn" data-open-formula>Ver formulario completo</button>
          </div>
        </article>
      `
      ).join('');
      stage.querySelectorAll('[data-open-sim]').forEach((btn) => {
        btn.addEventListener('click', () => {
          studio.jumpTo(btn.dataset.openSim);
          document.getElementById('simuladores').scrollIntoView({ behavior: 'smooth' });
        });
      });
      stage.querySelectorAll('[data-open-formula]').forEach((btn) => {
        btn.addEventListener('click', () => {
          sound.playTap();
          renderTab('formulario');
          document.getElementById('estudio').scrollIntoView({ behavior: 'smooth' });
        });
      });
      safeRenderMath(stage);
      if (focusBlockId) {
        const target = document.getElementById(`blk-${focusBlockId}`);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else if (tab === 'formulario') {
      stage.innerHTML = `<div id="fv-studio-mount"></div>`;
      mountFormulaStudio(document.getElementById('fv-studio-mount'), TEORIA_EXAM, EXAM_BLOCKS, { sound });
    } else if (tab === 'mundoreal') {
      stage.innerHTML = `<div id="rw-mount"></div>`;
      mountRealWorldTranslator(document.getElementById('rw-mount'), CASOS_EXAM_REAL, {
        tracker,
        sound,
        onLaunchSim(preset) {
          studio.jumpTo(preset.simId, preset);
          document.getElementById('simuladores').scrollIntoView({ behavior: 'smooth' });
        },
      });
    } else if (tab === 'tablas') {
      stage.innerHTML = `
        <div class="ed-sub-label">Selecciona una tabla CIDE (${TABLAS_EXAM.length})</div>
        <div class="fc-filters" style="margin-bottom:16px" id="tbl-picker">
          ${TABLAS_EXAM.map(
            (t, i) => `<button type="button" data-ti="${i}" class="${i === activeTableIdx ? 'is-on' : ''}" style="--chip-c:${t.color}"><span class="chip-bar" style="background:${t.color}"></span>${t.title}</button>`
          ).join('')}
        </div>
        <div class="panel-card" id="tbl-mount"></div>
      `;
      const mountTbl = () => {
        mountInteractiveTable(document.getElementById('tbl-mount'), TABLAS_EXAM[activeTableIdx].schema, { labSlug: SLUG });
      };
      stage.querySelectorAll('#tbl-picker button').forEach((b) => {
        b.addEventListener('click', () => {
          activeTableIdx = Number(b.dataset.ti);
          stage.querySelectorAll('#tbl-picker button').forEach((x) => x.classList.toggle('is-on', x === b));
          sound.playTap();
          mountTbl();
        });
      });
      mountTbl();
    } else if (tab === 'flashcards') {
      stage.innerHTML = `<div id="fc-mount"></div>`;
      const fcApi = mountFlashcards(document.getElementById('fc-mount'), FLASHCARDS_EXAM, {
        store,
        sound,
        tracker,
        blocks: EXAM_BLOCKS,
      });
      if (focusBlockId) fcApi.focusBlock(focusBlockId);
    } else if (tab === 'practica') {
      stage.innerHTML = `<div id="assess-mount"></div>`;
      mountAssessment(document.getElementById('assess-mount'), EVALUACION_EXAM, {
        store,
        labSlug: SLUG,
        sound,
        tracker,
      });
    } else if (tab === 'diagnostico') {
      stage.innerHTML = `<div id="diag-mount"></div>`;
      mountDiagnosticsBento(document.getElementById('diag-mount'), tracker, {
        onFocusBlock(blockId) {
          renderTab('flashcards', blockId);
        },
      });
    }
  }

  tabBtns.forEach((b) => b.addEventListener('click', () => { sound.playTap(); renderTab(b.dataset.tab); }));
  document.querySelectorAll('[data-jump-tab]').forEach((el) => el.addEventListener('click', () => renderTab(el.dataset.jumpTab)));
  document.querySelectorAll('[data-jump-block]').forEach((el) => el.addEventListener('click', () => renderTab('teoria', el.dataset.jumpBlock)));

  const dockItems = [...document.querySelectorAll('.floating-dock a')];
  dockItems.forEach((a) => a.addEventListener('click', () => dockItems.forEach((x) => x.classList.toggle('is-active', x === a))));

  renderTab('teoria');
  mountFeedbackWidget(document.getElementById('feedback-mount'), {
    labSlug: SLUG,
    sectionLabel: 'Superlaboratorio Examen Intensivo (7 Sesiones)',
  });
  initMathOnLoad();
});
