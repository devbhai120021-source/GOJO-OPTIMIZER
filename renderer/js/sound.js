/* ==========================================================
   GOJO OPTIMIZER — Web Audio API Click & UI Sound Engine
   Zero external MP3s required; crisp 100% procedural audio!
   ========================================================== */
class SoundEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  ensure() {
    if (!this.enabled) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  toggle() {
    this.enabled = !this.enabled;
    if (this.enabled) this.click();
    return this.enabled;
  }

  playTone({ freq = 660, endFreq = null, type = 'sine', dur = 0.07, gain = 0.08, delay = 0 }) {
    const ctx = this.ensure();
    if (!ctx) return;
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(gain, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  click() {
    this.playTone({ freq: 880, endFreq: 420, type: 'triangle', dur: 0.055, gain: 0.07 });
    this.playTone({ freq: 1420, endFreq: 980, type: 'sine', dur: 0.035, gain: 0.035, delay: 0.008 });
  }

  hover() {
    this.playTone({ freq: 520, endFreq: 680, type: 'sine', dur: 0.025, gain: 0.015 });
  }

  applyOn() {
    this.playTone({ freq: 523.25, endFreq: 659.25, type: 'triangle', dur: 0.08, gain: 0.065 });
    this.playTone({ freq: 783.99, endFreq: 1046.5, type: 'sine', dur: 0.12, gain: 0.05, delay: 0.06 });
  }

  applyOff() {
    this.playTone({ freq: 440, endFreq: 260, type: 'triangle', dur: 0.09, gain: 0.05 });
  }

  boost() {
    this.playTone({ freq: 220, endFreq: 880, type: 'sawtooth', dur: 0.22, gain: 0.04 });
    this.playTone({ freq: 440, endFreq: 1320, type: 'sine', dur: 0.28, gain: 0.055, delay: 0.06 });
  }

  unlock() {
    const notes = [392, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, i) => {
      this.playTone({ freq: f, type: 'triangle', dur: 0.18, gain: 0.06, delay: i * 0.055 });
    });
  }

  error() {
    this.playTone({ freq: 185, endFreq: 120, type: 'sawtooth', dur: 0.14, gain: 0.06 });
    this.playTone({ freq: 155, endFreq: 110, type: 'sawtooth', dur: 0.16, gain: 0.05, delay: 0.11 });
  }
}

window.soundFX = new SoundEngine();
