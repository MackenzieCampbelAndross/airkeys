import { MusicalNote, PitchClass, ScaleType, ChordType } from '../types';

export const PITCH_CLASSES: PitchClass[] = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

export const BLACK_KEYS: Set<PitchClass> = new Set(['C#', 'D#', 'F#', 'G#', 'A#']);

export const SCALE_INTERVALS: Record<ScaleType, number[]> = {
  CHROMATIC: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11],
  MAJOR: [0, 2, 4, 5, 7, 9, 11],
  NATURAL_MINOR: [0, 2, 3, 5, 7, 8, 10],
  PENTATONIC: [0, 2, 4, 7, 9],
  BLUES: [0, 3, 5, 6, 7, 10]
};

export const CHORD_INTERVALS: Record<ChordType, number[]> = {
  NONE: [0],
  MAJOR: [0, 4, 7],
  MINOR: [0, 3, 7],
  SEVENTH: [0, 4, 7, 10],
  SUS4: [0, 5, 7]
};

export class ScaleEngine {
  /**
   * Convert MIDI note number to fundamental frequency (Hz) using A4 = 440Hz standard.
   */
  static midiToFrequency(midi: number): number {
    return parseFloat((440 * Math.pow(2, (midi - 69) / 12)).toFixed(2));
  }

  /**
   * Generate an individual note specification given pitch class and octave.
   */
  static createNote(pitch: PitchClass, octave: number): MusicalNote {
    const pitchIndex = PITCH_CLASSES.indexOf(pitch);
    const midi = (octave + 1) * 12 + pitchIndex;
    const frequency = this.midiToFrequency(midi);
    const isBlack = BLACK_KEYS.has(pitch);
    const name = `${pitch}${octave}`;

    return {
      midi,
      pitch,
      octave,
      frequency,
      isBlack,
      name
    };
  }

  /**
   * Generate keyboard keys for a given starting octave and count of octaves.
   */
  static generateKeyboard(startOctave = 4, octaveCount = 2): MusicalNote[] {
    const notes: MusicalNote[] = [];
    for (let o = 0; o < octaveCount; o++) {
      const currentOctave = startOctave + o;
      for (const pitch of PITCH_CLASSES) {
        notes.push(this.createNote(pitch, currentOctave));
      }
    }
    return notes;
  }

  /**
   * Filter notes to match an active musical scale rooted at rootPitch.
   */
  static filterByScale(
    notes: MusicalNote[],
    scaleType: ScaleType,
    rootPitch: PitchClass = 'C'
  ): MusicalNote[] {
    if (scaleType === 'CHROMATIC') return notes;

    const rootIndex = PITCH_CLASSES.indexOf(rootPitch);
    const allowedIntervals = new Set(
      SCALE_INTERVALS[scaleType].map((interval) => (rootIndex + interval) % 12)
    );

    return notes.filter((note) => {
      const pitchIndex = PITCH_CLASSES.indexOf(note.pitch);
      return allowedIntervals.has(pitchIndex);
    });
  }

  /**
   * Calculate chord frequencies given a root note and chord type.
   */
  static getChordNotes(rootNote: MusicalNote, chordType: ChordType): MusicalNote[] {
    const intervals = CHORD_INTERVALS[chordType];
    return intervals.map((semi) => {
      const newMidi = rootNote.midi + semi;
      const pitchIndex = newMidi % 12;
      const pitch = PITCH_CLASSES[pitchIndex];
      const octave = Math.floor(newMidi / 12) - 1;
      return {
        midi: newMidi,
        pitch,
        octave,
        frequency: this.midiToFrequency(newMidi),
        isBlack: BLACK_KEYS.has(pitch),
        name: `${pitch}${octave}`
      };
    });
  }
}
