import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  Volume1,
  VolumeX,
  RotateCcw,
  RotateCw,
  PictureInPicture2,
  Maximize,
  Minimize,
  Sliders,
  Check,
} from "lucide-react";

interface VideoPlayerProps {
  watermarkText: string;
  duration?: string;
  videoUrl?: string;
  title?: string;
  seekTarget?: { time: number; id: number } | null;
  onTimeUpdate?: (seconds: number) => void;
  onPrevious?: () => void;
  onNext?: () => void;
  onEnded?: () => void;
}

const PLAYBACK_SPEEDS = [0.5, 0.75, 1, 1.25, 1.5, 2];

export const VideoPlayer: React.FC<VideoPlayerProps> = React.memo(({
  watermarkText,
  duration = "13:16",
  videoUrl,
  title = "Lesson Video",
  seekTarget,
  onTimeUpdate,
  onPrevious,
  onNext,
  onEnded,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showSpeedMenu, setShowSpeedMenu] = useState(false);
  const [isHoveringVolume, setIsHoveringVolume] = useState(false);

  const isYouTube = Boolean(
    videoUrl &&
      (videoUrl.includes("youtube.com") ||
        videoUrl.includes("youtu.be") ||
        videoUrl.includes("/embed/"))
  );

  // Parse duration prop string (e.g. "13:16" or "01:20:00") into seconds as initial total duration
  useEffect(() => {
    if (duration && totalDuration === 0) {
      const parts = duration.split(":").map((p) => parseInt(p, 10));
      if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
        setTotalDuration(parts[0] * 60 + parts[1]);
      } else if (parts.length === 3) {
        setTotalDuration(parts[0] * 3600 + parts[1] * 60 + parts[2]);
      }
    }
  }, [duration, totalDuration]);

  // Reset playback on lesson videoUrl change
  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
    }
  }, [videoUrl]);

  // Helper to send messages to YouTube iframe API
  const sendYouTubeCommand = useCallback(
    (func: string, args: any[] = []) => {
      if (iframeRef.current?.contentWindow) {
        iframeRef.current.contentWindow.postMessage(
          JSON.stringify({ event: "command", func, args }),
          "*"
        );
      }
    },
    []
  );

  // Handle external seek triggers (e.g., from transcript timestamps)
  useEffect(() => {
    if (seekTarget && typeof seekTarget.time === "number") {
      const targetSeconds = seekTarget.time;
      setCurrentTime(targetSeconds);
      if (isYouTube) {
        sendYouTubeCommand("seekTo", [targetSeconds, true]);
        sendYouTubeCommand("playVideo");
        setIsPlaying(true);
      } else if (videoRef.current) {
        videoRef.current.currentTime = targetSeconds;
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  }, [seekTarget, isYouTube, sendYouTubeCommand]);

  // Format seconds to mm:ss or hh:mm:ss
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return "00:00";
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = Math.floor(secs % 60);

    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
        .toString()
        .padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}`;
  };

  // Play / Pause toggle
  const togglePlay = useCallback(() => {
    if (isYouTube) {
      if (isPlaying) {
        sendYouTubeCommand("pauseVideo");
        setIsPlaying(false);
      } else {
        sendYouTubeCommand("playVideo");
        setIsPlaying(true);
      }
      return;
    }

    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }
    }
  }, [isPlaying, isYouTube, sendYouTubeCommand]);

  // Time update from HTML5 video element
  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const cur = videoRef.current.currentTime;
      setCurrentTime(cur);
      onTimeUpdate?.(cur);
      if (videoRef.current.duration && !isNaN(videoRef.current.duration)) {
        setTotalDuration(videoRef.current.duration);
      }
    }
  };

  // Loaded metadata
  const handleLoadedMetadata = () => {
    if (videoRef.current && videoRef.current.duration) {
      setTotalDuration(videoRef.current.duration);
    }
  };

  // Seek handler for scrubber
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetSeconds = clickRatio * (totalDuration || 1);

    setCurrentTime(targetSeconds);

    if (isYouTube) {
      sendYouTubeCommand("seekTo", [targetSeconds, true]);
      return;
    }

    if (videoRef.current) {
      videoRef.current.currentTime = targetSeconds;
    }
  };

  // 10s Rewind / Forward
  const handleRewind10 = () => {
    const nextTime = Math.max(0, currentTime - 10);
    setCurrentTime(nextTime);
    if (isYouTube) {
      sendYouTubeCommand("seekTo", [nextTime, true]);
    } else if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  const handleForward10 = () => {
    const maxDur = totalDuration || 99999;
    const nextTime = Math.min(maxDur, currentTime + 10);
    setCurrentTime(nextTime);
    if (isYouTube) {
      sendYouTubeCommand("seekTo", [nextTime, true]);
    } else if (videoRef.current) {
      videoRef.current.currentTime = nextTime;
    }
  };

  // Volume & Mute control
  const handleVolumeChange = (newVol: number) => {
    setVolume(newVol);
    setIsMuted(newVol === 0);
    if (videoRef.current) {
      videoRef.current.volume = newVol;
      videoRef.current.muted = newVol === 0;
    }
    if (isYouTube) {
      sendYouTubeCommand("setVolume", [newVol * 100]);
      if (newVol === 0) sendYouTubeCommand("mute");
      else sendYouTubeCommand("unMute");
    }
  };

  const toggleMute = () => {
    if (isMuted) {
      setIsMuted(false);
      const restoredVol = volume || 0.8;
      if (videoRef.current) {
        videoRef.current.muted = false;
        videoRef.current.volume = restoredVol;
      }
      if (isYouTube) {
        sendYouTubeCommand("unMute");
        sendYouTubeCommand("setVolume", [restoredVol * 100]);
      }
    } else {
      setIsMuted(true);
      if (videoRef.current) videoRef.current.muted = true;
      if (isYouTube) sendYouTubeCommand("mute");
    }
  };

  // Playback speed
  const handleSpeedSelect = (speed: number) => {
    setPlaybackSpeed(speed);
    setShowSpeedMenu(false);
    if (videoRef.current) {
      videoRef.current.playbackRate = speed;
    }
    if (isYouTube) {
      sendYouTubeCommand("setPlaybackRate", [speed]);
    }
  };

  // Picture in Picture
  const handleTogglePiP = async () => {
    if (!videoRef.current) return;
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (document.pictureInPictureEnabled) {
        await videoRef.current.requestPictureInPicture();
      }
    } catch {
      // Ignored if PiP not supported
    }
  };

  // Fullscreen
  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current
        .requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch(() => {});
    } else {
      document
        .exitFullscreen()
        .then(() => setIsFullscreen(false))
        .catch(() => {});
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  // Auto-hide controls during active playback
  const handleMouseMove = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);

    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
        setShowSpeedMenu(false);
      }, 2500);
    }
  };

  useEffect(() => {
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, []);

  const progressPercent =
    totalDuration > 0
      ? Math.min(100, Math.max(0, (currentTime / totalDuration) * 100))
      : 0;

  // Construct embed URL for YouTube with hidden native chrome and JS API enabled
  const youtubeEmbedUrl = React.useMemo(() => {
    if (!videoUrl || !isYouTube) return "";
    let base = videoUrl;

    if (base.includes("watch?v=")) {
      const videoId = base.split("watch?v=")[1]?.split("&")[0];
      base = `https://www.youtube.com/embed/${videoId}`;
    } else if (base.includes("youtu.be/")) {
      const videoId = base.split("youtu.be/")[1]?.split("?")[0];
      base = `https://www.youtube.com/embed/${videoId}`;
    }

    const separator = base.includes("?") ? "&" : "?";
    return `${base}${separator}enablejsapi=1&controls=0&modestbranding=1&rel=0&iv_load_policy=3&playsinline=1&fs=0`;
  }, [videoUrl, isYouTube]);

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => isPlaying && setShowControls(false)}
      className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800/80 group select-none flex items-center justify-center"
    >
      {/* 1. Underlying Video Layer */}
      {isYouTube ? (
        <iframe
          ref={iframeRef}
          src={youtubeEmbedUrl}
          title={title}
          className="w-full h-full border-0 pointer-events-none"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      ) : (
        <video
          ref={videoRef}
          src={videoUrl || undefined}
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => {
            setIsPlaying(false);
            onEnded?.();
          }}
          className="w-full h-full object-contain"
        />
      )}

      {/* 2. Center Click Canvas (Plays / Pauses on Tap) */}
      <div
        onClick={togglePlay}
        className="absolute inset-0 z-10 flex items-center justify-center cursor-pointer"
      >
        {!isPlaying && (
          <div className="w-16 h-16 rounded-full bg-violet-600/90 hover:bg-violet-600 text-white flex items-center justify-center pl-1 shadow-lg shadow-violet-900/50 transition-transform transform hover:scale-105">
            <Play className="w-8 h-8 fill-current" />
          </div>
        )}
      </div>

      {/* 3. Dynamic Security Watermark */}
      <div className="absolute bottom-16 right-6 text-xs font-mono font-medium text-rose-500/85 pointer-events-none select-none drop-shadow-md z-20">
        {watermarkText}
      </div>

      {/* 4. Speed Selection Popup Menu */}
      {showSpeedMenu && (
        <div className="absolute bottom-14 right-14 z-40 bg-slate-900/95 border border-slate-700/80 rounded-xl p-1.5 shadow-2xl text-xs space-y-1 min-w-[120px] backdrop-blur-md animate-in fade-in zoom-in-95 duration-150">
          <div className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-800">
            Playback Speed
          </div>
          {PLAYBACK_SPEEDS.map((speed) => (
            <button
              key={speed}
              type="button"
              onClick={() => handleSpeedSelect(speed)}
              className={`w-full px-2.5 py-1.5 rounded-lg flex items-center justify-between text-left text-xs font-semibold transition-colors cursor-pointer ${
                playbackSpeed === speed
                  ? "bg-violet-600/30 text-violet-300 font-bold"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span>{speed === 1 ? "1.0x (Normal)" : `${speed}x`}</span>
              {playbackSpeed === speed && <Check className="w-3.5 h-3.5 text-violet-400" />}
            </button>
          ))}
        </div>
      )}

      {/* 5. Custom Control Bar (Always present, gracefully fades on idle during playback) */}
      <div
        className={`absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent pt-8 pb-3 px-4 z-30 transition-opacity duration-300 ${
          showControls || !isPlaying ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Interactive Scrubber / Progress Bar */}
        <div
          onClick={handleSeek}
          className="relative w-full h-1.5 hover:h-2 bg-slate-700/80 rounded-full mb-3 cursor-pointer group/bar transition-all"
        >
          {/* Progress fill */}
          <div
            className="absolute top-0 left-0 h-full bg-violet-500 rounded-full transition-all"
            style={{ width: `${progressPercent}%` }}
          />
          {/* Draggable thumb indicator */}
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-white rounded-full shadow-md transition-all scale-0 group-hover/bar:scale-100"
            style={{ left: `calc(${progressPercent}% - 7px)` }}
          />
        </div>

        {/* Controls Actions Row */}
        <div className="flex items-center justify-between text-white text-xs">
          {/* Left Controls: Play/Pause, Skips, Volume, Timer */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={togglePlay}
              className="p-1.5 hover:text-violet-300 transition-colors cursor-pointer"
              title={isPlaying ? "Pause (Space)" : "Play (Space)"}
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current" />
              )}
            </button>

            {/* Skip Previous Lesson */}
            <button
              type="button"
              onClick={onPrevious}
              disabled={!onPrevious}
              title="Previous Lesson"
              className="p-1 text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            {/* Skip Next Lesson */}
            <button
              type="button"
              onClick={onNext}
              disabled={!onNext}
              title="Next Lesson"
              className="p-1 text-slate-300 hover:text-white transition-colors cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            {/* Volume Control & Hover Slider */}
            <div
              onMouseEnter={() => setIsHoveringVolume(true)}
              onMouseLeave={() => setIsHoveringVolume(false)}
              className="flex items-center gap-1.5 relative"
            >
              <button
                type="button"
                onClick={toggleMute}
                title={isMuted ? "Unmute" : "Mute"}
                className="p-1 text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="w-4 h-4 text-rose-400" />
                ) : volume < 0.5 ? (
                  <Volume1 className="w-4 h-4" />
                ) : (
                  <Volume2 className="w-4 h-4" />
                )}
              </button>

              <div
                className={`transition-all duration-200 overflow-hidden flex items-center ${
                  isHoveringVolume ? "w-16 opacity-100" : "w-0 opacity-0"
                }`}
              >
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.05"
                  value={isMuted ? 0 : volume}
                  onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                  className="w-14 h-1 bg-slate-600 rounded-lg appearance-none cursor-pointer accent-violet-500"
                />
              </div>
            </div>

            {/* Real Playback Timestamp / Total Duration */}
            <span className="text-[11px] text-slate-300 ml-1 font-mono tracking-tight">
              {formatTime(currentTime)} / {formatTime(totalDuration) || duration}
            </span>
          </div>

          {/* Right Controls: Rewind 10s, Forward 10s, Speed, PiP, Fullscreen */}
          <div className="flex items-center gap-2 sm:gap-3 text-slate-300">
            {/* Rewind 10s */}
            <button
              type="button"
              onClick={handleRewind10}
              title="Rewind 10s"
              className="hover:text-white transition-colors cursor-pointer p-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Forward 10s */}
            <button
              type="button"
              onClick={handleForward10}
              title="Forward 10s"
              className="hover:text-white transition-colors cursor-pointer p-1"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>

            {/* Speed Settings Menu Toggle */}
            <button
              type="button"
              onClick={() => setShowSpeedMenu(!showSpeedMenu)}
              title="Playback Settings"
              className={`p-1 transition-colors cursor-pointer flex items-center gap-1 ${
                showSpeedMenu || playbackSpeed !== 1
                  ? "text-violet-400 font-bold"
                  : "hover:text-white"
              }`}
            >
              <Sliders className="w-3.5 h-3.5" />
              {playbackSpeed !== 1 && (
                <span className="text-[10px]">{playbackSpeed}x</span>
              )}
            </button>

            {/* Picture in Picture */}
            {!isYouTube && (
              <button
                type="button"
                onClick={handleTogglePiP}
                title="Picture in Picture"
                className="hover:text-white transition-colors cursor-pointer p-1"
              >
                <PictureInPicture2 className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Fullscreen */}
            <button
              type="button"
              onClick={handleToggleFullscreen}
              title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
              className="hover:text-white transition-colors cursor-pointer p-1"
            >
              {isFullscreen ? (
                <Minimize className="w-3.5 h-3.5" />
              ) : (
                <Maximize className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
});

VideoPlayer.displayName = "VideoPlayer";
export default VideoPlayer;
