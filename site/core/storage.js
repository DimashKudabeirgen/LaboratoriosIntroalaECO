/**
 * core/storage.js
 * Persistencia local por laboratorio en localStorage sin cuentas ni servidor.
 */

export function createLabStore(labSlug) {
  const prefix = `lab:${labSlug}:`;
  return {
    get(key, fallback = null) {
      try {
        const raw = window.localStorage.getItem(prefix + key);
        return raw == null ? fallback : JSON.parse(raw);
      } catch {
        return fallback;
      }
    },
    set(key, value) {
      try {
        window.localStorage.setItem(prefix + key, JSON.stringify(value));
      } catch {
        // Silencioso en modo privado estricto
      }
    },
    remove(key) {
      try {
        window.localStorage.removeItem(prefix + key);
      } catch {
        // noop
      }
    },
    resetAll() {
      try {
        const keys = [];
        for (let i = 0; i < window.localStorage.length; i++) {
          const k = window.localStorage.key(i);
          if (k && k.startsWith(prefix)) keys.push(k);
        }
        keys.forEach((k) => window.localStorage.removeItem(k));
      } catch {
        // noop
      }
    },
  };
}
