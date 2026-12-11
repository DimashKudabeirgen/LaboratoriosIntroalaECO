/**
 * superlab-microeconomia/main.js
 */

import { initMathOnLoad } from '../../core/katex-safe.js';
import { createLabStore } from '../../core/storage.js';
import { mountFeedbackWidget } from '../../core/feedback-analytics.js';
import { createSoundEngine } from '../../core/engines/sound-engine.js';
import { mountFlashcards } from '../../core/engines/flashcards-engine.js';
import { createMasteryTracker, mountDiagnosticsBento, mountRealWorldTranslator } from '../../core/engines/mastery-diagnostics.js';
import { mountInteractiveTable } from '../../core/engines/tables-engine.js';
import { mountAssessment } from '../../core/engines/assessment-engine.js';
import { mountFormulaStudio } from '../../core/engines/formula-vault-engine.js';
import { mountTheoryHub } from '../../core/engines/theory-hub-engine.js';

import { mountMicroHero } from './hero.js';
import { mountMicroStudio } from './models/micro-models.js';
import { MICRO_BLOCKS, TEORIA_BLOQUES } from './content/bloques-teoria.js';
import { CASOS_MUNDO_REAL } from './content/mundo-real.js';
import { TABLAS_MICRO } from './content/tablas.js';
import { FLASHCARDS_MICRO } from './content/flashcards.js';
import { EVALUACION_MICRO } from './content/ejercicios.js';

