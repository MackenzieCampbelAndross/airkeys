import React from 'react';
import { useAirKeysStore } from '../core/airkeys_store';
import { ScaleEngine } from '../core/scale_engine';
import { MusicalNote } from '../types';

export const PianoKeyboard: React.FC = () => {
  const { keyboard, activeNoteNames, triggerNote, scaleType } = useAirKeysStore();

  // White keys vs Black keys layout
  const whiteKeys = keyboard.filter((k) => !k.isBlack);
  const blackKeys = keyboard.filter((k) => k.isBlack);

  const scaleFilteredNotes = ScaleEngine.filterByScale(keyboard, scaleType);
  const scaleAllowedMidis = new Set(scaleFilteredNotes.map((n) => n.midi));

  return (
    <div className="w-full bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl relative select-none">
      <div className="flex items-center justify-between text-xs text-slate-400 mb-3 px-2">
        <span className="font-semibold text-slate-300">Virtual Touch & Vision Keyboard ({keyboard.length} Keys)</span>
        <span>Tap or gesture downward over keys to trigger</span>
      </div>

      {/* Keyboard Shell */}
      <div className="relative h-64 w-full bg-slate-950 rounded-2xl overflow-hidden border-4 border-slate-950 shadow-inner flex">
        {/* Render White Keys */}
        {whiteKeys.map((note) => {
          const isActive = activeNoteNames.includes(note.name);
          const inScale = scaleAllowedMidis.has(note.midi);

          return (
            <button
              key={note.name}
              onMouseDown={() => triggerNote(note)}
              className={`flex-1 h-full rounded-b-xl border-r border-slate-300/40 relative flex flex-col justify-end items-center pb-4 transition-all duration-100 ${
                isActive
                  ? 'bg-gradient-to-t from-purple-500 to-indigo-300 text-slate-950 scale-y-[0.98] shadow-lg shadow-purple-500/50'
                  : inScale
                  ? 'bg-gradient-to-t from-slate-100 via-white to-slate-200 hover:bg-slate-50 text-slate-700 active:bg-purple-200'
                  : 'bg-slate-300 text-slate-400 opacity-60'
              }`}
            >
              <span className="text-[11px] font-bold tracking-tight">{note.name}</span>
            </button>
          );
        })}

        {/* Render Black Keys Overlay */}
        <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none">
          {blackKeys.map((note) => {
            const isActive = activeNoteNames.includes(note.name);
            const inScale = scaleAllowedMidis.has(note.midi);

            // Compute horizontal percentage placement based on preceding white key
            const precedingWhiteIndex = whiteKeys.findIndex((w) => w.midi === note.midi - 1);
            if (precedingWhiteIndex === -1) return null;

            const whiteKeyWidthPercent = 100 / whiteKeys.length;
            const leftPercent = (precedingWhiteIndex + 1) * whiteKeyWidthPercent - (whiteKeyWidthPercent * 0.32);
            const widthPercent = whiteKeyWidthPercent * 0.64;

            return (
              <button
                key={note.name}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  triggerNote(note);
                }}
                style={{
                  left: `${leftPercent}%`,
                  width: `${widthPercent}%`
                }}
                className={`absolute top-0 h-full rounded-b-lg pointer-events-auto shadow-2xl transition-all duration-100 z-20 flex flex-col justify-end items-center pb-3 ${
                  isActive
                    ? 'bg-gradient-to-t from-cyan-400 to-purple-500 text-slate-950 shadow-cyan-400/50 scale-y-[0.97]'
                    : inScale
                    ? 'bg-gradient-to-t from-slate-900 via-slate-800 to-slate-950 hover:bg-slate-800 border-x border-b border-slate-700 text-slate-300'
                    : 'bg-slate-950 border-x border-b border-slate-800 text-slate-600 opacity-50'
                }`}
              >
                <span className="text-[10px] font-semibold">{note.pitch}</span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
