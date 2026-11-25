import { InstrumentType } from '../types';

export class AudioSynthesizer {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private delayNode: DelayNode | null = null;
  private feedbackGain: GainNode | null = null;
  private activeVoices = new Map<number, { stop: () => void }>();
  private currentVolume = 0.8;
  private currentReverb = 0.3;

  constructor() {
    this.initAudioContext();
  }

  private initAudioContext(): void {
    if (typeof window !== 'undefined' && (window.AudioContext || (window as any).webkitAudioContext)) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      this.ctx = new AudioCtxClass();

      // Master Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.currentVolume, this.ctx.currentTime);

      // Reverb / Echo Delay Network
      this.delayNode = this.ctx.createDelay();
      this.delayNode.delayTime.setValueAtTime(0.25, this.ctx.currentTime);

      this.feedbackGain = this.ctx.createGain();
      this.feedbackGain.gain.setValueAtTime(this.currentReverb, this.ctx.currentTime);

      this.delayNode.connect(this.feedbackGain);
      this.feedbackGain.connect(this.delayNode);
      this.delayNode.connect(this.masterGain);

      this.masterGain.connect(this.ctx.destination);
    }
  }

  public setVolume(vol: number): void {
    this.currentVolume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.currentVolume, this.ctx.currentTime);
    }
  }

  public setReverb(amount: number): void {
    this.currentReverb = Math.max(0, Math.min(0.85, amount));
    if (this.feedbackGain && this.ctx) {
      this.feedbackGain.gain.setValueAtTime(this.currentReverb, this.ctx.currentTime);
    }
  }

  public playNote(
    frequency: number,
    instrument: InstrumentType,
    velocity = 1.0,
    durationMs = 800
  ): { stop: () => void } {
    if (!this.ctx || !this.masterGain) {
      // Mock voice handle for headless environments (e.g. test suites)
      const mockVoice = { stop: () => {} };
      this.activeVoices.set(frequency, mockVoice);
      return mockVoice;
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const voiceGain = this.ctx.createGain();

    // Configure instrument timbres and envelopes
    switch (instrument) {
      case 'PIANO':
        osc.type = 'triangle';
        voiceGain.gain.setValueAtTime(0, now);
        voiceGain.gain.linearRampToValueAtTime(velocity * 0.8, now + 0.015); // Fast percussive attack
        voiceGain.gain.exponentialRampToValueAtTime(0.001, now + (durationMs / 1000));
        break;

      case 'SYNTH':
        osc.type = 'sawtooth';
        voiceGain.gain.setValueAtTime(0, now);
        voiceGain.gain.linearRampToValueAtTime(velocity * 0.6, now + 0.03);
        voiceGain.gain.exponentialRampToValueAtTime(0.001, now + (durationMs / 1000) * 1.2);
        break;

      case 'ORGAN':
        osc.type = 'sine';
        voiceGain.gain.setValueAtTime(0, now);
        voiceGain.gain.linearRampToValueAtTime(velocity * 0.7, now + 0.05);
        voiceGain.gain.setValueAtTime(velocity * 0.6, now + (durationMs / 1000) * 0.8);
        voiceGain.gain.linearRampToValueAtTime(0.001, now + (durationMs / 1000));
        break;

      case 'MARIMBA':
        osc.type = 'sine';
        voiceGain.gain.setValueAtTime(0, now);
        voiceGain.gain.linearRampToValueAtTime(velocity * 0.9, now + 0.008);
        voiceGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35); // Rapid acoustic decay
        break;

      case 'FLUTE':
      default:
        osc.type = 'sine';
        voiceGain.gain.setValueAtTime(0, now);
        voiceGain.gain.linearRampToValueAtTime(velocity * 0.5, now + 0.1); // Gentle breath attack
        voiceGain.gain.exponentialRampToValueAtTime(0.001, now + (durationMs / 1000));
        break;
    }

    osc.frequency.setValueAtTime(frequency, now);

    // Audio graph wiring
    osc.connect(voiceGain);
    voiceGain.connect(this.masterGain);
    if (this.delayNode && this.currentReverb > 0) {
      voiceGain.connect(this.delayNode);
    }

    osc.start(now);
    const stopTime = now + (durationMs / 1000) + 0.1;
    osc.stop(stopTime);

    const voiceHandle = {
      stop: () => {
        try {
          voiceGain.gain.linearRampToValueAtTime(0.0001, (this.ctx?.currentTime || 0) + 0.05);
          setTimeout(() => {
            try {
              osc.stop();
              osc.disconnect();
            } catch {}
          }, 60);
        } catch {}
      }
    };

    this.activeVoices.set(frequency, voiceHandle);
    return voiceHandle;
  }

  public stopAllNotes(): void {
    for (const voice of this.activeVoices.values()) {
      voice.stop();
    }
    this.activeVoices.clear();
  }

  public getActiveVoiceCount(): number {
    return this.activeVoices.size;
  }
}