const SLUG = 'superlab-microeconomia';
const store = createLabStore(SLUG);
const sound = createSoundEngine(store);
const tracker = createMasteryTracker(store, MICRO_BLOCKS);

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

  document.getElementById('hero-blocks').innerHTML = MICRO_BLOCKS.map(
    (b) => `<a class="block-chip" href="#estudio" data-jump-block="${b.id}"><span class="chip-bar" style="background:${b.color}"></span>${b.short}</a>`
  ).join('');

  const studio = mountMicroStudio({
    switcherEl: document.getElementById('model-switcher'),
    svgEl: document.getElementById('micro-svg'),
    playerEl: document.getElementById('micro-player'),
    controlsEl: document.getElementById('micro-controls'),
    kpisEl: document.getElementById('micro-kpis'),
    sound,
  });

  function openSim(simOrBlockId) {
    const byBlock = MICRO_BLOCKS.find((b) => b.id === simOrBlockId);
    const simId = byBlock ? byBlock.simId : simOrBlockId;
    if (!simId) return;
    studio.jumpTo(simId);
    document.getElementById('simuladores').scrollIntoView({ behavior: 'smooth' });
  }

  mountMicroHero(document.getElementById('hero-toy'), {
    sound,
    onJumpSim: openSim,
  });

  const stage = document.getElementById('tab-stage');
  const tabBtns = [...document.querySelectorAll('.subtabs button[data-tab]')];
  let activeTableIdx = 0;

  function scrollToEstudio() {
    document.getElementById('estudio').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function openTableForBlock(blockId) {
    const ti = TABLAS_MICRO.findIndex((t) => t.blockId === blockId);
    activeTableIdx = ti >= 0 ? ti : 0;
    renderTab('tablas', { blockId, tableIdx: activeTableIdx });
    scrollToEstudio();
  }

  function renderTab(tab, opts = null) {
    const cfg = typeof opts === 'string' ? { blockId: opts } : opts || {};
    const focusBlockId = cfg.blockId || null;
    if (typeof cfg.tableIdx === 'number') activeTableIdx = cfg.tableIdx;

    tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.tab === tab));

    if (tab === 'teoria') {
      stage.innerHTML = `<div id="th-mount"></div>`;
      mountTheoryHub(document.getElementById('th-mount'), TEORIA_BLOQUES, MICRO_BLOCKS, {
        initialBlock: focusBlockId || 'all',
        tables: TABLAS_MICRO,
        cases: CASOS_MUNDO_REAL,
        flashcards: FLASHCARDS_MICRO,
        evaluacion: EVALUACION_MICRO,
        sound,
        onOpenSim: openSim,
        onOpenFormula(blk) { renderTab('formulario', blk); scrollToEstudio(); },
        onOpenTable: openTableForBlock,
        onOpenCase(blk) { renderTab('mundoreal', blk); scrollToEstudio(); },
        onOpenFlashcards(blk) { renderTab('flashcards', blk); scrollToEstudio(); },
        onOpenPractice(blk) { renderTab('practica', blk); scrollToEstudio(); },
      });
    } else if (tab === 'formulario') {
      stage.innerHTML = `<div id="fv-studio-mount"></div>`;
      mountFormulaStudio(document.getElementById('fv-studio-mount'), TEORIA_BLOQUES, MICRO_BLOCKS, {
        sound,
        initialBlock: focusBlockId || 'all',
        onJumpTheory(blk) { renderTab('teoria', blk); scrollToEstudio(); },
        onJumpSim: openSim,
        onJumpTable: openTableForBlock,
        onJumpPractice(blk) { renderTab('practica', blk); scrollToEstudio(); },
      });
    } else if (tab === 'mundoreal') {
      stage.innerHTML = `<div id="rw-mount"></div>`;
      mountRealWorldTranslator(document.getElementById('rw-mount'), CASOS_MUNDO_REAL, {
        tracker,
        sound,
        initialBlock: focusBlockId,
        onLaunchSim(preset) {
          studio.jumpTo(preset.simId, preset);
          document.getElementById('simuladores').scrollIntoView({ behavior: 'smooth' });
        },
        onJumpTheory(blk) { renderTab('teoria', blk); scrollToEstudio(); },
        onJumpFormula(blk) { renderTab('formulario', blk); scrollToEstudio(); },
      });
    } else if (tab === 'tablas') {
      const paintTableTab = () => {
        const curTable = TABLAS_MICRO[activeTableIdx];
        stage.innerHTML = `
          <div class="ed-sub-label">Selecciona una tabla CIDE (${TABLAS_MICRO.length})</div>
          <div class="fc-filters" style="margin-bottom:14px" id="tbl-picker">
            ${TABLAS_MICRO.map(
              (t, i) => `<button type="button" data-ti="${i}" class="${i === activeTableIdx ? 'is-on' : ''}" style="--chip-c:${t.color}"><span class="chip-bar" style="background:${t.color}"></span>${t.title}</button>`
            ).join('')}
          </div>
          <div class="tbl-context-bar" style="--blk-c:${curTable.color}">
            <div style="font-size:13.5px;color:var(--lab-body)"><strong>Tabla conectada al Bloque ${curTable.blockId}:</strong> repasa su fundamento teórico, fórmulas o preguntas relacionadas.</div>
            <div class="q-jump-row" style="margin-top:0">
              <button type="button" class="q-jump-btn" data-tb-th="${curTable.blockId}">Teoría Bloque ${curTable.blockId}</button>
              <button type="button" class="q-jump-btn" data-tb-fm="${curTable.blockId}">Fórmulas</button>
              <button type="button" class="q-jump-btn" data-tb-pr="${curTable.blockId}">Preguntas →</button>
            </div>
          </div>
          <div class="panel-card" id="tbl-mount"></div>
        `;
        mountInteractiveTable(document.getElementById('tbl-mount'), curTable.schema, { labSlug: SLUG });
        stage.querySelectorAll('#tbl-picker button').forEach((b) => {
          b.addEventListener('click', () => {
            activeTableIdx = Number(b.dataset.ti);
            sound.playTap();
            paintTableTab();
          });
        });
        stage.querySelector('[data-tb-th]')?.addEventListener('click', () => { sound.playTap(); renderTab('teoria', curTable.blockId); });
        stage.querySelector('[data-tb-fm]')?.addEventListener('click', () => { sound.playTap(); renderTab('formulario', curTable.blockId); });
        stage.querySelector('[data-tb-pr]')?.addEventListener('click', () => { sound.playTap(); renderTab('practica', curTable.blockId); });
      };
      paintTableTab();
    } else if (tab === 'flashcards') {
      stage.innerHTML = `<div id="fc-mount"></div>`;
      const fcApi = mountFlashcards(document.getElementById('fc-mount'), FLASHCARDS_MICRO, {
        store,
        sound,
        tracker,
        blocks: MICRO_BLOCKS,
      });
      if (focusBlockId) fcApi.focusBlock(focusBlockId);
    } else if (tab === 'practica') {
      stage.innerHTML = `<div id="assess-mount"></div>`;
      mountAssessment(document.getElementById('assess-mount'), EVALUACION_MICRO, {
        store,
        labSlug: SLUG,
        sound,
        tracker,
        blocks: MICRO_BLOCKS,
        initialBlock: focusBlockId || 'all',
        onJumpTheory(blk) { renderTab('teoria', blk); scrollToEstudio(); },
        onJumpFormula(blk) { renderTab('formulario', blk); scrollToEstudio(); },
        onJumpSim: openSim,
        onJumpTable: openTableForBlock,
      });
    } else if (tab === 'diagnostico') {
      stage.innerHTML = `<div id="diag-mount"></div>`;
      mountDiagnosticsBento(document.getElementById('diag-mount'), tracker, {
        onFocusBlock(blockId) {
          renderTab('teoria', blockId);
        },
      });
    }
  }

  tabBtns.forEach((b) => b.addEventListener('click', () => { sound.playTap(); renderTab(b.dataset.tab); }));
  document.querySelectorAll('[data-jump-tab]').forEach((el) => {
    el.addEventListener('click', () => renderTab(el.dataset.jumpTab));
  });
  document.querySelectorAll('[data-jump-block]').forEach((el) => {
    el.addEventListener('click', () => renderTab('teoria', el.dataset.jumpBlock));
  });

  const dockItems = [...document.querySelectorAll('.floating-dock a')];
  dockItems.forEach((a) => a.addEventListener('click', () => dockItems.forEach((x) => x.classList.toggle('is-active', x === a))));

  renderTab('teoria');
  mountFeedbackWidget(document.getElementById('feedback-mount'), {
    labSlug: SLUG,
    sectionLabel: 'Superlaboratorio Microeconomía Básica',
  });
  initMathOnLoad();
});
