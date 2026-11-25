import { describe, it, expect } from 'vitest';
import { GestureTracker } from '../src/core/gesture_tracker';
import { ScaleEngine } from '../src/core/scale_engine';

describe('GestureTracker', () => {
  const tracker = new GestureTracker({
    tapZoneTop: 0.6,
    tapZoneBottom: 0.95,
    sensitivity: 1.5,
    triggerCooldownMs: 100
  });

  const keyboard = ScaleEngine.generateKeyboard(4, 2);

  it('maps normalized coordinates to piano keys within tap zone', () => {
    // Top-left within keyboard
    const key = tracker.mapPointToKey(0.02, 0.75, keyboard);
    expect(key).toBeDefined();
    expect(key?.name).toBe('C4');

    // Outside tap zone (too high)
    const outOfBounds = tracker.mapPointToKey(0.02, 0.2, keyboard);
    expect(outOfBounds).toBeNull();
  });

  it('detects downward tap gestures and calculates velocity', () => {
    const simHand = tracker.generateSimulatedTap(0.05, 0.72);
    // First frame initializes previous Y
    tracker.processHandFrame(simHand, keyboard, 1000);

    // Second frame downward displacement (0.72 -> 0.76)
    simHand.fingerTips.index.y = 0.76;
    const triggers = tracker.processHandFrame(simHand, keyboard, 1150);

    expect(triggers.length).toBeGreaterThan(0);
    expect(triggers[0].note).toBeDefined();
    expect(triggers[0].velocity).toBeGreaterThan(0);
  });

  it('updates calibration parameters', () => {
    tracker.updateSettings({ sensitivity: 2.5, tapZoneTop: 0.5 });
    const settings = tracker.getSettings();
    expect(settings.sensitivity).toBe(2.5);
    expect(settings.tapZoneTop).toBe(0.5);
  });
});
