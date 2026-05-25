// Quiz Blitz — localStorage wrapper
// Single source of truth for persistence. All reads/writes go through here.

const Storage = {
  get(key, defaultValue = null) {
    const raw = localStorage.getItem(key);
    if (raw === null) return defaultValue;
    try {
      return JSON.parse(raw);
    } catch {
      return raw;
    }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  remove(key) {
    localStorage.removeItem(key);
  }
};
