import { Search } from "lucide-react";
import { motion } from "motion/react";

interface BlogFiltersProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  categories: readonly string[];
}

export default function BlogFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedStatus,
  onStatusChange,
  categories,
}: BlogFiltersProps) {
  return (
    <div className="flex min-h-[72px] flex-col gap-4 border-b border-slate-100 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/40 xl:flex-row xl:items-center">
      {/* Category Tabs */}
      <div className="flex max-w-full shrink-0 items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80 xl:w-auto">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;

          return (
            <button
              key={cat}
              type="button"
              aria-pressed={isActive}
              onClick={() => onCategoryChange(cat)}
              className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                isActive
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeBlogCategoryFilterPill"
                  className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}

              <span className="relative z-10">{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="relative w-full xl:mx-auto xl:max-w-xs 2xl:max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          placeholder="Search by title, tag, author..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-xs font-medium text-slate-800 transition-all focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        />
      </div>

      {/* Status Dropdown */}
      <div className="flex w-full shrink-0 items-center justify-end gap-2 xl:w-auto">
        <span className="text-xs font-medium text-slate-400">Status:</span>
        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="h-9 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
        >
          <option value="ALL">All Status</option>
          <option value="PUBLISHED">Published</option>
          <option value="DRAFT">Draft</option>
        </select>
      </div>
    </div>
  );
}
