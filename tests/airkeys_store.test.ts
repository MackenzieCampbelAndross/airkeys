import { describe, it, expect, beforeEach } from 'vitest';
import { useAirKeysStore } from '../src/core/airkeys_store';
import { ScaleEngine } from '../src/core/scale_engine';

describe('useAirKeysStore', () => {
  beforeEach(() => {
    useAirKeysStore.setState({
      instrument: 'PIANO',
      startOctave: 4,
      scaleType: 'CHROMATIC',
      chordType: 'NONE',
      activeNoteNames: [],
      recordings: [],
      isRecording: false,
      isPlaying: false
    });
  });

  it('triggers and releases notes updating active note indicators', () => {
    const c4 = ScaleEngine.createNote('C', 4);
    useAirKeysStore.getState().triggerNote(c4);

    expect(useAirKeysStore.getState().activeNoteNames).toContain('C4');

    useAirKeysStore.getState().releaseNote(c4);
    expect(useAirKeysStore.getState().activeNoteNames).not.toContain('C4');
  });

  it('changes octave range and regenerates keyboard keys', () => {
    expect(useAirKeysStore.getState().keyboard[0].name).toBe('C4');

    useAirKeysStore.getState().setStartOctave(3);
    expect(useAirKeysStore.getState().startOctave).toBe(3);
    expect(useAirKeysStore.getState().keyboard[0].name).toBe('C3');
  });

  it('manages performance recording lifecycle', () => {
    useAirKeysStore.getState().startRecording();
    expect(useAirKeysStore.getState().isRecording).toBe(true);

    const note = ScaleEngine.createNote('E', 4);
    useAirKeysStore.getState().triggerNote(note);

    useAirKeysStore.getState().stopRecording('Test Session');
    expect(useAirKeysStore.getState().isRecording).toBe(false);
    expect(useAirKeysStore.getState().recordings.length).toBe(1);
    expect(useAirKeysStore.getState().recordings[0].title).toBe('Test Session');
  });
});
