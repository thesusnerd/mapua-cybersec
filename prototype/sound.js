// Mepwe Institute of Tekinolojia — Web Audio API Tactile SOC Sound Engine
// 100% Offline, Zero External Audio Files, Mute-Toggleable

window.CyberSound = (function () {
  let ctx = null;
  let muted = false;

  try {
    muted = localStorage.getItem("mepwe_sound_muted") === "true";
  } catch (e) {}

  function getCtx() {
    if (muted) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function tone(freq, duration, type, gainVal, delaySec, endFreq) {
    const c = getCtx();
    if (!c) return;
    const now = c.currentTime + (delaySec || 0);
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type || "sine";
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    isMuted: () => muted,
    toggleMute: () => {
      muted = !muted;
      try { localStorage.setItem("mepwe_sound_muted", String(muted)); } catch (e) {}
      if (!muted) tone(587.33, 0.08, "sine", 0.06, 0);
      return muted;
    },
    playClick: () => {
      tone(520, 0.045, "sine", 0.04, 0, 620);
    },
    playTab: () => {
      tone(440, 0.05, "triangle", 0.04, 0, 520);
    },
    playOptimal: () => {
      // Crisp ascending triad (C5 -> E5 -> G5)
      tone(523.25, 0.14, "triangle", 0.09, 0.0);
      tone(659.25, 0.14, "triangle", 0.09, 0.09);
      tone(783.99, 0.24, "sine", 0.1, 0.18);
    },
    playMixed: () => {
      // Cautious two-tone amber ping (D4 -> C4)
      tone(329.63, 0.13, "triangle", 0.08, 0.0);
      tone(277.18, 0.22, "triangle", 0.08, 0.12);
    },
    playRisky: () => {
      // Low SOC breach double-pulse warning
      tone(195, 0.16, "sawtooth", 0.075, 0.0, 155);
      tone(160, 0.26, "sawtooth", 0.085, 0.17, 118);
    },
    playStrainedAlert: () => {
      // Subtle amber strain chime
      tone(392.0, 0.1, "sine", 0.05, 0.36);
      tone(349.23, 0.14, "sine", 0.05, 0.48);
    }
  };
})();
