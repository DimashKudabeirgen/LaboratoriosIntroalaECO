/**
 * core/engines/social-canvas-engine.js
 * Motor 3: Visualizacion interactiva para Ciencias Sociales (historia, politica,
 * sociologia, derecho, macro institucional):
 *  - mountCausalMap: grafo causal clicable con resaltado de cadenas y filtros
 *  - mountComparativeTimeline: linea de tiempo comparativa filtrable
 *  - mountDebateMatrix: matriz de actores, ganadores/perdedores y steelmanning
 */

import { trackEvent } from '../feedback-analytics.js';

export function mountCausalMap(container, {
  labSlug = 'social',
  nodes = [],
  edges = [],
  categories = [],
} = {}) {
  let activeCat = 'all';
  let selectedId = nodes[0]?.id ?? null;

  container.innerHTML = `
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px" data-el="filters"></div>
    <div class="social-grid">
      <div class="lab-fig" style="border:1px solid var(--lab-border);border-radius:var(--lab-radius);background:var(--lab-surface);padding:10px">
        <svg viewBox="0 0 680 390" data-el="svg" role="img" aria-label="Mapa causal interactivo"></svg>
      </div>
      <div data-el="detail" style="border:1px solid var(--lab-border);border-left:3px solid var(--lab-accent);border-radius:var(--lab-radius);padding:16px;background:var(--lab-surface)"></div>
    </div>
  `;

  const filtersEl = container.querySelector('[data-el="filters"]');
  const svg = container.querySelector('[data-el="svg"]');
  const detailEl = container.querySelector('[data-el="detail"]');

  function connectedSet(id) {
    const set = new Set([id]);
    edges.forEach((e) => {
      if (e.from === id) set.add(e.to);
      if (e.to === id) set.add(e.from);
    });
    return set;
  }

  function renderFilters() {
    const all = [{ id: 'all', label: 'Todos los ejes' }, ...categories];
    filtersEl.innerHTML = all
      .map(
        (c) =>
          `<button type="button" data-cat="${c.id}" style="padding:6px 12px;border-radius:999px;border:1px solid ${
            activeCat === c.id ? 'var(--lab-accent)' : 'var(--lab-border)'
          };background:${activeCat === c.id ? 'var(--lab-accent-soft)' : 'transparent'};color:${
            activeCat === c.id ? 'var(--lab-accent)' : 'var(--lab-muted)'
          };font-size:12.5px;font-weight:600">${c.label}</button>`
      )
      .join('');
    filtersEl.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        activeCat = b.dataset.cat;
        render();
      });
    });
  }

  function render() {
    renderFilters();
    const rel = selectedId ? connectedSet(selectedId) : new Set();

    const defs = `
      <defs>
        <marker id="soc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--lab-accent)"></path>
        </marker>
        <marker id="soc-arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="var(--lab-muted)" opacity="0.45"></path>
        </marker>
      </defs>
    `;

    const nodeById = Object.fromEntries(nodes.map((n) => [n.id, n]));

    const edgeSvg = edges
      .map((e) => {
        const a = nodeById[e.from];
        const b = nodeById[e.to];
        if (!a || !b) return '';
        const isFocus = selectedId && (e.from === selectedId || e.to === selectedId);
        const visible = activeCat === 'all' || a.category === activeCat || b.category === activeCat;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy) || 1;
        const x1 = a.x + (dx / dist) * 58;
        const y1 = a.y + (dy / dist) * 26;
        const x2 = b.x - (dx / dist) * 62;
        const y2 = b.y - (dy / dist) * 28;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - 8;
        return `
          <g opacity="${visible ? (isFocus ? 1 : 0.35) : 0.1}">
            <line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"
              stroke="${isFocus ? 'var(--lab-accent)' : 'var(--lab-muted)'}"
              stroke-width="${isFocus ? 2.4 : 1.5}"
              stroke-dasharray="${e.type === 'tension' ? '5 4' : ''}"
              marker-end="url(#${isFocus ? 'soc-arrow' : 'soc-arrow-muted'})" />
            ${isFocus && e.label ? `<text x="${mx.toFixed(1)}" y="${my.toFixed(1)}" text-anchor="middle" font-size="11" font-weight="600" fill="var(--lab-ink)">${e.label}</text>` : ''}
          </g>
        `;
      })
      .join('');

    const nodeSvg = nodes
      .map((n) => {
        const isSel = n.id === selectedId;
        const isRel = rel.has(n.id);
        const catMatch = activeCat === 'all' || n.category === activeCat;
        const op = !catMatch ? 0.22 : isSel || isRel ? 1 : 0.55;
        const fill = isSel ? 'var(--lab-accent)' : 'var(--lab-bg)';
        const stroke = isSel ? 'var(--lab-accent)' : n.color || 'var(--lab-border-strong)';
        const textFill = isSel ? '#ffffff' : 'var(--lab-ink)';
        return `
          <g class="social-node" data-node="${n.id}" opacity="${op}">
            <rect x="${n.x - 68}" y="${n.y - 25}" width="136" height="50" rx="11"
              fill="${fill}" stroke="${stroke}" stroke-width="${isSel ? 2.5 : 1.6}" />
            <text x="${n.x}" y="${n.y + 4}" text-anchor="middle" font-size="12.5" font-weight="700" fill="${textFill}">${n.label}</text>
          </g>
        `;
      })
      .join('');

    svg.innerHTML = defs + edgeSvg + nodeSvg;
    svg.querySelectorAll('[data-node]').forEach((el) => {
      el.addEventListener('click', () => {
        selectedId = el.dataset.node;
        trackEvent('social_node_select', { lab: labSlug, node: selectedId });
        render();
      });
    });

    const sel = nodeById[selectedId];
    if (sel) {
      const incoming = edges.filter((e) => e.to === sel.id).map((e) => `<li><strong>${nodeById[e.from]?.label}:</strong> ${e.label || 'influye en'}</li>`).join('');
      const outgoing = edges.filter((e) => e.from === sel.id).map((e) => `<li><strong>→ ${nodeById[e.to]?.label}:</strong> ${e.label || 'genera'}</li>`).join('');
      detailEl.innerHTML = `
        <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--lab-accent)">${sel.tag || sel.category}</div>
        <h3 style="margin:6px 0 8px;font-size:18px">${sel.label}</h3>
        <p style="margin:0 0 12px;font-size:14px;line-height:1.6;color:var(--lab-muted)">${sel.summary}</p>
        ${incoming ? `<div style="font-size:12px;font-weight:700;margin-top:8px">Causas / Antecedentes</div><ul style="margin:4px 0 10px;padding-left:18px;font-size:13px">${incoming}</ul>` : ''}
        ${outgoing ? `<div style="font-size:12px;font-weight:700;margin-top:8px">Efectos / Consecuencias</div><ul style="margin:4px 0 10px;padding-left:18px;font-size:13px">${outgoing}</ul>` : ''}
        ${sel.source ? `<div style="margin-top:10px;padding-top:8px;border-top:1px solid var(--lab-border);font-size:12px;color:var(--lab-muted)"><strong>Fuente:</strong> ${sel.source}</div>` : ''}
      `;
    }
  }

  render();
}

