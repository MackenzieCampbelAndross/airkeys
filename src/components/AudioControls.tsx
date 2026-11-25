import React from 'react';
import { useAirKeysStore } from '../core/airkeys_store';
import { InstrumentType, ScaleType, ChordType } from '../types';
import { Volume2, Sliders, Music, Waves, ChevronLeft, ChevronRight } from 'lucide-react';

const INSTRUMENTS: Array<{ type: InstrumentType; label: string; icon: string }> = [
  { type: 'PIANO', label: 'Grand Piano', icon: '🎹' },
  { type: 'SYNTH', label: 'Poly Synth', icon: '⚡' },
  { type: 'ORGAN', label: 'Pipe Organ', icon: '⛪' },
  { type: 'MARIMBA', label: 'Marimba', icon: '🪵' },
  { type: 'FLUTE', label: 'Wood Flute', icon: '🪈' }
];

const SCALES: Array<{ type: ScaleType; label: string }> = [
  { type: 'CHROMATIC', label: 'Chromatic (All Notes)' },
  { type: 'MAJOR', label: 'Major Scale' },
  { type: 'NATURAL_MINOR', label: 'Natural Minor' },
  { type: 'PENTATONIC', label: 'Pentatonic' },
  { type: 'BLUES', label: 'Blues Scale' }
];

const CHORDS: Array<{ type: ChordType; label: string }> = [
  { type: 'NONE', label: 'Single Notes' },
  { type: 'MAJOR', label: 'Major Triad (Root+3rd+5th)' },
  { type: 'MINOR', label: 'Minor Triad (Root+b3rd+5th)' },
  { type: 'SEVENTH', label: 'Dominant 7th' },
  { type: 'SUS4', label: 'Suspended 4th' }
];

export const AudioControls: React.FC = () => {
  const {
    instrument,
    setInstrument,
    startOctave,
    setStartOctave,
    scaleType,
    setScaleType,
    chordType,
    setChordType,
    volume,
    setVolume,
    reverb,
    setReverb
  } = useAirKeysStore();

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
      {/* Instrument Selector */}
      <div className="space-y-2">
        <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
          <Music className="w-3.5 h-3.5 text-purple-400" />
          <span>Active Instrument Sound</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {INSTRUMENTS.map((inst) => (
            <button
              key={inst.type}
              onClick={() => setInstrument(inst.type)}
              className={`p-3 rounded-2xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                instrument === inst.type
                  ? 'bg-purple-950/70 border-purple-500 text-purple-200 shadow-lg shadow-purple-900/30'
                  : 'bg-slate-800/80 border-slate-700/80 text-slate-300 hover:bg-slate-700/80'
              }`}
            >
              <span className="text-xl">{inst.icon}</span>
              <span>{inst.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Octave & Scales & Chords */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
        {/* Octave Shifter */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Octave Range</label>
          <div className="flex items-center justify-between p-1.5 bg-slate-950/80 border border-slate-800 rounded-xl">
            <button
              onClick={() => setStartOctave(startOctave - 1)}
              disabled={startOctave <= 1}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-xs text-purple-300">
              Octave {startOctave} – {startOctave + 1}
            </span>
            <button
              onClick={() => setStartOctave(startOctave + 1)}
              disabled={startOctave >= 6}
              className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 disabled:opacity-30"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scale Filter */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Scale Filter</label>
          <select
            value={scaleType}
            onChange={(e) => setScaleType(e.target.value as ScaleType)}
            className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-200 focus:ring-2 focus:ring-purple-500"
          >
            {SCALES.map((s) => (
              <option key={s.type} value={s.type}>
                {s.label}
              </option>
            ))}
          </select>
        </div>

        {/* Chord Mode */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">Polyphonic Chord Mode</label>
          <select
            value={chordType}
            onChange={(e) => setChordType(e.target.value as ChordType)}
            className="w-full px-3 py-2 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-200 focus:ring-2 focus:ring-purple-500"
          >
            {CHORDS.map((c) => (
              <option key={c.type} value={c.type}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Sound Synthesis Sliders: Volume & Reverb */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-800/80">
        <div>
          <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
            <span className="flex items-center gap-1">
              <Volume2 className="w-3.5 h-3.5 text-indigo-400" /> Master Volume
            </span>
            <span className="text-indigo-400 font-bold">{Math.round(volume * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full accent-purple-500 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs font-medium text-slate-300 mb-1">
            <span className="flex items-center gap-1">
              <Waves className="w-3.5 h-3.5 text-cyan-400" /> Spatial Reverb
            </span>
            <span className="text-cyan-400 font-bold">{Math.round(reverb * 100)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.05"
            value={reverb}
            onChange={(e) => setReverb(parseFloat(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
