/**
 * core/engines/theory-hub-engine.js
 * Motor unificado de Teoria Pura y Mapa de Conexiones por Bloque:
 * conecta cada bloque tematico con su Simulador 60 FPS, Formulario e Interpretacion,
 * Tablas CIDE, Casos Reales, Flashcards y Banco de Preguntas con Teoria Integrada.
 */

import { safeRenderMath } from '../katex-safe.js';
import { renderEditorialVisual } from './editorial-visuals.js';
import { renderBlockFormulaVault } from './formula-vault-engine.js';

export function mountTheoryHub(
  container,
  teoriaBlocks,
  metaBlocks = [],
  {
    initialBlock = 'all',
    tables = [],
    cases = [],
    flashcards = [],
    evaluacion = null,
    sound = null,
    onOpenSim = null,
    onOpenFormula = null,
    onOpenTable = null,
    onOpenCase = null,
    onOpenFlashcards = null,
    onOpenPractice = null,
  } = {}
) {
  let activeBlock = initialBlock || 'all';

  function countQuestionsForBlock(blockId) {
    if (!evaluacion) return 0;
    const q1 = (evaluacion.level1?.quiz || []).filter((x) => x.blockId === blockId).length;
    const vf = (evaluacion.level1?.vf || []).filter((x) => x.blockId === blockId).length;
    const l2 = (evaluacion.level2?.problems || []).filter((x) => x.blockId === blockId).length;
    const l3 = (evaluacion.level3?.examBank || []).filter((x) => x.blockId === blockId).length;
    return q1 + vf + l2 + l3;
  }

  function render() {
    const visibleBlocks =
      activeBlock === 'all' ? teoriaBlocks : teoriaBlocks.filter((b) => b.blockId === activeBlock);

    container.innerHTML = `
      <div class="hub-filter-bar">
        <div class="ed-sub-label">Explora por bloque temático (conecta teoría, fórmulas, tablas, gráficas y preguntas)</div>
        <div class="fc-filters" id="hub-block-filters">
          <button type="button" data-hb="all" class="${activeBlock === 'all' ? 'is-on' : ''}" style="--chip-c:var(--lab-accent)">Todos los bloques (${teoriaBlocks.length})</button>
          ${metaBlocks
            .map(
              (m) => `
            <button type="button" data-hb="${m.id}" class="${activeBlock === m.id ? 'is-on' : ''}" style="--chip-c:${m.color}">
              <span class="chip-bar" style="background:${m.color}"></span>${m.short}
            </button>
          `
            )
            .join('')}
        </div>
      </div>

      ${visibleBlocks
        .map((b) => {
          const formulaCount = b.formulas?.length || 0;
          const blockTables = tables.filter((t) => t.blockId === b.blockId);
          const blockCases = cases.filter((c) => c.blockId === b.blockId);
          const fcCount = flashcards.filter((f) => f.blockId === b.blockId).length;
          const qCount = countQuestionsForBlock(b.blockId);
          const mods = b.theoryModules || [];

          return `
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
                ${
                  b.coreLink
                    ? `<a href="${b.coreLink.url}" target="_blank" rel="noopener noreferrer" class="core-link-pill" style="--blk-c:${b.color}">${b.coreLink.label} ↗</a>`
                    : ''
                }
              </div>

              <h3 class="ed-card-title">${b.title}</h3>
              <p class="ed-card-lead">${b.coreIdea}</p>

              <div class="blk-hub-bar" aria-label="Accesos conectados del Bloque ${b.blockId}">
                ${
                  b.simId && onOpenSim
                    ? `<button type="button" class="blk-hub-btn" data-hub-sim="${b.simId}"><span>Gráfica / Simulador 60 FPS</span><span class="blk-hub-count">Ir →</span></button>`
                    : ''
                }
                ${
                  formulaCount && onOpenFormula
                    ? `<button type="button" class="blk-hub-btn" data-hub-formula="${b.blockId}"><span>Fórmulas e Interpretación</span><span class="blk-hub-count">${formulaCount}</span></button>`
                    : ''
                }
                ${
                  blockTables.length && onOpenTable
                    ? `<button type="button" class="blk-hub-btn" data-hub-table="${b.blockId}"><span>Tabla CIDE</span><span class="blk-hub-count">${blockTables.length}</span></button>`
                    : ''
                }
                ${
                  blockCases.length && onOpenCase
                    ? `<button type="button" class="blk-hub-btn" data-hub-case="${b.blockId}"><span>Mundo Real</span><span class="blk-hub-count">${blockCases.length}</span></button>`
                    : ''
                }
                ${
                  fcCount && onOpenFlashcards
                    ? `<button type="button" class="blk-hub-btn" data-hub-fc="${b.blockId}"><span>Flashcards</span><span class="blk-hub-count">${fcCount}</span></button>`
                    : ''
                }
                ${
                  qCount && onOpenPractice
                    ? `<button type="button" class="blk-hub-btn is-primary" data-hub-prac="${b.blockId}"><span>Preguntas con Teoría</span><span class="blk-hub-count">${qCount}</span></button>`
                    : ''
                }
              </div>

              ${
                mods.length
                  ? `
                <section class="theory-modules-wrap" aria-label="Teoría desarrollada del Bloque ${b.blockId}">
                  <div class="ed-sub-label" style="margin-bottom:10px">Teoría desarrollada · Mecanismos, definiciones y evidencia (${mods.length} núcleos)</div>
                  <div class="theory-modules-grid">
                    ${mods
                      .map(
                        (m, mi) => `
                      <div class="theory-mod-card">
                        <div class="theory-mod-head">
                          <span class="fm-num">${String(mi + 1).padStart(2, '0')}</span>
                          <div style="flex:1;min-width:0">
                            <h4 class="theory-mod-title">${m.subtitle}</h4>
                            ${m.source ? `<span class="theory-mod-src">${m.source}</span>` : ''}
                          </div>
                        </div>
                        <div class="theory-mod-body">${m.body}</div>
                        ${
                          m.keyTakeaway
                            ? `<div class="theory-mod-takeaway"><strong>Idea clave:</strong> ${m.keyTakeaway}</div>`
                            : ''
                        }
                      </div>
                    `
                      )
                      .join('')}
                  </div>
                </section>
              `
                  : ''
              }

              <div class="ed-sub-label" style="margin-top:16px;margin-bottom:6px">Síntesis operativa para examen</div>
              <ul class="theory-points">
                ${b.points.map((p) => `<li>${p}</li>`).join('')}
              </ul>

              ${
                b.graphGuide
                  ? `
                <section class="graph-guide-box" style="--blk-c:${b.color}">
                  <div class="graph-guide-head">
                    <div>
                      <span class="class-note-tag">Cómo leer e interpretar la gráfica</span>
                      <h4 class="graph-guide-title">Anatomía visual del modelo · Bloque ${b.blockId}</h4>
                    </div>
                    ${
                      b.simId && onOpenSim
                        ? `<button type="button" class="glass-pill-btn" data-hub-sim="${b.simId}">Probar en Simulador 60 FPS →</button>`
                        : ''
                    }
                  </div>
                  <div class="graph-guide-grid">
                    <div class="graph-guide-item">
                      <span class="fm-mini-tag">Ejes y unidades</span>
                      <p>${b.graphGuide.axes}</p>
                    </div>
                    <div class="graph-guide-item">
                      <span class="fm-mini-tag">Curvas, pendientes y áreas</span>
                      <p>${b.graphGuide.curves}</p>
                    </div>
                    <div class="graph-guide-item">
                      <span class="fm-mini-tag">Desplazamiento vs. movimiento a lo largo</span>
                      <p>${b.graphGuide.shifts}</p>
                    </div>
                  </div>
                </section>
              `
                  : ''
              }

              ${
                b.classNote
                  ? `<div class="class-note-box" style="--blk-c:${b.color}"><span class="class-note-tag">Apuntes de clase</span><div class="class-note-body">${b.classNote}</div></div>`
                  : ''
              }

              ${b.visual ? renderEditorialVisual(b.visual) : ''}
              ${renderBlockFormulaVault(b)}
              <div class="plural-box">${b.pluralNote}</div>

              <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap">
                ${
                  b.simId && onOpenSim
                    ? `<button type="button" class="preset-btn" data-hub-sim="${b.simId}">Abrir simulador de este bloque →</button>`
                    : ''
                }
                ${
                  onOpenFormula
                    ? `<button type="button" class="glass-pill-btn" data-hub-formula="${b.blockId}">Ver formulario de este bloque</button>`
                    : ''
                }
                ${
                  blockTables.length && onOpenTable
                    ? `<button type="button" class="glass-pill-btn" data-hub-table="${b.blockId}">Practicar tabla del bloque</button>`
                    : ''
                }
                ${
                  qCount && onOpenPractice
                    ? `<button type="button" class="glass-pill-btn" data-hub-prac="${b.blockId}">Resolver ${qCount} preguntas de este bloque →</button>`
                    : ''
                }
              </div>
            </article>
          `;
        })
        .join('')}
    `;

    container.querySelectorAll('#hub-block-filters button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBlock = btn.dataset.hb;
        if (sound) sound.playTap();
        render();
      });
    });

    container.querySelectorAll('[data-hub-sim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onOpenSim) onOpenSim(btn.dataset.hubSim);
      });
    });
    container.querySelectorAll('[data-hub-formula]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onOpenFormula) onOpenFormula(btn.dataset.hubFormula);
      });
    });
    container.querySelectorAll('[data-hub-table]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onOpenTable) onOpenTable(btn.dataset.hubTable);
      });
    });
    container.querySelectorAll('[data-hub-case]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onOpenCase) onOpenCase(btn.dataset.hubCase);
      });
    });
    container.querySelectorAll('[data-hub-fc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onOpenFlashcards) onOpenFlashcards(btn.dataset.hubFc);
      });
    });
    container.querySelectorAll('[data-hub-prac]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (sound) sound.playTap();
        if (onOpenPractice) onOpenPractice(btn.dataset.hubPrac);
      });
    });

    safeRenderMath(container);
  }

  render();

  return {
    focusBlock(blockId) {
      activeBlock = blockId || 'all';
      render();
      const target = document.getElementById(`blk-${blockId}`);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
  };
}
