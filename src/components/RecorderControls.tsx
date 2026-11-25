import React, { useState } from 'react';
import { useAirKeysStore } from '../core/airkeys_store';
import { Circle, Square, Play, Trash2, Mic, Clock, ListMusic } from 'lucide-react';

export const RecorderControls: React.FC = () => {
  const {
    isRecording,
    isPlaying,
    startRecording,
    stopRecording,
    playRecording,
    stopPlayback,
    recordings,
    deleteRecording
  } = useAirKeysStore();

  const [sessionTitle, setSessionTitle] = useState('');

  const handleToggleRecord = () => {
    if (isRecording) {
      stopRecording(sessionTitle.trim() || 'AirKeys Improv');
      setSessionTitle('');
    } else {
      startRecording();
    }
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-purple-900/40 border border-purple-500/30 text-purple-300">
            <Mic className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100">Performance Recorder</h3>
            <p className="text-xs text-slate-400">Capture polyphonic gestures and replay recordings</p>
          </div>
        </div>

        {/* Record / Stop Button */}
        <div className="flex items-center gap-2">
          {isRecording && (
            <input
              type="text"
              placeholder="Session name..."
              value={sessionTitle}
              onChange={(e) => setSessionTitle(e.target.value)}
              className="px-3 py-1.5 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-100"
            />
          )}

          <button
            onClick={handleToggleRecord}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 shadow-lg transition-all ${
              isRecording
                ? 'bg-rose-600 hover:bg-rose-500 text-white animate-pulse'
                : 'bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white'
            }`}
          >
            {isRecording ? <Square className="w-4 h-4 fill-current" /> : <Circle className="w-4 h-4 fill-rose-400 text-rose-400" />}
            <span>{isRecording ? 'Stop Recording' : 'Start Recording'}</span>
          </button>
        </div>
      </div>

      {/* Recorded Performances List */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <ListMusic className="w-3.5 h-3.5 text-purple-400" />
          <span>Recorded Sessions ({recordings.length})</span>
        </div>

        {recordings.length === 0 ? (
          <p className="text-xs text-slate-500 italic py-2">
            No recordings yet. Click "Start Recording" to capture your performance.
          </p>
        ) : (
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {recordings.map((rec) => (
              <div
                key={rec.id}
                className="p-3 bg-slate-950/60 rounded-2xl border border-slate-800/80 flex items-center justify-between text-xs hover:border-purple-500/40 transition-colors"
              >
                <div>
                  <div className="font-semibold text-slate-200">{rec.title}</div>
                  <div className="text-[10px] text-slate-400 mt-0.5 flex items-center gap-2">
                    <span className="capitalize text-purple-400">{rec.instrument}</span>
                    <span>•</span>
                    <span>{rec.events.length} notes</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5">
                      <Clock className="w-3 h-3" />
                      {(rec.totalDurationMs / 1000).toFixed(1)}s
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => (isPlaying ? stopPlayback() : playRecording(rec))}
                    className="p-2 rounded-xl bg-purple-950/60 hover:bg-purple-900 text-purple-300 border border-purple-700/50 flex items-center gap-1 font-semibold"
                    title={isPlaying ? 'Stop playback' : 'Play recording'}
                  >
                    {isPlaying ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    <span>{isPlaying ? 'Stop' : 'Play'}</span>
                  </button>

                  <button
                    onClick={() => deleteRecording(rec.id)}
                    className="p-2 rounded-xl text-slate-500 hover:text-rose-400 hover:bg-slate-900 transition-colors"
                    title="Delete recording"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
