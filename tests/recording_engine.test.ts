import { describe, it, expect } from 'vitest';
import { RecordingEngine } from '../src/core/recording_engine';

describe('RecordingEngine', () => {
  it('records note triggers with timing metadata and returns structured recording', () => {
    const recorder = new RecordingEngine();
    expect(recorder.getIsRecording()).toBe(false);

    recorder.startRecording();
    expect(recorder.getIsRecording()).toBe(true);

    recorder.recordNoteTrigger('C4', 60, 261.63, 0.9, 500);
    recorder.recordNoteTrigger('G4', 67, 392.00, 0.8, 500);

    const recording = recorder.stopRecording('Improv Session 1', 'PIANO');
    expect(recorder.getIsRecording()).toBe(false);

    expect(recording).toBeDefined();
    expect(recording?.events.length).toBe(2);
    expect(recording?.events[0].noteName).toBe('C4');
    expect(recording?.events[1].noteName).toBe('G4');
    expect(recording?.instrument).toBe('PIANO');
  });

  it('manages playback sequencer state cleanly', () => {
    const recorder = new RecordingEngine();
    recorder.startRecording();
    recorder.recordNoteTrigger('A4', 69, 440, 0.9, 200);
    const rec = recorder.stopRecording()!;

    let triggeredCount = 0;
    recorder.playRecording(rec, () => {
      triggeredCount++;
    });

    expect(recorder.getIsPlaying()).toBe(true);
    recorder.stopPlayback();
    expect(recorder.getIsPlaying()).toBe(false);
  });
});
