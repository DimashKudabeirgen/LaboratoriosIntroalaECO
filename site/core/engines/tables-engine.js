/**
 * core/engines/tables-engine.js
 * Motor 4: Taller Interactivo de Tablas (Estandar CIDE).
 * Responde: como se llenan, con que datos (exogenos vs calculados) y que significa cada dato.
 */

import { safeRenderMath } from '../katex-safe.js';
import { trackEvent } from '../feedback-analytics.js';

export function parseNumInput(raw) {
  if (raw == null) return NaN;
  const cleaned = String(raw)
    .trim()
    .replace(/\u2212/g, '-')
    .replace(/[$%\s]/g, '')
    .replace(/,(?=\d{3}(\D|$))/g, '')
    .replace(',', '.');
  if (cleaned === '' || cleaned === '-' || cleaned === '.') return NaN;
  return Number(cleaned);
}

export function isNumMatch(raw, expected, { absTol = 0.15, relTol = 0.01 } = {}) {
  const val = parseNumInput(raw);
  if (!Number.isFinite(val)) return false;
  const diff = Math.abs(val - expected);
  return diff <= Math.max(absTol, Math.abs(expected) * relTol);
}

export function mountInteractiveTable(container, schema, { labSlug = 'lab' } = {}) {
  let mode = 'explore'; // 'explore' | 'practice'
  const values = {}; // cellKey -> string
  const states = {}; // cellKey -> 'ok' | 'err' | ''

  const calcKeys = [];
  schema.rows.forEach((row, rIdx) => {
    row.cells.forEach((cell, cIdx) => {
      if (cell.type === 'calc') {
        calcKeys.push({ key: `${rIdx}-${cIdx}`, rIdx, cIdx, cell });
      }
    });
  });

  function render() {
    container.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px">
        <div style="display:inline-flex;border:1px solid var(--lab-border);border-radius:10px;overflow:hidden">
          <button type="button" data-mode="explore" style="padding:7px 14px;border:0;font-size:13px;font-weight:600;background:${mode === 'explore' ? 'var(--lab-accent)' : 'transparent'};color:${mode === 'explore' ? '#fff' : 'var(--lab-ink)'}">Explorar tabla resuelta</button>
          <button type="button" data-mode="practice" style="padding:7px 14px;border:0;font-size:13px;font-weight:600;background:${mode === 'practice' ? 'var(--lab-accent)' : 'transparent'};color:${mode === 'practice' ? '#fff' : 'var(--lab-ink)'}">Modo práctica (llenar)</button>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;font-size:12px">
          <span class="lab-num" style="padding:4px 10px;border-radius:999px;border:1px solid var(--lab-border);color:var(--lab-muted)">DADO (EXÓGENO)</span>
          <span class="lab-num" style="padding:4px 10px;border-radius:999px;border:1px solid var(--lab-accent);background:var(--lab-accent-soft);color:var(--lab-accent);font-weight:600">CALCULADO (DERIVADO)</span>
        </div>
      </div>

      <p style="margin:0 0 10px;font-size:13.5px;color:var(--lab-muted)">
        ${mode === 'explore'
          ? 'Haz clic en cualquier <strong>encabezado de columna</strong> para ver su definición y fórmula, o en cualquier <strong>celda azul</strong> para ver su receta aritmética exacta.'
          : 'Llena las celdas calculadas usando los datos exógenos y comprueba tu resultado o pide una pista paso a paso.'}
      </p>

      <div class="lab-table-wrap">
        <table class="lab-table">
          <thead>
            <tr>
              ${schema.columns
                .map(
                  (col, idx) =>
                    `<th class="is-clickable" data-col="${idx}" title="Clic para inspeccionar columna"><span>${col.label}</span></th>`
                )
                .join('')}
            </tr>
          </thead>
          <tbody>
            ${schema.rows
              .map(
                (row, rIdx) => `
                <tr>
                  ${row.cells
                    .map((cell, cIdx) => {
                      const key = `${rIdx}-${cIdx}`;
                      if (cell.type === 'label') {
                        return `<td style="font-weight:700">${cell.display}</td>`;
                      }
                      if (cell.type === 'exogenous') {
                        return `<td class="cell-exogenous" data-cell="${key}">${cell.display}</td>`;
                      }
                      if (mode === 'explore') {
                        return `<td class="cell-calc" data-cell="${key}" title="Clic para ver cálculo">${cell.display}</td>`;
                      }
                      const cls = states[key] === 'ok' ? 'is-ok' : states[key] === 'err' ? 'is-err' : '';
                      return `<td data-cell="${key}"><input type="text" inputmode="decimal" class="tbl-input ${cls}" data-input="${key}" value="${values[key] ?? ''}" placeholder="?" aria-label="${row.cells[0]?.display || 'Fila'} - ${schema.columns[cIdx]?.label || ''}"></td>`;
                    })
                    .join('')}
                </tr>
              `
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px" data-el="actions">
        ${mode === 'practice'
          ? `
            <button type="button" data-act="check" style="padding:8px 14px;border-radius:8px;border:0;background:var(--lab-accent);color:#fff;font-weight:600;font-size:13px">Comprobar tabla</button>
            <button type="button" data-act="hint" style="padding:8px 14px;border-radius:8px;border:1px solid var(--lab-border-strong);background:transparent;font-weight:600;font-size:13px">Pista paso a paso</button>
            <button type="button" data-act="solve" style="padding:8px 14px;border-radius:8px;border:1px solid var(--lab-border-strong);background:transparent;font-weight:600;font-size:13px">Mostrar procedimiento completo</button>
            <span class="lab-num" data-el="score" style="font-size:13px;font-weight:600;color:var(--lab-muted);margin-left:auto"></span>
          `
          : ''}
      </div>

      <div class="lab-table-inspector" data-el="inspector">
        <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--lab-accent)">Inspector de tabla</div>
        <div style="margin-top:6px;font-size:14px;color:var(--lab-muted)">${schema.intro || 'Haz clic en un encabezado o celda calculada para inspeccionar su significado y fórmula.'}</div>
      </div>
    `;

    const inspector = container.querySelector('[data-el="inspector"]');

    // Cambio de modo
    container.querySelectorAll('[data-mode]').forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.mode;
        render();
      });
    });

    // Clic en columna (Anatomia de columna)
    container.querySelectorAll('th[data-col]').forEach((th) => {
      th.addEventListener('click', () => {
        clearHighlights();
        const col = schema.columns[Number(th.dataset.col)];
        inspector.innerHTML = `
          <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--lab-accent)">Anatomía de columna · ${col.label}</div>
          <div style="display:grid;gap:6px;margin-top:8px;font-size:14px">
            <div><strong>Qué es:</strong> ${col.definition}</div>
            <div><strong>Fórmula:</strong> ${col.formula}</div>
            <div><strong>Unidades:</strong> <span class="lab-num">${col.units}</span></div>
            <div><strong>Cómo se interpreta:</strong> ${col.interpretation}</div>
          </div>
        `;
        safeRenderMath(inspector);
      });
    });

    function clearHighlights() {
      container.querySelectorAll('.cell-input-hl').forEach((el) => el.classList.remove('cell-input-hl'));
    }

    // Clic en celda calculada (Modo Explorar)
    if (mode === 'explore') {
      container.querySelectorAll('td.cell-calc').forEach((td) => {
        td.addEventListener('click', () => {
          clearHighlights();
          const [rIdx, cIdx] = td.dataset.cell.split('-').map(Number);
          const cell = schema.rows[rIdx].cells[cIdx];
          (cell.inputs || []).forEach((depKey) => {
            const depEl = container.querySelector(`td[data-cell="${depKey}"]`);
            if (depEl) depEl.classList.add('cell-input-hl');
          });
          inspector.innerHTML = `
            <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--lab-accent)">Receta de cálculo · ${schema.rows[rIdx].cells[0].display} → ${schema.columns[cIdx].label}</div>
            <div style="margin-top:8px;font-size:14px;display:grid;gap:6px">
              <div><strong>Fórmula:</strong> ${cell.formula || schema.columns[cIdx].formula}</div>
              <div><strong>Sustitución exacta:</strong> ${cell.recipe}</div>
              ${cell.meaning ? `<div><strong>Significado:</strong> ${cell.meaning}</div>` : ''}
            </div>
          `;
          safeRenderMath(inspector);
        });
      });
    } else {
      // Inputs editables
      container.querySelectorAll('input[data-input]').forEach((inp) => {
        inp.addEventListener('input', () => {
          values[inp.dataset.input] = inp.value;
          states[inp.dataset.input] = '';
          inp.classList.remove('is-ok', 'is-err');
        });
      });

      const scoreEl = container.querySelector('[data-el="score"]');

      container.querySelector('[data-act="check"]').addEventListener('click', () => {
        let ok = 0;
        calcKeys.forEach(({ key, cell }) => {
          const matched = isNumMatch(values[key], cell.expected, {
            absTol: cell.absTol ?? 0.15,
            relTol: cell.relTol ?? 0.01,
          });
          states[key] = matched ? 'ok' : 'err';
          if (matched) ok++;
          const inp = container.querySelector(`input[data-input="${key}"]`);
          if (inp) {
            inp.classList.toggle('is-ok', matched);
            inp.classList.toggle('is-err', !matched);
          }
        });
        scoreEl.textContent = `${ok} / ${calcKeys.length} celdas correctas`;
        trackEvent('table_check', { lab: labSlug, correct: ok, total: calcKeys.length });
        inspector.innerHTML = `
          <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;color:${ok === calcKeys.length ? 'var(--lab-accent)' : 'var(--lab-danger)'}">Resultado de verificación</div>
          <div style="margin-top:6px;font-size:14px">${
            ok === calcKeys.length
              ? '¡Tabla perfecta! Todas las celdas calculadas coinciden con los valores exactos.'
              : `Tienes <strong>${ok} de ${calcKeys.length}</strong> celdas correctas. Usa <strong>Pista paso a paso</strong> para revisar la primera celda pendiente.`
          }</div>
        `;
      });

      container.querySelector('[data-act="hint"]').addEventListener('click', () => {
        clearHighlights();
        const target = calcKeys.find(({ key, cell }) => !isNumMatch(values[key], cell.expected, { absTol: cell.absTol ?? 0.15, relTol: cell.relTol ?? 0.01 }));
        if (!target) {
          inspector.innerHTML = `<div style="font-size:14px">¡Ya tienes todas las celdas correctas!</div>`;
          return;
        }
        const td = container.querySelector(`td[data-cell="${target.key}"]`);
        if (td) td.classList.add('cell-input-hl');
        (target.cell.inputs || []).forEach((depKey) => {
          const depEl = container.querySelector(`td[data-cell="${depKey}"]`);
          if (depEl) depEl.classList.add('cell-input-hl');
        });
        inspector.innerHTML = `
          <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--lab-accent)">Pista paso a paso · ${schema.rows[target.rIdx].cells[0].display} (${schema.columns[target.cIdx].label})</div>
          <div style="margin-top:8px;font-size:14px;display:grid;gap:6px">
            <div><strong>Fórmula:</strong> ${target.cell.formula || schema.columns[target.cIdx].formula}</div>
            <div><strong>Pista:</strong> ${target.cell.hint}</div>
          </div>
        `;
        safeRenderMath(inspector);
      });

      container.querySelector('[data-act="solve"]').addEventListener('click', () => {
        calcKeys.forEach(({ key, cell }) => {
          values[key] = String(cell.expected);
          states[key] = 'ok';
          const inp = container.querySelector(`input[data-input="${key}"]`);
          if (inp) {
            inp.value = String(cell.expected);
            inp.classList.add('is-ok');
            inp.classList.remove('is-err');
          }
        });
        scoreEl.textContent = `${calcKeys.length} / ${calcKeys.length} celdas resueltas`;
        const steps = calcKeys
          .map(({ rIdx, cIdx, cell }) => `<li><strong>${schema.rows[rIdx].cells[0].display} · ${schema.columns[cIdx].label}:</strong> ${cell.recipe}</li>`)
          .join('');
        inspector.innerHTML = `
          <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--lab-accent)">Procedimiento completo</div>
          <ul style="margin:8px 0 0;padding-left:18px;font-size:14px;display:grid;gap:6px">${steps}</ul>
        `;
        safeRenderMath(inspector);
      });
    }

    safeRenderMath(container);
  }

  render();
}
