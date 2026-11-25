import { describe, it, expect } from 'vitest';
import { AudioSynthesizer } from '../src/core/audio_synthesizer';

describe('AudioSynthesizer', () => {
  it('manages polyphonic note triggering safely in headless environments', () => {
    const synth = new AudioSynthesizer();
    synth.setVolume(0.9);
    synth.setReverb(0.4);

    const voice = synth.playNote(440, 'PIANO', 0.8, 500);
    expect(voice).toBeDefined();
    expect(typeof voice.stop).toBe('function');

    expect(synth.getActiveVoiceCount()).toBeGreaterThan(0);
    synth.stopAllNotes();
    expect(synth.getActiveVoiceCount()).toBe(0);
  });

  it('supports multiple instrument timbres without throwing', () => {
    const synth = new AudioSynthesizer();
    const instruments = ['PIANO', 'SYNTH', 'ORGAN', 'MARIMBA', 'FLUTE'] as const;

    for (const inst of instruments) {
      const v = synth.playNote(261.63, inst);
      expect(v).toBeDefined();
    }
    synth.stopAllNotes();
  });
});
