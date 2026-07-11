import { Search } from "lucide-react";

interface CourseFiltersProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
  selectedLevel: string;
  onLevelChange: (value: string) => void;
}

export const COURSE_CATEGORIES = [
  "All",
  "Technology",
  "Academic",
  "Business",
  "Language",
  "Arts",
];

export const COURSE_LEVELS = [
  "All",
  "Beginner",
  "Intermediate",
  "Advanced",
];

export default function CourseFilters({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedLevel,
  onLevelChange,
}: CourseFiltersProps) {
  return (
    <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex flex-col md:flex-row gap-3 items-center justify-between">
      {/* Search Input */}
      <div className="relative w-full md:w-96">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by title, subject, or tag..."
          className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-[#0ea5e9] transition-all text-slate-800 dark:text-white placeholder:text-slate-400"
        />
      </div>

      {/* Filter Select Dropdowns */}
      <div className="flex items-center gap-2.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
        {/* Category Dropdown */}
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="px-3.5 py-2 text-xs font-semibold bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-700 dark:text-slate-200 cursor-pointer hover:border-slate-300"
        >
          {COURSE_CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === "All" ? "All Categories" : cat}
            </option>
          ))}
        </select>

        {/* Level Dropdown */}
        <select
          value={selectedLevel}
          onChange={(e) => onLevelChange(e.target.value)}
          className="px-3.5 py-2 text-xs font-semibold bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-xl outline-none text-slate-700 dark:text-slate-200 cursor-pointer hover:border-slate-300"
        >
          {COURSE_LEVELS.map((lvl) => (
            <option key={lvl} value={lvl}>
              {lvl === "All" ? "All Levels" : lvl}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

