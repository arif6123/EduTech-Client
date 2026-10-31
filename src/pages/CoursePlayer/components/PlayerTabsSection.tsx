import React from "react";
import { Bookmark, ThumbsUp, ThumbsDown, Info, FileText } from "lucide-react";
import type { TPlayerTab } from "../coursePlayer.types";

interface PlayerTabsSectionProps {
  activeTab: TPlayerTab;
  onTabChange: (tab: TPlayerTab) => void;
}

export const PlayerTabsSection: React.FC<PlayerTabsSectionProps> = React.memo(({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="border-b border-slate-200 dark:border-slate-800 mt-5 pb-2 flex items-center justify-between select-none">
      {/* Left Navigation Tabs in White/Light mode with Sky blue accent */}
      <div className="flex items-center gap-6 text-xs sm:text-sm">
        <button
          type="button"
          onClick={() => onTabChange("NOTES")}
          className={`flex items-center gap-2 pb-2 font-medium transition-colors cursor-pointer ${
            activeTab === "NOTES"
              ? "text-sky-600 dark:text-sky-400 border-b-2 border-sky-500 font-semibold"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <FileText className="w-4 h-4 text-sky-500 shrink-0" />
          <span>Notes</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange("BOOKMARKS")}
          className={`flex items-center gap-2 pb-2 font-medium transition-colors cursor-pointer ${
            activeTab === "BOOKMARKS"
              ? "text-sky-600 dark:text-sky-400 border-b-2 border-sky-500 font-semibold"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <Bookmark className="w-4 h-4 text-slate-400 shrink-0" />
          <span>Bookmarks</span>
        </button>

        <button
          type="button"
          onClick={() => onTabChange("COPYRIGHT")}
          className={`flex items-center gap-2 pb-2 font-medium transition-colors cursor-pointer ${
            activeTab === "COPYRIGHT"
              ? "text-sky-600 dark:text-sky-400 border-b-2 border-sky-500 font-semibold"
              : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
          }`}
        >
          <Info className="w-4 h-4 text-slate-400 shrink-0" />
          <span>Copyright Warning</span>
        </button>
      </div>

      {/* Right Social Actions */}
      <div className="flex items-center gap-2 text-slate-400 text-xs">
        <button
          type="button"
          aria-label="Bookmark lesson"
          className="p-1 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
        >
          <Bookmark className="w-4 h-4" />
        </button>
        <span className="text-slate-300 dark:text-slate-700">|</span>
        <button
          type="button"
          aria-label="Like"
          className="p-1 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ThumbsUp className="w-4 h-4" />
        </button>
        <button
          type="button"
          aria-label="Dislike"
          className="p-1 hover:text-slate-700 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ThumbsDown className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
});

PlayerTabsSection.displayName = "PlayerTabsSection";
export default PlayerTabsSection;
