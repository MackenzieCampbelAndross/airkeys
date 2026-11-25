import { HandState, CalibrationSettings, MusicalNote } from '../types';

export class GestureTracker {
  private settings: CalibrationSettings;
  private previousY: Record<string, number> = {};
  private lastTriggerTime: Record<string, number> = {};

  constructor(settings?: Partial<CalibrationSettings>) {
    this.settings = {
      tapZoneTop: 0.60,
      tapZoneBottom: 0.95,
      sensitivity: 1.5,
      triggerCooldownMs: 140,
      mirrorCamera: true,
      showSkeleton: true,
      ...settings
    };
  }

  public getSettings(): CalibrationSettings {
    return { ...this.settings };
  }

  public updateSettings(updates: Partial<CalibrationSettings>): void {
    this.settings = { ...this.settings, ...updates };
  }

  /**
   * Determine if a normalized (x, y) point intersects with a piano key on the horizontal virtual keyboard.
   */
  public mapPointToKey(x: number, y: number, keyboard: MusicalNote[]): MusicalNote | null {
    if (y < this.settings.tapZoneTop || y > this.settings.tapZoneBottom) {
      return null;
    }

    if (keyboard.length === 0) return null;

    // Filter white keys for natural width distribution
    const whiteKeys = keyboard.filter((k) => !k.isBlack);
    const blackKeys = keyboard.filter((k) => k.isBlack);

    const whiteKeyWidth = 1.0 / whiteKeys.length;

    // Check black keys first (they render in front on upper half)
    if (y <= this.settings.tapZoneTop + (this.settings.tapZoneBottom - this.settings.tapZoneTop) * 0.6) {
      for (const bKey of blackKeys) {
        // Approximate position between white keys
        const precedingWhiteIndex = whiteKeys.findIndex((w) => w.midi === bKey.midi - 1);
        if (precedingWhiteIndex !== -1) {
          const bKeyCenterX = (precedingWhiteIndex + 1) * whiteKeyWidth;
          const bKeyHalfWidth = whiteKeyWidth * 0.32;
          if (x >= bKeyCenterX - bKeyHalfWidth && x <= bKeyCenterX + bKeyHalfWidth) {
            return bKey;
          }
        }
      }
    }

    // Check white keys
    const index = Math.floor(x / whiteKeyWidth);
    if (index >= 0 && index < whiteKeys.length) {
      return whiteKeys[index];
    }

    return null;
  }

  /**
   * Evaluate hand state and identify triggered notes with downward tap velocity.
   */
  public processHandFrame(
    handState: HandState,
    keyboard: MusicalNote[],
    now = Date.now()
  ): Array<{ note: MusicalNote; finger: string; velocity: number }> {
    if (!handState.isDetected) return [];

    const triggers: Array<{ note: MusicalNote; finger: string; velocity: number }> = [];
    const fingers = Object.entries(handState.fingerTips) as Array<[
      keyof HandState['fingerTips'],
      { x: number; y: number }
    ]>;

    for (const [fingerName, pt] of fingers) {
      const prevY = this.previousY[fingerName] ?? pt.y;
      const lastTrigger = this.lastTriggerTime[fingerName] ?? 0;
      const deltaY = pt.y - prevY; // Downward motion is positive delta-Y

      // Tap condition: fingertip inside tap zone + moving downward + cooldown passed
      if (
        pt.y >= this.settings.tapZoneTop &&
        pt.y <= this.settings.tapZoneBottom &&
        deltaY > 0.015 &&
        now - lastTrigger >= this.settings.triggerCooldownMs
      ) {
        const hitKey = this.mapPointToKey(pt.x, pt.y, keyboard);
        if (hitKey) {
          const velocity = Math.min(1.0, Math.max(0.4, deltaY * 20 * this.settings.sensitivity));
          triggers.push({ note: hitKey, finger: fingerName, velocity });
          this.lastTriggerTime[fingerName] = now;
        }
      }

      this.previousY[fingerName] = pt.y;
    }

    return triggers;
  }

  /**
   * Synthetic hand generator for testing and desktop simulation when webcam is absent.
   */
  public generateSimulatedTap(x: number, y: number): HandState {
    return {
      isDetected: true,
      fingerTips: {
        thumb: { x: x - 0.08, y: y + 0.02 },
        index: { x, y },
        middle: { x: x + 0.03, y: y - 0.02 },
        ring: { x: x + 0.06, y: y + 0.01 },
        pinky: { x: x + 0.09, y: y + 0.04 }
      },
      wrist: { x: x - 0.02, y: y - 0.2 },
      activeTaps: [
        {
          finger: 'index',
          x,
          y,
          velocity: 0.85
        }
      ]
    };
  }
}
