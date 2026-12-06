/**
 * core/engines/sound-engine.js
 * Micro-sonidos tactiles opcionales via Web Audio API (0 archivos MP3, 0 latencia).
 * Refuerza memoria sensorial en aciertos, errores y giro de flashcards; silenciable en 1 clic.
 */

export function createSoundEngine(store) {
  let enabled = store ? store.get('sound_on', true) : true;
  let ctx = null;

  function ensureCtx() {
    if (!enabled) return null;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) ctx = new AC();
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch {
      return null;
    }
  }

  function tone(freq, startOffset, dur, gainVal = 0.06, type = 'sine') {
    const ac = ensureCtx();
    if (!ac) return;
    const now = ac.currentTime + startOffset;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(gainVal, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ac.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    isEnabled: () => enabled,
    toggle() {
      enabled = !enabled;
      if (store) store.set('sound_on', enabled);
      if (enabled) this.playTap();
      return enabled;
    },
    playTap() {
      tone(520, 0, 0.055, 0.035, 'triangle');
    },
    playFlip() {
      tone(390, 0, 0.06, 0.03, 'sine');
      tone(585, 0.04, 0.07, 0.028, 'sine');
    },
    playSuccess() {
      tone(523.25, 0, 0.14, 0.055, 'sine');     // C5
      tone(659.25, 0.08, 0.18, 0.055, 'sine');  // E5
      tone(783.99, 0.16, 0.24, 0.045, 'sine');  // G5
    },
    playError() {
      tone(240, 0, 0.14, 0.055, 'triangle');
      tone(195, 0.09, 0.18, 0.05, 'triangle');
    },
  };
}
