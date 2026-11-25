import { AudioRecording, RecordedNoteEvent, InstrumentType } from '../types';

export class RecordingEngine {
  private isRecording = false;
  private startTime = 0;
  private recordedEvents: RecordedNoteEvent[] = [];
  private playbackTimeoutIds: any[] = [];
  private isPlaying = false;

  public startRecording(): void {
    this.isRecording = true;
    this.startTime = Date.now();
    this.recordedEvents = [];
  }

  public recordNoteTrigger(
    noteName: string,
    midi: number,
    frequency: number,
    velocity = 0.8,
    durationMs = 600
  ): void {
    if (!this.isRecording) return;
    const timeOffsetMs = Date.now() - this.startTime;
    this.recordedEvents.push({
      noteName,
      midi,
      frequency,
      timeOffsetMs,
      durationMs,
      velocity
    });
  }

  public stopRecording(title = 'AirKeys Session', instrument: InstrumentType = 'PIANO'): AudioRecording | null {
    if (!this.isRecording) return null;
    this.isRecording = false;
    const totalDurationMs = Date.now() - this.startTime;

    const recording: AudioRecording = {
      id: `rec-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      title,
      instrument,
      events: [...this.recordedEvents],
      totalDurationMs,
      recordedAt: Date.now()
    };

    return recording;
  }

  public playRecording(
    recording: AudioRecording,
    onNoteTrigger: (event: RecordedNoteEvent) => void,
    onComplete?: () => void
  ): void {
    this.stopPlayback();
    this.isPlaying = true;

    for (const ev of recording.events) {
      const tid = setTimeout(() => {
        if (this.isPlaying) {
          onNoteTrigger(ev);
        }
      }, ev.timeOffsetMs);
      this.playbackTimeoutIds.push(tid);
    }

    const endTid = setTimeout(() => {
      this.isPlaying = false;
      if (onComplete) onComplete();
    }, recording.totalDurationMs + 200);

    this.playbackTimeoutIds.push(endTid);
  }

  public stopPlayback(): void {
    this.isPlaying = false;
    for (const tid of this.playbackTimeoutIds) {
      clearTimeout(tid);
    }
    this.playbackTimeoutIds = [];
  }

  public getIsRecording(): boolean {
    return this.isRecording;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }
}
