import { create } from 'zustand';
import {
  MusicalNote,
  InstrumentType,
  ScaleType,
  ChordType,
  HandState,
  CalibrationSettings,
  AudioRecording
} from '../types';
import { ScaleEngine } from './scale_engine';
import { AudioSynthesizer } from './audio_synthesizer';
import { RecordingEngine } from './recording_engine';
import { GestureTracker } from './gesture_tracker';

interface AirKeysState {
  instrument: InstrumentType;
  startOctave: number;
  octaveCount: number;
  scaleType: ScaleType;
  chordType: ChordType;
  volume: number;
  reverb: number;
  keyboard: MusicalNote[];
  activeNoteNames: string[];
  recordings: AudioRecording[];
  isRecording: boolean;
  isPlaying: boolean;
  isCameraActive: boolean;
  calibration: CalibrationSettings;
  handState: HandState;

  // Singletons
  synth: AudioSynthesizer;
  recorder: RecordingEngine;
  tracker: GestureTracker;

  // Actions
  triggerNote: (note: MusicalNote, velocity?: number) => void;
  releaseNote: (note: MusicalNote) => void;
  setInstrument: (inst: InstrumentType) => void;
  setStartOctave: (octave: number) => void;
  setScaleType: (scale: ScaleType) => void;
  setChordType: (chord: ChordType) => void;
  setVolume: (vol: number) => void;
  setReverb: (rev: number) => void;
  setCameraActive: (active: boolean) => void;
  updateCalibration: (settings: Partial<CalibrationSettings>) => void;
  updateHandState: (handState: HandState) => void;
  startRecording: () => void;
  stopRecording: (title?: string) => void;
  playRecording: (recording: AudioRecording) => void;
  stopPlayback: () => void;
  deleteRecording: (id: string) => void;
}

const DEFAULT_KEYBOARD = ScaleEngine.generateKeyboard(4, 2);

const INITIAL_HAND_STATE: HandState = {
  isDetected: false,
  fingerTips: {
    thumb: { x: 0.5, y: 0.5 },
    index: { x: 0.5, y: 0.5 },
    middle: { x: 0.5, y: 0.5 },
    ring: { x: 0.5, y: 0.5 },
    pinky: { x: 0.5, y: 0.5 }
  },
  wrist: { x: 0.5, y: 0.7 },
  activeTaps: []
};

export const useAirKeysStore = create<AirKeysState>((set, get) => {
  const synth = new AudioSynthesizer();
  const recorder = new RecordingEngine();
  const tracker = new GestureTracker();

  return {
    instrument: 'PIANO',
    startOctave: 4,
    octaveCount: 2,
    scaleType: 'CHROMATIC',
    chordType: 'NONE',
    volume: 0.8,
    reverb: 0.25,
    keyboard: DEFAULT_KEYBOARD,
    activeNoteNames: [],
    recordings: [],
    isRecording: false,
    isPlaying: false,
    isCameraActive: true,
    calibration: tracker.getSettings(),
    handState: INITIAL_HAND_STATE,
    synth,
    recorder,
    tracker,

    triggerNote: (note: MusicalNote, velocity = 0.85) => {
      const { instrument, chordType, isRecording, recorder, synth } = get();
      const notesToPlay = chordType === 'NONE'
        ? [note]
        : ScaleEngine.getChordNotes(note, chordType);

      const newActiveNames: string[] = [];

      for (const n of notesToPlay) {
        synth.playNote(n.frequency, instrument, velocity, 900);
        newActiveNames.push(n.name);

        if (isRecording) {
          recorder.recordNoteTrigger(n.name, n.midi, n.frequency, velocity, 750);
        }
      }

      set((state) => ({
        activeNoteNames: Array.from(new Set([...state.activeNoteNames, ...newActiveNames]))
      }));

      // Auto release active visual highlight after 400ms
      setTimeout(() => {
        set((state) => ({
          activeNoteNames: state.activeNoteNames.filter((name) => !newActiveNames.includes(name))
        }));
      }, 400);
    },

    releaseNote: (note: MusicalNote) => {
      set((state) => ({
        activeNoteNames: state.activeNoteNames.filter((name) => name !== note.name)
      }));
    },

    setInstrument: (instrument) => set({ instrument }),

    setStartOctave: (startOctave) => {
      const clamped = Math.max(1, Math.min(6, startOctave));
      const keyboard = ScaleEngine.generateKeyboard(clamped, get().octaveCount);
      set({ startOctave: clamped, keyboard });
    },

    setScaleType: (scaleType) => set({ scaleType }),

    setChordType: (chordType) => set({ chordType }),

    setVolume: (volume) => {
      get().synth.setVolume(volume);
      set({ volume });
    },

    setReverb: (reverb) => {
      get().synth.setReverb(reverb);
      set({ reverb });
    },

    setCameraActive: (isCameraActive) => set({ isCameraActive }),

    updateCalibration: (settings) => {
      get().tracker.updateSettings(settings);
      set({ calibration: get().tracker.getSettings() });
    },

    updateHandState: (handState) => {
      set({ handState });
      // Process hand triggers against active keyboard
      const { keyboard, tracker, triggerNote } = get();
      const triggers = tracker.processHandFrame(handState, keyboard);
      for (const t of triggers) {
        triggerNote(t.note, t.velocity);
      }
    },

    startRecording: () => {
      get().recorder.startRecording();
      set({ isRecording: true });
    },

    stopRecording: (title = 'AirKeys Session') => {
      const rec = get().recorder.stopRecording(title, get().instrument);
      if (rec && rec.events.length > 0) {
        set((state) => ({
          isRecording: false,
          recordings: [rec, ...state.recordings]
        }));
      } else {
        set({ isRecording: false });
      }
    },

    playRecording: (recording) => {
      const { recorder, triggerNote } = get();
      set({ isPlaying: true });

      recorder.playRecording(
        recording,
        (ev) => {
          const matchedNote = get().keyboard.find((k) => k.name === ev.noteName) || {
            name: ev.noteName,
            midi: ev.midi,
            frequency: ev.frequency,
            pitch: 'C',
            octave: 4,
            isBlack: ev.noteName.includes('#')
          };
          triggerNote(matchedNote as MusicalNote, ev.velocity);
        },
        () => {
          set({ isPlaying: false });
        }
      );
    },

    stopPlayback: () => {
      get().recorder.stopPlayback();
      set({ isPlaying: false });
    },

    deleteRecording: (id) => {
      set((state) => ({
        recordings: state.recordings.filter((r) => r.id !== id)
      }));
    }
  };
});
