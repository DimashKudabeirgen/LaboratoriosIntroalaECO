/**
 * superlab-microeconomia/hero.js
 * Showcase visual arquitectonico estilo Cubee (3D glass sculpture + overlays de cristal flotantes).
 */

export function mountMicroHero(container, { sound, onJumpSim } = {}) {
  container.className = 'hero-visual-frame';
  container.innerHTML = `
    <div class="hero-visual-media">
      <img src="./assets/hero-micro.jpg" alt="Escultura 3D de equilibrio microeconómico en cristal esmerilado y obsidiana" loading="eager" decoding="async">
      <div class="hero-visual-scrim"></div>
      <div class="hero-visual-top">
        <span class="hero-status-pill"><i class="hero-led" style="--led:#34d399"></i>5 Modelos · 60 FPS</span>
        <span class="hero-meta-pill">Mankiw · CORE 2.0</span>
      </div>
      <div class="hero-visual-bottom">
        <div class="hero-visual-caption">
          <span class="hero-visual-kicker">Arquitectura de mercados</span>
          <strong>Equilibrio, bienestar e incentivos en tiempo real</strong>
        </div>
        <div class="hero-visual-pills">
          <button type="button" data-hero-sim="market"><i class="fc-dot" style="background:#34d399"></i>Mercado</button>
          <button type="button" data-hero-sim="fpp"><i class="fc-dot" style="background:#38bdf8"></i>FPP</button>
          <button type="button" data-hero-sim="trade"><i class="fc-dot" style="background:#fbbf24"></i>Aranceles</button>
          <button type="button" data-hero-sim="externality"><i class="fc-dot" style="background:#fb7185"></i>Pigou</button>
          <button type="button" data-hero-sim="firm"><i class="fc-dot" style="background:#a78bfa"></i>Monopolio</button>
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