export function mountDebateMatrix(container, { title = 'Matriz de Debate y Actores', positions = [] } = {}) {
  let idx = 0;
  container.innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
      <strong style="font-size:16px">${title}</strong>
      <div style="display:flex;gap:6px;flex-wrap:wrap" data-el="tabs"></div>
    </div>
    <div data-el="body"></div>
  `;

  const tabsEl = container.querySelector('[data-el="tabs"]');
  const bodyEl = container.querySelector('[data-el="body"]');

  function render() {
    tabsEl.innerHTML = positions
      .map(
        (p, i) =>
          `<button type="button" data-i="${i}" style="padding:6px 12px;border-radius:8px;border:1px solid ${
            i === idx ? 'var(--lab-accent)' : 'var(--lab-border)'
          };background:${i === idx ? 'var(--lab-accent)' : 'transparent'};color:${
            i === idx ? '#fff' : 'var(--lab-ink)'
          };font-size:13px;font-weight:600">${p.actor}</button>`
      )
      .join('');
    tabsEl.querySelectorAll('button').forEach((b) => {
      b.addEventListener('click', () => {
        idx = Number(b.dataset.i);
        render();
      });
    });

    const p = positions[idx];
    if (!p) return;
    bodyEl.innerHTML = `
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px">
        <div style="padding:14px;border-radius:var(--lab-radius);border:1px solid var(--lab-border);background:var(--lab-surface)">
          <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--lab-accent)">Mejor argumento (Steelman)</div>
          <p style="margin:6px 0 0;font-size:14px;line-height:1.55">${p.steelman}</p>
        </div>
        <div style="padding:14px;border-radius:var(--lab-radius);border:1px solid var(--lab-border);background:var(--lab-surface)">
          <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--lab-danger)">Crítica / Riesgo principal</div>
          <p style="margin:6px 0 0;font-size:14px;line-height:1.55">${p.critique}</p>
        </div>
        <div style="padding:14px;border-radius:var(--lab-radius);border:1px solid var(--lab-border);background:var(--lab-surface)">
          <div class="lab-num" style="font-size:11px;font-weight:700;text-transform:uppercase;color:var(--lab-muted)">Evidencia empírica clave</div>
          <p style="margin:6px 0 0;font-size:14px;line-height:1.55">${p.evidence}</p>
        </div>
      </div>
    `;
  }

  render();
}
