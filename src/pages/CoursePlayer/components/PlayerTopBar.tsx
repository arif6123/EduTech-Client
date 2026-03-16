import React from "react";
import { ArrowLeft, FileText, Bookmark } from "lucide-react";

interface PlayerTopBarProps {
  lessonTitle: string;
  onBack: () => void;
  onToggleNotes?: () => void;
  onToggleBookmarks?: () => void;
}

export const PlayerTopBar: React.FC<PlayerTopBarProps> = React.memo(({
  lessonTitle,
  onBack,
  onToggleNotes,
  onToggleBookmarks,
}) => {
  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between shrink-0 select-none shadow-xs">
      {/* Left Back navigation and EduTech Sky Lesson Title */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back"
          className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <h1 className="text-base sm:text-lg font-bold text-sky-500 truncate">
          {lessonTitle}
        </h1>
      </div>

      {/* Right Quick Actions */}
      <div className="flex items-center gap-1.5 shrink-0 text-slate-500 dark:text-slate-400">
        <button
          type="button"
          onClick={onToggleNotes}
          aria-label="Notes"
          className="p-2 rounded-lg hover:text-sky-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={onToggleBookmarks}
          aria-label="Bookmarks"
          className="p-2 rounded-lg hover:text-sky-600 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Bookmark className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
});

PlayerTopBar.displayName = "PlayerTopBar";
export default PlayerTopBar;
