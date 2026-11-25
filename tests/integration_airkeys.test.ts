import { describe, it, expect } from 'vitest';
import { ScaleEngine } from '../src/core/scale_engine';
import { AudioSynthesizer } from '../src/core/audio_synthesizer';
import { GestureTracker } from '../src/core/gesture_tracker';
import { RecordingEngine } from '../src/core/recording_engine';

describe('AirKeys End-to-End Vision and Audio Pipeline Integration', () => {
  it('detects hand tap, maps to key, synthesizes polyphonic audio, and records event', () => {
    // 1. Initialize core pipeline modules
    const keyboard = ScaleEngine.generateKeyboard(4, 2);
    const synth = new AudioSynthesizer();
    const tracker = new GestureTracker();
    const recorder = new RecordingEngine();

    // 2. Start performance recording
    recorder.startRecording();

    // 3. Simulate hand movement crossing into tap zone
    const simHand = tracker.generateSimulatedTap(0.15, 0.65);
    tracker.processHandFrame(simHand, keyboard, 1000);

    // Downward strike
    simHand.fingerTips.index.y = 0.72;
    const triggers = tracker.processHandFrame(simHand, keyboard, 1150);

    expect(triggers.length).toBeGreaterThan(0);
    const triggered = triggers[0];
    expect(triggered.note).toBeDefined();

    // 4. Synthesize Audio
    const voice = synth.playNote(triggered.note.frequency, 'MARIMBA', triggered.velocity);
    expect(voice).toBeDefined();

    // 5. Record Note Event
    recorder.recordNoteTrigger(
      triggered.note.name,
      triggered.note.midi,
      triggered.note.frequency,
      triggered.velocity,
      500
    );

    // 6. Stop and verify recording artifact
    const session = recorder.stopRecording('Live Gesture Session', 'MARIMBA');
    expect(session).toBeDefined();
    expect(session?.events.length).toBe(1);
    expect(session?.events[0].noteName).toBe(triggered.note.name);
    expect(session?.instrument).toBe('MARIMBA');
  });
});
