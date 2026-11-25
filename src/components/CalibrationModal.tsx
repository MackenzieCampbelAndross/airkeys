import React from 'react';
import { useAirKeysStore } from '../core/airkeys_store';
import { X, Sliders, Shield } from 'lucide-react';

interface CalibrationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CalibrationModal: React.FC<CalibrationModalProps> = ({ isOpen, onClose }) => {
  const { calibration, updateCalibration } = useAirKeysStore();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
      <div className="bg-slate-900 border border-purple-500/30 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-5">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1 text-slate-400 hover:text-slate-100 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-purple-900/40 border border-purple-500/30 text-purple-300">
            <Sliders className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-100">Vision Calibration</h2>
            <p className="text-xs text-slate-400">Configure spatial hitzones and tap detection physics</p>
          </div>
        </div>

        <div className="space-y-4 text-xs">
          {/* Tap Zone Top */}
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Tap Zone Top Boundary</span>
              <span className="font-bold text-purple-400">{Math.round(calibration.tapZoneTop * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.3"
              max="0.8"
              step="0.05"
              value={calibration.tapZoneTop}
              onChange={(e) => updateCalibration({ tapZoneTop: parseFloat(e.target.value) })}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>

          {/* Tap Zone Bottom */}
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Tap Zone Bottom Boundary</span>
              <span className="font-bold text-purple-400">{Math.round(calibration.tapZoneBottom * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.7"
              max="1.0"
              step="0.05"
              value={calibration.tapZoneBottom}
              onChange={(e) => updateCalibration({ tapZoneBottom: parseFloat(e.target.value) })}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>

          {/* Gesture Sensitivity */}
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Gesture Sensitivity Velocity</span>
              <span className="font-bold text-purple-400">{calibration.sensitivity.toFixed(1)}x</span>
            </div>
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.1"
              value={calibration.sensitivity}
              onChange={(e) => updateCalibration({ sensitivity: parseFloat(e.target.value) })}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>

          {/* Trigger Cooldown */}
          <div>
            <div className="flex justify-between text-slate-300 mb-1">
              <span>Key Retrigger Cooldown</span>
              <span className="font-bold text-purple-400">{calibration.triggerCooldownMs} ms</span>
            </div>
            <input
              type="range"
              min="80"
              max="300"
              step="10"
              value={calibration.triggerCooldownMs}
              onChange={(e) => updateCalibration({ triggerCooldownMs: parseInt(e.target.value) })}
              className="w-full accent-purple-500 cursor-pointer"
            />
          </div>

          {/* Toggles */}
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-300">Show Hand Skeleton Overlay</span>
              <input
                type="checkbox"
                checked={calibration.showSkeleton}
                onChange={(e) => updateCalibration({ showSkeleton: e.target.checked })}
                className="rounded accent-purple-600 w-4 h-4"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="text-slate-300">Mirror Camera Feed</span>
              <input
                type="checkbox"
                checked={calibration.mirrorCamera}
                onChange={(e) => updateCalibration({ mirrorCamera: e.target.checked })}
                className="rounded accent-purple-600 w-4 h-4"
              />
            </label>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={onClose}
            className="w-full py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-purple-600/20"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
