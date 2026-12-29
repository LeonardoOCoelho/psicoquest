(function () {
  window.PsicoQuest = window.PsicoQuest || {};

  let ctx = null;
  let enabled = true;
  let masterVolume = 0.8;

  function getCtx() {
    if (!enabled || masterVolume <= 0) return null;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, startOffset, duration, volume, type) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + (startOffset || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    const scaled = Math.max(0.0002, (volume || 0.08) * masterVolume);
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(scaled, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  window.PsicoQuest.Sound = {
    setEnabled(flag) {
      enabled = Boolean(flag);
    },
    isEnabled() {
      return enabled;
    },
    setVolume(pctOrUnit) {
      const num = Number(pctOrUnit);
      if (Number.isNaN(num)) return;
      masterVolume = num > 1 ? Math.max(0, Math.min(1, num / 100)) : Math.max(0, Math.min(1, num));
    },
    getVolume() {
      return Math.round(masterVolume * 100);
    },
    correct() {
      playTone(523.25, 0, 0.14, 0.07, "sine");      // C5
      playTone(659.25, 0.07, 0.22, 0.075, "sine");  // E5
    },
    wrong() {
      playTone(260, 0, 0.14, 0.06, "triangle");
      playTone(220, 0.09, 0.2, 0.055, "triangle");
    },
    match() {
      playTone(587.33, 0, 0.11, 0.065, "sine");     // D5
      playTone(880.0, 0.06, 0.18, 0.07, "sine");    // A5
    },
    complete() {
      playTone(523.25, 0, 0.14, 0.07, "sine");      // C5
      playTone(659.25, 0.09, 0.14, 0.07, "sine");   // E5
      playTone(783.99, 0.18, 0.2, 0.08, "sine");    // G5
      playTone(1046.5, 0.28, 0.34, 0.085, "sine");  // C6
    },
    achievement() {
      playTone(659.25, 0, 0.12, 0.07, "triangle");
      playTone(783.99, 0.08, 0.12, 0.075, "triangle");
      playTone(1046.5, 0.16, 0.28, 0.085, "sine");
      playTone(1318.5, 0.26, 0.38, 0.08, "sine");
    }
  };
})();
