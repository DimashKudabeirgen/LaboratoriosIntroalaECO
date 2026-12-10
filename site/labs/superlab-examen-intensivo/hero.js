/**
 * superlab-examen-intensivo/hero.js
 * Showcase visual arquitectonico estilo Cubee para el Examen Intensivo (7 sesiones Micro + Macro).
 */

export function mountExamHero(container, { sound, onJumpSim } = {}) {
  container.className = 'hero-visual-frame';
  container.innerHTML = `
    <div class="hero-visual-media">
      <img src="./assets/hero-examen.jpg" alt="Escultura 3D de prismas ópticos y anillos dorados para el examen intensivo de Economía" loading="eager" decoding="async">
      <div class="hero-visual-scrim"></div>
      <div class="hero-visual-top">
        <span class="hero-status-pill"><i class="hero-led" style="--led:#a78bfa"></i>5 Modelos · 60 FPS</span>
        <span class="hero-meta-pill">Examen · 7 Sesiones</span>
      </div>
      <div class="hero-visual-bottom">
        <div class="hero-visual-caption">
          <span class="hero-visual-kicker">Preparación integral CIDE</span>
          <strong>Públicos, Empresa, Monopolio, Desigualdad, PIB e INPC</strong>
        </div>
        <div class="hero-visual-pills">
          <button type="button" data-hero-sim="comunes"><span class="chip-bar" style="background:#34d399"></span>Comunes</button>
          <button type="button" data-hero-sim="empresa-mono"><span class="chip-bar" style="background:#a78bfa"></span>Monopolio</button>
          <button type="button" data-hero-sim="lorenz"><span class="chip-bar" style="background:#f472b6"></span>Lorenz / Gini</button>
          <button type="button" data-hero-sim="pib-deflactor"><span class="chip-bar" style="background:#22d3ee"></span>PIB</button>
          <button type="button" data-hero-sim="inpc-fisher"><span class="chip-bar" style="background:#fbbf24"></span>INPC / Fisher</button>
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
