const MUTE_KEY = 'algovista_muted_v1';

type MuteListener = (muted: boolean) => void;

class AlgoAudioSynthesizer {
  private ctx: AudioContext | null = null;
  private muted: boolean;
  private listeners: Set<MuteListener> = new Set();

  constructor() {
    this.muted = this.readInitialMute();
  }

  private readInitialMute(): boolean {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return false;
      return window.localStorage.getItem(MUTE_KEY) === 'true';
    } catch {
      return false;
    }
  }

  private persistMute(value: boolean): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(MUTE_KEY, value ? 'true' : 'false');
      }
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtor) return null;
      try {
        this.ctx = new AudioCtor();
      } catch {
        return null;
      }
    }
    if (this.ctx.state === 'suspended') {
      try {
        void this.ctx.resume();
      } catch {
        // Ignore resume errors before user gesture
      }
    }
    return this.ctx;
  }

  public unlockAudio(): void {
    this.ensureContext();
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    this.persistMute(muted);
    this.listeners.forEach((listener) => listener(this.muted));
  }

  public toggleMute(): boolean {
    this.setMuted(!this.muted);
    return this.muted;
  }

  public subscribeMute(listener: MuteListener): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Maps a value logarithmically between 180Hz and 880Hz with fast 5ms attack and exponential release.
   */
  public playValueTone(value: number, min: number, max: number, durationMs = 110): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const safeSpan = Math.max(max - min, 1);
      const norm = Math.max(0, Math.min(1, (value - min) / safeSpan));
      const freq = 180 * Math.pow(880 / 180, norm);

      const now = ctx.currentTime;
      const dur = Math.max(0.035, durationMs / 1000);

      const osc = ctx.createOscillator();
      const sub = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);

      sub.type = 'triangle';
      sub.frequency.setValueAtTime(freq, now);

      const subGain = ctx.createGain();
      subGain.gain.setValueAtTime(0.25, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.09, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(gain);
      sub.connect(subGain);
      subGain.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      sub.start(now);
      osc.stop(now + dur + 0.01);
      sub.stop(now + dur + 0.01);
    } catch {
      // Fail silently if audio node scheduling fails
    }
  }

  /**
   * Crisp 520Hz micro-click (25ms) for pointer advances and traversal ticks.
   */
  public playPointerTick(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(380, now + 0.025);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.055, now + 0.003);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.025);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + 0.032);
    } catch {
      // Fail silently
    }
  }

  /**
   * Dual-tone quick slide when two elements swap or rotate.
   */
  public playSwapChord(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const dur = 0.13;

      const oscA = ctx.createOscillator();
      const oscB = ctx.createOscillator();
      const gain = ctx.createGain();

      oscA.type = 'triangle';
      oscB.type = 'sine';

      oscA.frequency.setValueAtTime(290, now);
      oscA.frequency.exponentialRampToValueAtTime(440, now + dur);

      oscB.frequency.setValueAtTime(540, now);
      oscB.frequency.exponentialRampToValueAtTime(370, now + dur);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.075, now + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      oscA.connect(gain);
      oscB.connect(gain);
      gain.connect(ctx.destination);

      oscA.start(now);
      oscB.start(now);
      oscA.stop(now + dur + 0.01);
      oscB.stop(now + dur + 0.01);
    } catch {
      // Fail silently
    }
  }

  /**
   * Ascending C-major arpeggio (C5, E5, G5, C6) for completion or victory.
   */
  public playSuccessFanfare(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      const baseTime = ctx.currentTime;

      notes.forEach((freq, idx) => {
        const start = baseTime + idx * 0.085;
        const dur = idx === notes.length - 1 ? 0.34 : 0.18;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.linearRampToValueAtTime(0.09, start + 0.008);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + dur + 0.02);
      });
    } catch {
      // Fail silently
    }
  }

  /**
   * Soft 150Hz sawtooth wobble (160ms) for invalid game moves.
   */
  public playErrorBuzz(): void {
    if (this.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const now = ctx.currentTime;
      const dur = 0.16;

      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(150, now);
      osc.frequency.linearRampToValueAtTime(132, now + 0.04);
      osc.frequency.linearRampToValueAtTime(158, now + 0.08);
      osc.frequency.linearRampToValueAtTime(125, now + dur);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(520, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.095, now + 0.008);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(now);
      osc.stop(now + dur + 0.02);
    } catch {
      // Fail silently
    }
  }
}

export const audioEngine = new AlgoAudioSynthesizer();

export const unlockAudio = (): void => audioEngine.unlockAudio();
export const isMuted = (): boolean => audioEngine.isMuted();
export const setMuted = (muted: boolean): void => audioEngine.setMuted(muted);
export const toggleMute = (): boolean => audioEngine.toggleMute();
export const subscribeMute = (cb: MuteListener): (() => void) => audioEngine.subscribeMute(cb);
export const playValueTone = (value: number, min: number, max: number, durationMs?: number): void =>
  audioEngine.playValueTone(value, min, max, durationMs);
export const playPointerTick = (): void => audioEngine.playPointerTick();
export const playSwapChord = (): void => audioEngine.playSwapChord();
export const playSuccessFanfare = (): void => audioEngine.playSuccessFanfare();
export const playErrorBuzz = (): void => audioEngine.playErrorBuzz();
