/**
 * core/engines/formula-vault-engine.js
 * Motor de Bloques Especiales de Formulas y Formulario Maestro Interactivo:
 * presenta cada ecuacion en KaTeX protagonista estilisticamente distinguible,
 * con lectura en lenguaje matematico, diccionario de variables, ejemplo numerico
 * resuelto y guia de combinacion entre formulas.
 */

import { safeRenderMath } from '../katex-safe.js';

/**
 * Renderiza el bloque especial de formulas dentro de cada tarjeta de Teoria Pura.
 */
export function renderBlockFormulaVault(block) {
  const formulas = block.formulas || [];
  if (!formulas.length) {
    return `
      <div class="formula-vault" style="--fv-c:${block.color || 'var(--lab-accent)'}">
        <div class="fv-head">
          <span class="fv-pill">Formulario del bloque</span>
          <span class="fv-sub">${block.formulaRole || 'Ecuaciones clave'}</span>
        </div>
        <div class="fm-eq-hero">${block.formulaTex || ''}</div>
      </div>
    `;
  }

  return `
    <section class="formula-vault" style="--fv-c:${block.color || 'var(--lab-accent)'}" aria-label="Formulario del Bloque ${block.blockId}">
      <div class="fv-head">
        <div class="fv-head-left">
          <span class="fv-pill">Formulario · Bloque ${block.blockId}</span>
          <h4 class="fv-title">${block.formulaRole || 'Ecuaciones fundamentales y cómo aplicarlas'}</h4>
        </div>
        <span class="fv-count">${formulas.length} fórmulas clave</span>
      </div>

      <div class="fv-grid">
        ${formulas
          .map(
            (f, idx) => `
          <article class="fm-card">
            <div class="fm-card-top">
              <span class="fm-num">${String(idx + 1).padStart(2, '0')}</span>
              <div>
                <h5 class="fm-name">${f.name}</h5>
                ${f.when ? `<div class="fm-when">Cuándo usarla: ${f.when}</div>` : ''}
              </div>
            </div>
            <div class="fm-eq-hero">${f.tex}</div>
            <div class="fm-details">
              <div class="fm-math-lang">
                <span class="fm-mini-tag">Lectura matemática</span>
                <p>${f.mathLang}</p>
              </div>
              <div class="fm-example">
                <span class="fm-mini-tag">Ejemplo aplicado</span>
                <p>${f.example}</p>
              </div>
            </div>
          </article>
        `
          )
          .join('')}
      </div>

      ${
        block.combinationNote
          ? `
        <div class="fv-combo">
          <div class="fv-combo-badge">Cómo combinarlas en un problema real o de examen</div>
          <p>${block.combinationNote}</p>
        </div>
      `
          : ''
      }
    </section>
  `;
}

/**
 * Monta la pestana dedicada "Formulario Maestro" con filtro por bloque y vista enfocada.
 */
export function mountFormulaStudio(container, teoriaBlocks, metaBlocks = [], { sound } = {}) {
  let activeBlock = 'all';

  function render() {
    const filtered = activeBlock === 'all'
      ? teoriaBlocks
      : teoriaBlocks.filter((b) => b.blockId === activeBlock);

    const totalFormulas = teoriaBlocks.reduce((acc, b) => acc + (b.formulas?.length || 1), 0);

    container.innerHTML = `
      <div class="fv-studio-intro">
        <div>
          <span class="ed-sub-label">Referencia matemática completa</span>
          <h3 class="ed-card-title" style="margin-top:6px">Formulario Maestro en KaTeX (${totalFormulas} ecuaciones resueltas)</h3>
          <p class="ed-card-lead" style="margin-bottom:0">Cada ecuación aparece aislada con tipografía matemática distinguible, su traducción formal en español, un ejemplo numérico paso a paso y la ruta para combinar fórmulas entre sí.</p>
        </div>
      </div>

      <div class="ed-sub-label" style="margin-top:20px">Filtra por bloque temático</div>
      <div class="fc-filters" id="fv-filters" style="margin-bottom:20px">
        <button type="button" data-fb="all" class="${activeBlock === 'all' ? 'is-on' : ''}" style="--chip-c:var(--lab-accent)">Todos los bloques (${totalFormulas})</button>
        ${metaBlocks
          .map(
            (b) =>
              `<button type="button" data-fb="${b.id}" class="${activeBlock === b.id ? 'is-on' : ''}" style="--chip-c:${b.color}"><span class="chip-bar" style="background:${b.color}"></span>${b.short}</button>`
          )
          .join('')}
      </div>

      <div class="fv-studio-list">
        ${filtered
          .map(
            (b) => `
          <div class="fv-studio-group" style="--fv-c:${b.color}">
            <div class="fv-studio-group-head">
              <span class="blk-emblem" style="--blk-c:${b.color}">${b.blockId}</span>
              <div>
                <div class="fv-studio-group-sub">${b.sessions}</div>
                <h4 class="fv-studio-group-title">${b.title}</h4>
              </div>
            </div>
            ${renderBlockFormulaVault(b)}
          </div>
        `
          )
          .join('')}
      </div>
    `;

    container.querySelectorAll('#fv-filters button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeBlock = btn.dataset.fb;
        if (sound) sound.playTap();
        render();
      });
    });

    safeRenderMath(container);
  }

  render();
}
