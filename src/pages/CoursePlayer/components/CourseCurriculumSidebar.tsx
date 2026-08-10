import React, { useState, useMemo } from "react";
import {
  Search,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  PlayCircle,
  ListVideo,
  Bot,
  FileText,
  Maximize2,
  Minimize2,
} from "lucide-react";
import type { IModule, ILesson, TSidebarTab } from "../coursePlayer.types";
import CourseAIChat from "./CourseAIChat";
import CourseTranscript from "./CourseTranscript";

interface CourseCurriculumSidebarProps {
  modules: IModule[];
  activeLessonId: string;
  activeLessonTitle: string;
  runningModuleNumber?: number;
  completedLessons?: number;
  totalLessons?: number;
  progressPercentage?: number;
  currentPlaybackSeconds?: number;
  onSelectLesson: (lesson: ILesson) => void;
  onSeekVideo?: (seconds: number) => void;
}

export const CourseCurriculumSidebar: React.FC<CourseCurriculumSidebarProps> = React.memo(({
  modules,
  activeLessonId,
  activeLessonTitle,
  runningModuleNumber = 75,
  completedLessons = 15,
  totalLessons = 15,
  progressPercentage,
  currentPlaybackSeconds,
  onSelectLesson,
  onSeekVideo,
}) => {
  // Top 3-tab Switcher State: Course List | AI Chating | Transcripting
  const [activeTab, setActiveTab] = useState<TSidebarTab>("COURSE_LIST");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});

  // Auto-expand module containing active lesson
  React.useEffect(() => {
    if (!activeLessonId || modules.length === 0) return;
    const parentModule = modules.find((m) =>
      m.lessons.some((l) => l.id === activeLessonId)
    );
    if (parentModule) {
      setExpandedModules((prev) => ({
        ...prev,
        [parentModule.id]: true,
      }));
    } else if (modules[0]) {
      // Default expand first module if none active
      setExpandedModules((prev) => ({
        ...prev,
        [modules[0].id]: true,
      }));
    }
  }, [activeLessonId, modules]);

  const toggleModule = (id: string) => {
    setExpandedModules((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredModules = useMemo(() => {
    if (!searchQuery.trim()) return modules;
    const q = searchQuery.toLowerCase();
    return modules.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.lessons.some((l) => l.title.toLowerCase().includes(q))
    );
  }, [modules, searchQuery]);

  const [isExpanded, setIsExpanded] = useState(false);

  const progressPercentDisplay =
    typeof progressPercentage === "number"
      ? progressPercentage
      : totalLessons > 0
      ? Math.min(100, Math.round((completedLessons / totalLessons) * 100))
      : 100;

  return (
    <aside
      className={`w-full ${
        isExpanded ? "lg:w-[620px] xl:w-[680px]" : "lg:w-[420px]"
      } bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-4 sm:p-5 flex flex-col h-[calc(100vh-4rem)] select-none shrink-0 shadow-xs transition-all duration-300 ease-in-out overflow-x-hidden min-h-0`}
    >
      {/* 1. TOP 3 TABS + EXPAND/COLLAPSE TOGGLE */}
      <div className="flex items-center gap-1.5 mb-3.5 shrink-0">
        <div className="flex-1 grid grid-cols-3 gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setActiveTab("COURSE_LIST")}
            className={`py-2 px-1 text-center text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "COURSE_LIST"
                ? "bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <ListVideo className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Course List</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("AI_CHAT")}
            className={`py-2 px-1 text-center text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "AI_CHAT"
                ? "bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Bot className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">AI Chating</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("TRANSCRIPT")}
            className={`py-2 px-1 text-center text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
              activeTab === "TRANSCRIPT"
                ? "bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-400 shadow-xs"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <FileText className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">Transcripting</span>
          </button>
        </div>

        {/* Expand / Collapse Sidebar Width Toggle */}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 transition-all cursor-pointer shrink-0 hidden lg:flex items-center justify-center"
          title={isExpanded ? "Collapse Sidebar (Standard width)" : "Expand Sidebar (Wide view)"}
        >
          {isExpanded ? (
            <Minimize2 className="w-4 h-4 text-sky-500" />
          ) : (
            <Maximize2 className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* 2. TAB 1: COURSE LIST VIEW */}
      {activeTab === "COURSE_LIST" && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Module Progress Status */}
          <div className="mb-4 flex items-center justify-between gap-3 text-xs font-semibold">
            <span className="text-slate-800 dark:text-slate-100 shrink-0">
              Running Module : {runningModuleNumber}
            </span>
            <div className="flex items-center gap-2.5 flex-1 justify-end max-w-[200px]">
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-500 rounded-full transition-all duration-300"
                  style={{ width: `${progressPercentDisplay}%` }}
                />
              </div>
              <span className="text-sky-600 dark:text-sky-400 font-bold text-xs shrink-0">
                {completedLessons}/{totalLessons}
              </span>
            </div>
          </div>

          {/* Search Input Box */}
          <div className="relative mb-3.5">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Lesson"
              className="w-full bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl pl-9.5 pr-3.5 py-2.5 text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>

          {/* Accordion Module List */}
          <div className="flex-1 overflow-y-auto space-y-2.5 pr-1 custom-player-scrollbar">
            {filteredModules.map((mod) => {
              const isExpanded = expandedModules[mod.id] ?? false;
              const displayTitle = mod.title.toLowerCase().startsWith("module")
                ? mod.title
                : `Module ${mod.moduleNumber}: ${mod.title}`;

              return (
                <div
                  key={mod.id}
                  className="rounded-2xl bg-white dark:bg-slate-850 border border-slate-200/90 dark:border-slate-800 overflow-hidden transition-all shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(mod.id)}
                    className="w-full p-3.5 text-left flex items-start justify-between gap-2.5 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-semibold text-slate-800 dark:text-slate-100 leading-snug">
                        {displayTitle}
                      </h3>
                      <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 font-medium">
                        {mod.totalDuration} • {mod.completedCount}/{mod.totalCount}
                      </p>
                    </div>
                    <div className="text-slate-400 pt-0.5 shrink-0">
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-slate-100 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800/60 bg-slate-50/50 dark:bg-slate-900/40">
                      {mod.lessons.map((les) => {
                        const isActive = activeLessonId === les.id;
                        return (
                          <button
                            key={les.id}
                            type="button"
                            onClick={() => onSelectLesson(les)}
                            className={`w-full p-2.5 px-4 text-left text-xs flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                              isActive
                                ? "bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 font-semibold border-l-4 border-sky-500"
                                : "text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60"
                            }`}
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {les.isCompleted ? (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                              ) : (
                                <PlayCircle className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                              )}
                              <span className="truncate">{les.title}</span>
                            </div>
                            <span className="text-[11px] text-slate-400 shrink-0 font-mono">
                              {les.duration}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. TAB 2: AI CHATING VIEW */}
      {activeTab === "AI_CHAT" && (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <CourseAIChat lessonId={activeLessonId} lessonTitle={activeLessonTitle} />
        </div>
      )}

      {/* 4. TAB 3: TRANSCRIPTING VIEW */}
      {activeTab === "TRANSCRIPT" && (
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          <CourseTranscript
            lessonId={activeLessonId}
            lessonTitle={activeLessonTitle}
            currentPlaybackSeconds={currentPlaybackSeconds}
            onSeek={onSeekVideo ?? (() => {})}
          />
        </div>
      )}
    </aside>
  );
});

CourseCurriculumSidebar.displayName = "CourseCurriculumSidebar";
export default CourseCurriculumSidebar;
