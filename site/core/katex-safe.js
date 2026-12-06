/**
 * core/katex-safe.js
 * Renderizado seguro, consistente y con cola automatica de KaTeX 0.16.11.
 * - Habilita exclusivamente $$...$$ y \(...\) (nunca $ simple, protegiendo precios $10, $1,500).
 * - Si se invoca antes de que cargue auto-render (script defer), encola el contenedor
 *   y lo renderiza automaticamente en cuanto KaTeX este listo.
 */

const DELIMITERS = [
  { left: '$$', right: '$$', display: true },
  { left: '\\(', right: '\\)', display: false },
];

const KATEX_MACROS = {
  '\\EC': '\\mathrm{EC}',
  '\\EP': '\\mathrm{EP}',
  '\\ET': '\\mathrm{ET}',
  '\\PIE': '\\mathrm{PIE}',
  '\\Rec': '\\mathrm{Rec}',
};

const pendingRoots = new Set();
let loadHookAttached = false;

function flushPending() {
  if (typeof window.renderMathInElement !== 'function') return false;
  for (const root of pendingRoots) {
    if (root && document.contains(root)) {
      renderNow(root);
    }
  }
  pendingRoots.clear();
  return true;
}

function attachLoadRetry() {
  if (loadHookAttached) return;
  loadHookAttached = true;
  const tryFlush = () => {
    if (!flushPending()) {
      window.setTimeout(tryFlush, 120);
    }
  };
  if (document.readyState === 'complete') {
    window.setTimeout(tryFlush, 60);
  } else {
    window.addEventListener('load', tryFlush, { once: true });
  }
}

function renderNow(root) {
  try {
    window.renderMathInElement(root, {
      delimiters: DELIMITERS,
      macros: KATEX_MACROS,
      throwOnError: false,
      strict: 'ignore',
    });
    return true;
  } catch (err) {
    console.warn('[katex-safe] Error de renderizado:', err);
    return false;
  }
}

export function safeRenderMath(root = document.body) {
  if (!root) return false;
  if (typeof window.renderMathInElement === 'function') {
    return renderNow(root);
  }
  pendingRoots.add(root);
  attachLoadRetry();
  return false;
}

export function initMathOnLoad(root = document.body) {
  safeRenderMath(root);
}
