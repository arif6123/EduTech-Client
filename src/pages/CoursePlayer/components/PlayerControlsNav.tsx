import React from "react";

interface PlayerControlsNavProps {
  onPrevious: () => void;
  onNext: () => void;
  hasPrevious?: boolean;
  hasNext?: boolean;
}

export const PlayerControlsNav: React.FC<PlayerControlsNavProps> = React.memo(({
  onPrevious,
  onNext,
  hasPrevious = true,
  hasNext = true,
}) => {
  return (
    <div className="flex items-center justify-end gap-3 mt-4">
      <button
        type="button"
        onClick={onPrevious}
        disabled={!hasPrevious}
        className="px-6 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs sm:text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-xs"
      >
        Previous
      </button>

      <button
        type="button"
        onClick={onNext}
        disabled={!hasNext}
        className="px-7 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs sm:text-sm font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-sm shadow-sky-500/20"
      >
        Next
      </button>
    </div>
  );
});

PlayerControlsNav.displayName = "PlayerControlsNav";
export default PlayerControlsNav;
