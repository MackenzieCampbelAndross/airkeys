/**
 * Domain types and models for AirKeys (Vision-based Virtual Musical Keyboard).
 */

export type PitchClass = 'C' | 'C#' | 'D' | 'D#' | 'E' | 'F' | 'F#' | 'G' | 'G#' | 'A' | 'A#' | 'B';

export interface MusicalNote {
  midi: number;
  pitch: PitchClass;
  octave: number;
  frequency: number;
  isBlack: boolean;
  name: string; // e.g. "C4", "F#4"
}

export type InstrumentType = 'PIANO' | 'SYNTH' | 'ORGAN' | 'MARIMBA' | 'FLUTE';

export type ScaleType = 'CHROMATIC' | 'MAJOR' | 'NATURAL_MINOR' | 'PENTATONIC' | 'BLUES';

export type ChordType = 'NONE' | 'MAJOR' | 'MINOR' | 'SEVENTH' | 'SUS4';

export interface HandLandmark {
  x: number; // 0.0 to 1.0 normalized
  y: number; // 0.0 to 1.0 normalized
  z?: number;
}

export interface HandState {
  isDetected: boolean;
  fingerTips: {
    thumb: HandLandmark;
    index: HandLandmark;
    middle: HandLandmark;
    ring: HandLandmark;
    pinky: HandLandmark;
  };
  wrist: HandLandmark;
  activeTaps: Array<{
    finger: 'thumb' | 'index' | 'middle' | 'ring' | 'pinky';
    x: number;
    y: number;
    velocity: number;
  }>;
}

export interface CalibrationSettings {
  tapZoneTop: number; // Normalized Y boundary where keyboard interaction begins (e.g. 0.55)
  tapZoneBottom: number; // Normalized Y boundary (e.g. 0.95)
  sensitivity: number; // Velocity multiplier (1.0 to 3.0)
  triggerCooldownMs: number; // Prevent bounce retriggers (e.g. 150ms)
  mirrorCamera: boolean;
  showSkeleton: boolean;
}

export interface RecordedNoteEvent {
  noteName: string;
  midi: number;
  frequency: number;
  timeOffsetMs: number;
  durationMs: number;
  velocity: number;
}

export interface AudioRecording {
  id: string;
  title: string;
  instrument: InstrumentType;
  events: RecordedNoteEvent[];
  totalDurationMs: number;
  recordedAt: number;
}
