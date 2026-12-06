/**
 * core/feedback-analytics.js
 * Product Intelligence sin servidor:
 *  1) Widget contextual conectado a Netlify Forms (0 backend)
 *  2) Gancho opcional de 1 linea para analitica sin cookies (Umami o PostHog)
 */

let analyticsConfig = { provider: null, siteId: null, enabled: false };

export function initAnalytics({ provider = null, siteId = null, scriptUrl = null } = {}) {
  if (!provider || !siteId) return;
  analyticsConfig = { provider, siteId, enabled: true };

  if (provider === 'umami' && scriptUrl) {
    const s = document.createElement('script');
    s.defer = true;
    s.src = scriptUrl;
    s.dataset.websiteId = siteId;
    document.head.appendChild(s);
  }
}

export function trackEvent(name, props = {}) {
  try {
    if (!analyticsConfig.enabled) return;
    if (analyticsConfig.provider === 'umami' && window.umami && typeof window.umami.track === 'function') {
      window.umami.track(name, props);
    } else if (analyticsConfig.provider === 'posthog' && window.posthog && typeof window.posthog.capture === 'function') {
      window.posthog.capture(name, props);
    }
  } catch {
    // Nunca romper el laboratorio por telemetria
  }
}

export function mountFeedbackWidget(container, { labSlug, sectionLabel = 'General', formName = 'lab-feedback' } = {}) {
  if (!container) return;

  const wrap = document.createElement('div');
  wrap.className = 'fb-root';
  wrap.innerHTML = `
    <button type="button" class="fb-trigger" aria-expanded="false">
      <span>¿Algo confuso o viste un error?</span>
      <span style="opacity:.7">Enviar nota</span>
    </button>
    <div class="fb-panel" hidden>
      <form name="${formName}" method="POST" data-netlify="true" netlify-honeypot="bot-field">
        <input type="hidden" name="form-name" value="${formName}">
        <input type="hidden" name="lab" value="${labSlug}">
        <input type="hidden" name="section" value="${sectionLabel}">
        <p hidden><label>No llenar: <input name="bot-field"></label></p>
        <div style="display:grid;gap:10px">
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            <label style="font-size:13px;font-weight:600">Tipo:
              <select name="kind" style="margin-left:6px;padding:6px 8px;border-radius:8px;border:1px solid var(--lab-border-strong);background:var(--lab-bg)">
                <option value="duda">No queda claro un paso</option>
                <option value="error-matematico">Error en formula o cifra</option>
                <option value="bug-visual">Bug visual o de grafica</option>
                <option value="sugerencia">Sugerencia de tema o ejemplo</option>
              </select>
            </label>
            <label style="font-size:13px;font-weight:600">Claridad (1-5):
              <select name="clarity" style="margin-left:6px;padding:6px 8px;border-radius:8px;border:1px solid var(--lab-border-strong);background:var(--lab-bg)">
                <option value="5">5 · Muy claro</option>
                <option value="4">4 · Claro</option>
                <option value="3">3 · Regular</option>
                <option value="2">2 · Confuso</option>
                <option value="1">1 · Necesita mejora</option>
              </select>
            </label>
          </div>
          <textarea name="message" rows="3" required placeholder="Describe brevemente que parte mejorar o corregir en '${sectionLabel}'..." style="width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--lab-border-strong);background:var(--lab-bg)"></textarea>
          <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <button type="submit" style="padding:8px 14px;border-radius:8px;border:0;background:var(--lab-accent);color:#fff;font-weight:600;font-size:13px">Enviar reporte</button>
            <span class="fb-status" style="font-size:13px;color:var(--lab-muted)"></span>
          </div>
        </div>
      </form>
    </div>
  `;

  container.appendChild(wrap);
  const trigger = wrap.querySelector('.fb-trigger');
  const panel = wrap.querySelector('.fb-panel');
  const form = wrap.querySelector('form');
  const status = wrap.querySelector('.fb-status');

  trigger.addEventListener('click', () => {
    const open = panel.hidden;
    panel.hidden = !open;
    trigger.setAttribute('aria-expanded', String(open));
  });

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const data = new FormData(form);
    const body = new URLSearchParams(data).toString();
    const isLocal = ['localhost', '127.0.0.1', ''].includes(window.location.hostname) || window.location.protocol === 'file:';

    trackEvent('feedback_submit', { lab: labSlug, section: sectionLabel, kind: data.get('kind') });

    if (isLocal) {
      status.textContent = 'Modo local: en Netlify este reporte llega directo a tu panel de Netlify Forms.';
      form.reset();
      return;
    }

    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      status.textContent = '¡Gracias! Tu nota fue enviada correctamente.';
      form.reset();
    } catch {
      status.textContent = 'No se pudo enviar ahora; intenta de nuevo en unos segundos.';
    }
  });
}
