import { describe, it, expect } from 'vitest';
import { ScaleEngine } from '../src/core/scale_engine';

describe('ScaleEngine', () => {
  it('computes exact musical frequencies for MIDI pitches', () => {
    // A4 (MIDI 69) standard is 440 Hz
    expect(ScaleEngine.midiToFrequency(69)).toBe(440);
    // A5 (MIDI 81) is 880 Hz
    expect(ScaleEngine.midiToFrequency(81)).toBe(880);
    // Middle C (C4, MIDI 60) is ~261.63 Hz
    expect(ScaleEngine.midiToFrequency(60)).toBeCloseTo(261.63, 1);
  });

  it('generates multi-octave keyboard models', () => {
    const keyboard = ScaleEngine.generateKeyboard(4, 2); // C4 to B5 (24 notes)
    expect(keyboard.length).toBe(24);
    expect(keyboard[0].name).toBe('C4');
    expect(keyboard[keyboard.length - 1].name).toBe('B5');

    const whiteKeys = keyboard.filter((k) => !k.isBlack);
    const blackKeys = keyboard.filter((k) => k.isBlack);
    expect(whiteKeys.length).toBe(14); // 7 per octave * 2
    expect(blackKeys.length).toBe(10); // 5 per octave * 2
  });

  it('filters notes accurately by scale intervals', () => {
    const keyboard = ScaleEngine.generateKeyboard(4, 1); // 12 notes C4 to B4
    const majorNotes = ScaleEngine.filterByScale(keyboard, 'MAJOR', 'C');

    // C Major has 7 notes: C, D, E, F, G, A, B (no sharps)
    expect(majorNotes.length).toBe(7);
    expect(majorNotes.every((n) => !n.isBlack)).toBe(true);

    const pentatonicNotes = ScaleEngine.filterByScale(keyboard, 'PENTATONIC', 'C');
    // C Pentatonic has 5 notes: C, D, E, G, A
    expect(pentatonicNotes.length).toBe(5);
  });

  it('generates polyphonic chord notes correctly', () => {
    const c4 = ScaleEngine.createNote('C', 4); // C4 (MIDI 60)
    const cMajor = ScaleEngine.getChordNotes(c4, 'MAJOR');

    expect(cMajor.length).toBe(3);
    expect(cMajor.map((n) => n.pitch)).toEqual(['C', 'E', 'G']);

    const cMinor = ScaleEngine.getChordNotes(c4, 'MINOR');
    expect(cMinor.map((n) => n.pitch)).toEqual(['C', 'D#', 'G']);
  });
});
