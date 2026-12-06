/**
 * core/engines/flashcards-engine.js
 * Motor de Flashcards de Recuperacion Activa (Active Retrieval / Leitner)
 * codificadas por color de bloque, con KaTeX, atajos de teclado y registro de debilidades.
 */

import { safeRenderMath } from '../katex-safe.js';

export function mountFlashcards(container, cards, { store, sound, tracker, blocks = [] } = {}) {
  const statusMap = store ? store.get('fc_status', {}) : {}; // id -> 'weak' | 'review' | 'mastered'
  let activeFilter = 'all';
  let idx = 0;
  let flipped = false;

  function filteredCards() {
    if (activeFilter === 'weak') {
      const w = cards.filter((c) => statusMap[c.id] === 'weak' || statusMap[c.id] === 'review' || !statusMap[c.id]);
      return w.length ? w : cards;
    }
    if (activeFilter === 'all') return cards;
    return cards.filter((c) => c.blockId === activeFilter);
  }

  function blockInfo(blockId) {
    return blocks.find((b) => b.id === blockId) || { label: blockId, color: 'var(--lab-accent)' };
  }

  function render() {
    const list = filteredCards();
    if (idx >= list.length) idx = 0;
    const card = list[idx];
    const masteredCount = cards.filter((c) => statusMap[c.id] === 'mastered').length;
    const weakCount = cards.filter((c) => statusMap[c.id] === 'weak').length;
    const bInfo = card ? blockInfo(card.blockId) : { label: '', color: 'var(--lab-accent)' };

    container.innerHTML = `
      <div class="ed-sub-label">Filtra por bloque temático</div>
      <div class="fc-header">
        <div class="fc-filters">
          <button type="button" data-f="all" class="${activeFilter === 'all' ? 'is-on' : ''}">Todas (${cards.length})</button>
          <button type="button" data-f="weak" class="${activeFilter === 'weak' ? 'is-on' : ''}">Por reforzar (${cards.length - masteredCount})</button>
          ${blocks
            .map(
              (b) =>
                `<button type="button" data-f="${b.id}" class="${activeFilter === b.id ? 'is-on' : ''}" style="--chip-c:${b.color}"><i class="fc-dot" style="background:${b.color}"></i>${b.short}</button>`
            )
            .join('')}
        </div>
        <div class="lab-num fc-stats">
          <span>Dominadas: <strong>${masteredCount}/${cards.length}</strong></span>
          ${weakCount ? `<span style="color:var(--lab-danger)">Débiles: <strong>${weakCount}</strong></span>` : ''}
        </div>
      </div>

      ${card ? `
      <div class="fc-stage" style="--fc-color:${bInfo.color}">
        <div class="fc-meta">
          <span class="fc-badge"><i class="fc-dot" style="background:${bInfo.color}"></i>${bInfo.label} · ${card.tag || 'Concepto clave'}</span>
          <span class="lab-num" style="font-size:12px;color:var(--lab-muted)">Tarjeta ${idx + 1} de ${list.length}</span>
        </div>

        <button type="button" class="fc-card ${flipped ? 'is-flipped' : ''}" data-act="flip" aria-pressed="${flipped}">
          <div class="fc-face-label">${flipped ? 'Respuesta y mecanismo' : 'Intenta responder de memoria antes de voltear'}</div>
          <div class="fc-content">${flipped ? card.back : card.front}</div>
          ${flipped && card.trap ? `<div class="fc-trap"><strong>Trampa de examen:</strong> ${card.trap}</div>` : ''}
          <div class="fc-hint-bar">${flipped ? 'Califica tu dominio abajo para ajustar tus puntos débiles' : 'Clic aquí para revelar la respuesta'}</div>
        </button>

        <div class="fc-actions">
          ${flipped
            ? `
            <button type="button" class="fc-rate is-weak" data-rate="weak">1 · No la sabía (repetir)</button>
            <button type="button" class="fc-rate is-review" data-rate="review">2 · Dudé un poco</button>
            <button type="button" class="fc-rate is-ok" data-rate="mastered">3 · Dominada</button>
          `
            : `
            <button type="button" class="fc-nav" data-nav="prev">← Anterior</button>
            <button type="button" class="fc-reveal" data-act="flip">Voltear respuesta</button>
            <button type="button" class="fc-nav" data-nav="next">Siguiente →</button>
          `}
        </div>
      </div>
      ` : '<p>No hay tarjetas en este filtro.</p>'}
    `;

    container.querySelectorAll('[data-f]').forEach((b) => {
      b.addEventListener('click', () => {
        activeFilter = b.dataset.f;
        idx = 0;
        flipped = false;
        if (sound) sound.playTap();
        render();
      });
    });

    container.querySelectorAll('[data-act="flip"]').forEach((el) => {
      el.addEventListener('click', () => {
        flipped = !flipped;
        if (sound) sound.playFlip();
        render();
      });
    });

    container.querySelectorAll('[data-nav]').forEach((b) => {
      b.addEventListener('click', () => {
        idx = (idx + (b.dataset.nav === 'next' ? 1 : -1) + list.length) % list.length;
        flipped = false;
        if (sound) sound.playTap();
        render();
      });
    });

    container.querySelectorAll('[data-rate]').forEach((b) => {
      b.addEventListener('click', () => {
        const rate = b.dataset.rate;
        statusMap[card.id] = rate;
        if (store) store.set('fc_status', statusMap);
        if (tracker) tracker.record(card.blockId, 'flashcards', rate === 'mastered');
        if (sound) {
          if (rate === 'mastered') sound.playSuccess();
          else if (rate === 'weak') sound.playError();
          else sound.playTap();
        }
        flipped = false;
        idx = (idx + 1) % list.length;
        render();
      });
    });

    safeRenderMath(container);
  }

  render();
  return {
    focusBlock(blockId) {
      activeFilter = blockId;
      idx = 0;
      flipped = false;
      render();
    },
  };
}
