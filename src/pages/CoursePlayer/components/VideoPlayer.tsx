import React, { useState } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  RotateCcw,
  RotateCw,
  Repeat,
  PictureInPicture2,
  Maximize,
  Sliders,
} from "lucide-react";

interface VideoPlayerProps {
  watermarkText: string;
  duration?: string;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = React.memo(({
  watermarkText,
  duration = "13:16",
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(25);

  return (
    <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800/80 group select-none">
      {/* Video Content Canvas */}
      <div
        onClick={() => setIsPlaying(!isPlaying)}
        className="w-full h-full flex items-center justify-center cursor-pointer bg-radial from-slate-900 to-black"
      >
        {!isPlaying && (
          <div className="w-16 h-16 rounded-full bg-violet-600/80 hover:bg-violet-600 text-white flex items-center justify-center pl-1 shadow-lg shadow-violet-900/40 transition-transform transform hover:scale-105">
            <Play className="w-8 h-8 fill-current" />
          </div>
        )}
      </div>

      {/* Dynamic Security Watermark */}
      <div className="absolute bottom-16 right-6 text-xs font-mono font-medium text-rose-500/85 pointer-events-none select-none drop-shadow-md">
        {watermarkText}
      </div>

      {/* Video Controls Bar */}
      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/75 to-transparent pt-6 pb-3 px-4">
        {/* Progress Scrubber */}
        <div
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pos = ((e.clientX - rect.left) / rect.width) * 100;
            setProgress(Math.max(0, Math.min(100, pos)));
          }}
          className="relative w-full h-1 bg-slate-700/80 rounded-full mb-3 cursor-pointer group/bar"
        >
          <div
            className="absolute top-0 left-0 h-full bg-violet-500 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md transition-all scale-0 group-hover/bar:scale-100"
            style={{ left: `calc(${progress}% - 6px)` }}
          />
        </div>

        {/* Controls Actions Row */}
        <div className="flex items-center justify-between text-white text-xs">
          {/* Left Controls */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              className="p-1 hover:text-violet-300 transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
            </button>
            <button type="button" className="p-1 text-slate-300 hover:text-white transition-colors cursor-pointer">
              <SkipBack className="w-3.5 h-3.5" />
            </button>
            <button type="button" className="p-1 text-slate-300 hover:text-white transition-colors cursor-pointer">
              <SkipForward className="w-3.5 h-3.5" />
            </button>
            <button type="button" className="p-1 text-slate-300 hover:text-white transition-colors cursor-pointer">
              <Volume2 className="w-4 h-4" />
            </button>
            <span className="text-[11px] text-slate-300 ml-1 font-mono">
              03:15 / {duration}
            </span>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-2.5 sm:gap-3 text-slate-300">
            <button type="button" title="Rewind 10s" className="hover:text-white transition-colors cursor-pointer">
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            <button type="button" title="Forward 10s" className="hover:text-white transition-colors cursor-pointer">
              <RotateCw className="w-3.5 h-3.5" />
            </button>
            <button type="button" title="Repeat" className="hover:text-white transition-colors cursor-pointer">
              <Repeat className="w-3.5 h-3.5" />
            </button>
            <button type="button" title="Picture in Picture" className="hover:text-white transition-colors cursor-pointer">
              <PictureInPicture2 className="w-3.5 h-3.5" />
            </button>
            <button type="button" title="Settings" className="hover:text-white transition-colors cursor-pointer">
              <Sliders className="w-3.5 h-3.5" />
            </button>
            <button type="button" title="Fullscreen" className="hover:text-white transition-colors cursor-pointer">
              <Maximize className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

VideoPlayer.displayName = "VideoPlayer";
export default VideoPlayer;

