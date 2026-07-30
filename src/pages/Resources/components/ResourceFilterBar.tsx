import { motion } from "motion/react";
import { Search, RotateCcw, FileText, Calculator, FileQuestion, Layers } from "lucide-react";
import type { TResourceType } from "../resource.types";
import { CLASS_LEVELS, SUBJECTS, PAPERS, SYLLABUS_YEARS } from "../resource.constants";

interface ResourceFilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  selectedType: "ALL" | TResourceType;
  onTypeChange: (val: "ALL" | TResourceType) => void;
  selectedClass: string;
  onClassChange: (val: string) => void;
  selectedSubject: string;
  onSubjectChange: (val: string) => void;
  selectedPaper: string;
  onPaperChange: (val: string) => void;
  selectedYear: string;
  onYearChange: (val: string) => void;
  hasActiveFilters: boolean;
  onReset: () => void;
  totalMatching: number;
}

const TYPE_TABS: Array<{ id: "ALL" | TResourceType; label: string; icon: any }> = [
  { id: "ALL", label: "All", icon: Layers },
  { id: "HANDNOTE", label: "Handnotes", icon: FileText },
  { id: "FORMULA_SHEET", label: "Formula Sheets", icon: Calculator },
  { id: "QUESTION_BANK", label: "Solved Questions", icon: FileQuestion },
];

export default function ResourceFilterBar({
  searchQuery,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedClass,
  onClassChange,
  selectedSubject,
  onSubjectChange,
  selectedPaper,
  onPaperChange,
  selectedYear,
  onYearChange,
  hasActiveFilters,
  onReset,
  totalMatching,
}: ResourceFilterBarProps) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-4">
      {/* Top Row: Resource Type Tabs (Exams.tsx underline style) & Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex flex-wrap items-center gap-1">
          {TYPE_TABS.map((tab) => {
            const isActive = selectedType === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTypeChange(tab.id)}
                className={`relative px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg ${
                  isActive
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeResourceTypeTab"
                    className="absolute bottom-0 inset-x-2 h-0.5 bg-sky-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, chapter, subject or teacher..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 transition-colors"
          />
        </div>
      </div>

      {/* Bottom Row: Academic Dropdowns + Reset */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center">
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Class Level
          </label>
          <select
            value={selectedClass}
            onChange={(e) => onClassChange(e.target.value)}
            className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            {CLASS_LEVELS.map((cls) => (
              <option key={cls} value={cls}>
                {cls === "All"
                  ? "All Classes (8–12)"
                  : cls === "Class 9-10"
                  ? "Class 9-10 (SSC)"
                  : cls === "Class 11-12"
                  ? "Class 11-12 (HSC)"
                  : cls}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Subject
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => onSubjectChange(e.target.value)}
            className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            {SUBJECTS.map((sub) => (
              <option key={sub} value={sub}>
                {sub === "All" ? "All Subjects" : sub}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Paper
          </label>
          <select
            value={selectedPaper}
            onChange={(e) => onPaperChange(e.target.value)}
            className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            {PAPERS.map((paper) => (
              <option key={paper} value={paper}>
                {paper === "All" ? "All Papers (1st & 2nd)" : paper}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">
            Syllabus / Year
          </label>
          <select
            value={selectedYear}
            onChange={(e) => onYearChange(e.target.value)}
            className="w-full px-3 py-2 text-xs font-medium rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
          >
            {SYLLABUS_YEARS.map((yr) => (
              <option key={yr} value={yr}>
                {yr === "All" ? "All Years" : `Syllabus ${yr}`}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-end justify-between sm:justify-end gap-3 h-full pt-4 lg:pt-5">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Showing <strong className="text-slate-900 dark:text-white">{totalMatching}</strong> resources
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/50 dark:text-rose-400 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

