import React, { useState } from 'react';
import { useAirKeysStore } from './core/airkeys_store';
import { WebcamVisionOverlay } from './components/WebcamVisionOverlay';
import { PianoKeyboard } from './components/PianoKeyboard';
import { AudioControls } from './components/AudioControls';
import { RecorderControls } from './components/RecorderControls';
import { CalibrationModal } from './components/CalibrationModal';
import { Music, Sliders, Sparkles } from 'lucide-react';

export const App: React.FC = () => {
  const { instrument, startOctave, scaleType } = useAirKeysStore();
  const [isCalibrationOpen, setIsCalibrationOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-purple-600 selection:text-white">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-slate-900/80 backdrop-blur-md border-b border-purple-900/30 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Music className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-purple-300 via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
                  AirKeys
                </span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-purple-900/50 text-purple-300 border border-purple-500/30">
                  v1.0
                </span>
              </div>
              <p className="text-xs text-slate-400">Vision-Based Virtual Musical Keyboard</p>
            </div>
          </div>

          <div className="flex items-center space-x-3 text-xs">
            <div className="hidden sm:flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800">
              <span className="text-slate-400">Instrument:</span>
              <span className="font-bold text-purple-300">{instrument}</span>
              <span className="text-slate-600">•</span>
              <span className="text-slate-400">Scale:</span>
              <span className="font-bold text-cyan-300">{scaleType}</span>
            </div>

            <button
              onClick={() => setIsCalibrationOpen(true)}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 transition-all"
            >
              <Sliders className="w-3.5 h-3.5 text-purple-400" />
              <span>Vision Calibration</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio View */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 space-y-6">
        {/* Top: Computer Vision Tracker Feed */}
        <WebcamVisionOverlay />

        {/* Center: Polyphonic Virtual Piano Keyboard */}
        <PianoKeyboard />

        {/* Bottom Grid: Audio Synthesizer Controls & Performance Recorder */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <AudioControls />
          </div>
          <div className="lg:col-span-5">
            <RecorderControls />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-900 py-5 text-center text-xs text-slate-600 bg-slate-950/80">
        <p>AirKeys • Vision-Based Virtual Musical Keyboard • Autonomous Software Production Pipeline</p>
      </footer>

      {/* Calibration Modal */}
      <CalibrationModal isOpen={isCalibrationOpen} onClose={() => setIsCalibrationOpen(false)} />
    </div>
  );
};

export default App;
