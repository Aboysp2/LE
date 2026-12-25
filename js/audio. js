(function () {
  let ctx = null;
  let cachedVoices = [];

  function getCtx() {
    if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    return ctx;
  }

  function loadVoices() {
    if ('speechSynthesis' in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  }
  loadVoices();
  if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  function tone(freq, dur = 0.12, type = 'triangle', vol = 0.12, delay = 0) {
    const c = getCtx();
    if (!c) return;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, c.currentTime + delay);
    gain.gain.setValueAtTime(vol, c.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(c.currentTime + delay);
    osc.stop(c.currentTime + delay + dur + 0.02);
  }

  function playCorrect(enabled) {
    if (!enabled) return;
    tone(523.25, 0.11, 'triangle', 0.14, 0);
    tone(659.25, 0.11, 'triangle', 0.14, 0.07);
    tone(783.99, 0.18, 'triangle', 0.15, 0.14);
  }

  function playWrong(enabled) {
    if (!enabled) return;
    tone(220, 0.14, 'sawtooth', 0.08, 0);
    tone(175, 0.18, 'sawtooth', 0.08, 0.09);
  }

  function playMilestone(enabled) {
    if (!enabled) return;
    [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.16, 'triangle', 0.14, i * 0.08));
  }

  function speak(word, accent = 'en-US', enabled = true) {
    if (!enabled || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(word);
      utter.lang = accent;
      utter.rate = 0.9;
      utter.pitch = 1.02;
      const match = cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith(accent.toLowerCase()));
      const anyEn = cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en'));
      if (match || anyEn) utter.voice = match || anyEn;
      window.speechSynthesis.speak(utter);
    } catch {}
  }

  window.AudioAPI = { playCorrect, playWrong, playMilestone, speak };
})();
