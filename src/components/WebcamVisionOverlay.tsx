import React, { useRef, useEffect } from 'react';
import { useAirKeysStore } from '../core/airkeys_store';
import { Camera, CameraOff, Sparkles, Activity } from 'lucide-react';

export const WebcamVisionOverlay: React.FC = () => {
  const {
    isCameraActive,
    setCameraActive,
    handState,
    updateHandState,
    calibration,
    tracker
  } = useAirKeysStore();

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Render hand landmarks on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);

    // Draw tap zone trigger boundary
    const tapTopY = calibration.tapZoneTop * h;
    const tapBottomY = calibration.tapZoneBottom * h;

    ctx.fillStyle = 'rgba(168, 85, 247, 0.08)';
    ctx.fillRect(0, tapTopY, w, tapBottomY - tapTopY);

    ctx.strokeStyle = 'rgba(168, 85, 247, 0.5)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 6]);
    ctx.beginPath();
    ctx.moveTo(0, tapTopY);
    ctx.lineTo(w, tapTopY);
    ctx.moveTo(0, tapBottomY);
    ctx.lineTo(w, tapBottomY);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw Tap Zone Label
    ctx.fillStyle = 'rgba(168, 85, 247, 0.7)';
    ctx.font = '10px monospace';
    ctx.fillText('▼ AIR GESTURE TRIGGER ZONE ▼', 20, tapTopY + 15);

    if (!handState.isDetected) return;

    // Connect fingertips to wrist (Skeleton lines)
    if (calibration.showSkeleton) {
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.4)';
      ctx.lineWidth = 1.5;
      const wx = handState.wrist.x * w;
      const wy = handState.wrist.y * h;

      for (const pt of Object.values(handState.fingerTips)) {
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.lineTo(pt.x * w, pt.y * h);
        ctx.stroke();
      }
    }

    // Draw Fingertip nodes
    const colors = ['#f43f5e', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
    Object.values(handState.fingerTips).forEach((pt, idx) => {
      const px = pt.x * w;
      const py = pt.y * h;
      const isInZone = pt.y >= calibration.tapZoneTop && pt.y <= calibration.tapZoneBottom;

      ctx.fillStyle = isInZone ? '#ec4899' : colors[idx % colors.length];
      ctx.beginPath();
      ctx.arc(px, py, isInZone ? 9 : 6, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });
  }, [handState, calibration]);

  const handleSimulateTap = (relativeX: number) => {
    // Generate a downward tap gesture crossing the tap zone
    const tapY = calibration.tapZoneTop + 0.08;
    const simHand = tracker.generateSimulatedTap(relativeX, tapY);
    updateHandState(simHand);
  };

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    handleSimulateTap(x);
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-5 shadow-2xl relative overflow-hidden flex flex-col space-y-4">
      {/* Vision Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <div className="p-2 rounded-xl bg-purple-900/40 border border-purple-500/30 text-purple-300">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
              <span>Vision Tracking Engine</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            </h3>
            <p className="text-xs text-slate-400">
              {handState.isDetected ? 'Hand landmark geometry locked' : 'Awaiting gesture input or simulated tap'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setCameraActive(!isCameraActive)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-all ${
              isCameraActive
                ? 'bg-purple-950/60 border-purple-500/40 text-purple-300 hover:bg-purple-900/50'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            {isCameraActive ? <Camera className="w-3.5 h-3.5 text-purple-400" /> : <CameraOff className="w-3.5 h-3.5" />}
            <span>{isCameraActive ? 'Camera Feed Active' : 'Camera Muted'}</span>
          </button>
        </div>
      </div>

      {/* Vision Canvas Area */}
      <div className="relative h-60 w-full bg-slate-950 rounded-2xl border border-slate-800/80 overflow-hidden shadow-inner flex items-center justify-center">
        {/* Backdrop simulation pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e1b4b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

        <canvas
          ref={canvasRef}
          width={640}
          height={320}
          onClick={handleCanvasClick}
          className="w-full h-full object-cover cursor-crosshair z-10"
        />

        {/* Quick Tap Simulation Bar */}
        <div className="absolute bottom-3 left-4 right-4 z-20 flex justify-between items-center text-xs">
          <span className="text-[11px] text-slate-400 hidden sm:inline">
            Click anywhere in the frame to trigger a vision tap event
          </span>
          <div className="flex gap-2 ml-auto">
            <button
              onClick={() => handleSimulateTap(0.25)}
              className="px-2.5 py-1 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-700/50 text-indigo-200 text-xs font-semibold flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" /> Tap Low C
            </button>
            <button
              onClick={() => handleSimulateTap(0.5)}
              className="px-2.5 py-1 rounded-lg bg-purple-950/80 hover:bg-purple-900 border border-purple-700/50 text-purple-200 text-xs font-semibold flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" /> Tap Mid G
            </button>
            <button
              onClick={() => handleSimulateTap(0.75)}
              className="px-2.5 py-1 rounded-lg bg-cyan-950/80 hover:bg-cyan-900 border border-cyan-700/50 text-cyan-200 text-xs font-semibold flex items-center gap-1"
            >
              <Sparkles className="w-3 h-3" /> Tap High C
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
