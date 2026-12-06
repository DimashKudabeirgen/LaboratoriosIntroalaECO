/**
 * superlab-macroeconomia/hero.js
 * Showcase visual arquitectonico estilo Cubee (3D glass & obsidian-teal rings + overlays flotantes).
 */

export function mountMacroHero(container, { sound, onJumpSim } = {}) {
  container.className = 'hero-visual-frame';
  container.innerHTML = `
    <div class="hero-visual-media">
      <img src="./assets/hero-macro.jpg" alt="Escultura 3D macroeconómica de ciclos, prismas ópticos y flujos luminosos" loading="eager" decoding="async">
      <div class="hero-visual-scrim"></div>
      <div class="hero-visual-top">
        <span class="hero-status-pill"><i class="hero-led" style="--led:#22d3ee"></i>4 Modelos · 60 FPS</span>
        <span class="hero-meta-pill">Banxico · INEGI · CORE</span>
      </div>
      <div class="hero-visual-bottom">
        <div class="hero-visual-caption">
          <span class="hero-visual-kicker">Sistema macroeconómico</span>
          <strong>Ciclos, política monetaria y economía abierta</strong>
        </div>
        <div class="hero-visual-pills">
          <button type="button" data-hero-sim="oadas"><i class="fc-dot" style="background:#fb7185"></i>OA–DA</button>
          <button type="button" data-hero-sim="loanable"><i class="fc-dot" style="background:#34d399"></i>Fondos</button>
          <button type="button" data-hero-sim="money"><i class="fc-dot" style="background:#fbbf24"></i>Banxico</button>
          <button type="button" data-hero-sim="open"><i class="fc-dot" style="background:#22d3ee"></i>Tipo de Cambio</button>
        </div>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-hero-sim]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (sound) sound.playTap();
      if (typeof onJumpSim === 'function') onJumpSim(btn.dataset.heroSim);
    });
  });
}
