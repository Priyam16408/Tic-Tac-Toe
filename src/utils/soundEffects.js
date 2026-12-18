/**
 * Lightweight Web Audio API sound synthesizer.
 * Generates clean UI tones without external audio assets.
 */
class SoundEngine {
  constructor() {
    this.ctx = null;
  }

  getContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone({ frequency, duration = 0.1, type = 'sine', volume = 0.08, delay = 0, slideTo = null }) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + delay;
    const oscillator = ctx.createOscillator();
    const gainNode = ctx.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, now);
    if (slideTo) {
      oscillator.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    gainNode.gain.setValueAtTime(0.0001, now);
    gainNode.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscillator.connect(gainNode);
    gainNode.connect(ctx.destination);

    oscillator.start(now);
    oscillator.stop(now + duration + 0.02);
  }

  playMove(player) {
    if (player === 'X') {
      this.playTone({ frequency: 520, slideTo: 660, duration: 0.09, type: 'triangle', volume: 0.09 });
    } else {
      this.playTone({ frequency: 420, slideTo: 340, duration: 0.1, type: 'sine', volume: 0.1 });
    }
  }

  playWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      this.playTone({
        frequency: freq,
        duration: 0.18,
        type: 'triangle',
        volume: 0.09,
        delay: idx * 0.08,
      });
    });
  }

  playDraw() {
    this.playTone({ frequency: 330, duration: 0.14, type: 'sine', volume: 0.07, delay: 0 });
    this.playTone({ frequency: 277.18, duration: 0.2, type: 'sine', volume: 0.07, delay: 0.12 });
  }

  playClick() {
    this.playTone({ frequency: 740, duration: 0.045, type: 'sine', volume: 0.045 });
  }
}

export const soundEngine = new SoundEngine();
