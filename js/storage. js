(function () {
  const KEY = 'labarcoh_english_state_v1';

  const DEFAULT_STATE = {
    score: 0,
    streak: 0,
    bestStreak: 0,
    correctTotal: 0,
    wrongTotal: 0,
    bestByMode: {
      word2pic: 0,
      pic2word: 0,
      listen: 0,
      spell: 0,
      mixed: 0
    },
    mastered: [],
    missed: [],
    settings: {
      showTranslation: false, // مخفية افتراضيًا وتُفعّل فور طلب المستخدم
      soundOn: true,
      accent: 'en-US',
      mode: 'word2pic',
      category: 'all'
    }
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        bestByMode: { ...DEFAULT_STATE.bestByMode, ...(parsed.bestByMode || {}) },
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
      };
    } catch {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function save(state) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {}
  }

  function reset() {
    const fresh = structuredClone(DEFAULT_STATE);
    save(fresh);
    return fresh;
  }

  window.StorageAPI = { load, save, reset };
})();
