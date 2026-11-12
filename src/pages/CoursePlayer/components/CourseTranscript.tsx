import React, { useState, useMemo, useRef, useEffect } from "react";
import { Search, Play, FileText, Loader2 } from "lucide-react";
import type { ITranscriptItem } from "../coursePlayer.types";
import { useGetLessonTranscriptQuery } from "@/redux/features/course/course.api";

interface CourseTranscriptProps {
  lessonId?: string;
  lessonTitle?: string;
  currentPlaybackSeconds?: number;
  onSeek: (seconds: number) => void;
}

const FALLBACK_TRANSCRIPTS: ITranscriptItem[] = [
  { id: "tr-1", time: "0:00", seconds: 0, text: "Welcome to this physics lecture. Today we explore Energy: the fundamental ability to do work." },
  { id: "tr-2", time: "0:02", seconds: 2, text: "Energy is defined as the ability to do work, with its standard SI unit measured in Joules (J)." },
  { id: "tr-3", time: "0:04", seconds: 4, text: "Kinetic energy (Ek) equals 1/2 m v squared, representing the dynamic mechanical energy of motion." },
  { id: "tr-4", time: "0:06", seconds: 6, text: "Potential energy (Ep) is stored gravitational energy dependent on vertical elevation along the curve." },
  { id: "tr-5", time: "0:08", seconds: 8, text: "Notice how potential energy seamlessly converts to kinetic energy as the cart descends." },
];

export const CourseTranscript: React.FC<CourseTranscriptProps> = React.memo(({
  lessonId,
  lessonTitle,
  currentPlaybackSeconds = 0,
  onSeek,
}) => {
  const [search, setSearch] = useState("");
  const activeItemRef = useRef<HTMLDivElement | null>(null);
  const listScrollRef = useRef<HTMLDivElement | null>(null);

  const { data: transcriptRes, isLoading } = useGetLessonTranscriptQuery(
    lessonId ?? "",
    { skip: !lessonId }
  );

  const transcripts: ITranscriptItem[] = useMemo(() => {
    if (transcriptRes?.data && transcriptRes.data.length > 0) {
      return transcriptRes.data;
    }
    return FALLBACK_TRANSCRIPTS;
  }, [transcriptRes]);

  // Determine active segment index based on current playback time
  const activeSegmentId = useMemo(() => {
    for (let i = 0; i < transcripts.length; i++) {
      const cur = transcripts[i];
      const next = transcripts[i + 1];
      if (currentPlaybackSeconds >= cur.seconds && (!next || currentPlaybackSeconds < next.seconds)) {
        return cur.id;
      }
    }
    return transcripts[0]?.id;
  }, [transcripts, currentPlaybackSeconds]);

  // Safe container-scoped auto-scroll: strictly prevents page jumping down
  useEffect(() => {
    if (activeItemRef.current && listScrollRef.current && !search.trim()) {
      const container = listScrollRef.current;
      const activeEl = activeItemRef.current;
      const targetTop = activeEl.offsetTop - container.offsetTop - 30;
      container.scrollTo({
        top: Math.max(0, targetTop),
        behavior: "smooth",
      });
    }
  }, [activeSegmentId, search]);

  const filteredTranscripts = useMemo(() => {
    if (!search.trim()) return transcripts;
    const q = search.toLowerCase();
    return transcripts.filter((item) => item.text.toLowerCase().includes(q));
  }, [transcripts, search]);

  return (
    <div className="flex flex-col h-full min-h-0 overflow-x-hidden select-none">
      {/* Chapter Title Header */}
      {lessonTitle && (
        <div className="mb-2 px-1 shrink-0">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-100">
            <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 font-mono uppercase tracking-wide">
              Chapter:
            </span>
            <span className="truncate" title={lessonTitle}>
              {lessonTitle}
            </span>
          </div>
        </div>
      )}

      {/* Search Input */}
      <div className="relative mb-3 shrink-0">
        <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search transcript"
          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-8.5 pr-3 py-2 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
        />
      </div>

      {/* Loading State */}
      {isLoading ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-slate-400 text-xs">
          <Loader2 className="w-6 h-6 animate-spin text-sky-500 mb-2" />
          <span>Loading live transcript...</span>
        </div>
      ) : filteredTranscripts.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-slate-400 text-xs text-center space-y-2">
          <FileText className="w-8 h-8 text-slate-300 dark:text-slate-700 mx-auto" />
          <p>No transcript segments found matching "{search}".</p>
        </div>
      ) : (
        /* Live Transcript Item Stream */
        <div
          ref={listScrollRef}
          className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden space-y-1.5 pr-1 custom-player-scrollbar"
        >
          {filteredTranscripts.map((item) => {
            const isActive = item.id === activeSegmentId;

            return (
              <div
                key={item.id}
                ref={isActive ? activeItemRef : null}
                onClick={() => onSeek(item.seconds)}
                className={`group flex items-start gap-2.5 p-2 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? "bg-sky-50/80 dark:bg-sky-950/40 border-l-4 border-sky-500 shadow-xs"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800/60 border-l-4 border-transparent"
                }`}
              >
                {/* Timestamp Pill Badge */}
                <button
                  type="button"
                  className={`shrink-0 px-2 py-0.5 rounded-md font-mono text-[11px] font-bold flex items-center gap-1 transition-all ${
                    isActive
                      ? "bg-sky-500 text-white shadow-xs"
                      : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 group-hover:bg-sky-500 group-hover:text-white"
                  }`}
                >
                  <Play className="w-2.5 h-2.5 fill-current" />
                  <span>{item.time}</span>
                </button>

                {/* Spoken Speech Text */}
                <p
                  className={`text-xs leading-relaxed transition-colors flex-1 break-words [overflow-wrap:anywhere] ${
                    isActive
                      ? "text-slate-900 dark:text-white font-medium"
                      : "text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white"
                  }`}
                >
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
});

CourseTranscript.displayName = "CourseTranscript";
export default CourseTranscript;
