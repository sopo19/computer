// Lightweight Web Audio API sound effects & gentle toggleable background music
window.AudioEngine = (function () {
  let ctx = null;
  let sfxEnabled = true;
  let musicEnabled = true;
  let musicTimer = null;
  let stepIndex = 0;

  // Cheerful kid-friendly pentatonic melody frequencies (C5 major pentatonic)
  const melody = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];

  function ensureContext() {
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        ctx = new AudioCtx();
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type = 'sine', volume = 0.14, delay = 0) {
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playClick() {
    if (!sfxEnabled) return;
    playTone(540, 0.08, 'triangle', 0.1);
  }

  function playBead() {
    if (!sfxEnabled) return;
    playTone(420, 0.09, 'sine', 0.13);
    playTone(620, 0.08, 'sine', 0.08, 0.03);
  }

  function playSuccess() {
    if (!sfxEnabled) return;
    playTone(523.25, 0.12, 'triangle', 0.15, 0);
    playTone(659.25, 0.12, 'triangle', 0.15, 0.09);
    playTone(783.99, 0.24, 'triangle', 0.18, 0.18);
  }

  function playError() {
    if (!sfxEnabled) return;
    playTone(300, 0.14, 'sawtooth', 0.08, 0);
    playTone(230, 0.18, 'sawtooth', 0.08, 0.1);
  }

  function playTimeWarp() {
    if (!sfxEnabled) return;
    const audio = ensureContext();
    if (!audio) return;
    const now = audio.currentTime;
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.32);
    osc.frequency.exponentialRampToValueAtTime(360, now + 0.6);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.62);
    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(now);
    osc.stop(now + 0.64);
  }

  function playFanfare() {
    if (!sfxEnabled) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => playTone(n, 0.22, 'triangle', 0.16, idx * 0.11));
  }

  function startMusicLoop() {
    if (!musicEnabled || musicTimer) return;
    ensureContext();
    musicTimer = setInterval(() => {
      if (!musicEnabled || document.hidden) return;
      const freq = melody[stepIndex % melody.length];
      playTone(freq, 0.42, 'sine', 0.025);
      stepIndex++;
    }, 620);
  }

  function stopMusicLoop() {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  }

  function toggleMusic() {
    musicEnabled = !musicEnabled;
    if (musicEnabled) {
      startMusicLoop();
    } else {
      stopMusicLoop();
    }
    return musicEnabled;
  }

  function toggleSfx() {
    sfxEnabled = !sfxEnabled;
    if (sfxEnabled) playClick();
    return sfxEnabled;
  }

  function unlockAudio() {
    ensureContext();
    if (musicEnabled && !musicTimer) {
      startMusicLoop();
    }
  }

  return {
    playClick,
    playBead,
    playSuccess,
    playError,
    playTimeWarp,
    playFanfare,
    toggleMusic,
    toggleSfx,
    unlockAudio,
    isMusicEnabled: () => musicEnabled,
    isSfxEnabled: () => sfxEnabled
  };
})();
