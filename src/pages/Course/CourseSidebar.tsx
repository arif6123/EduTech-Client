import { ChevronDown, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Checkbox } from "@/components/ui/checkbox";

export interface CourseSidebarProps {
  // Accordion toggle states
  openCategory: boolean;
  setOpenCategory: (value: boolean) => void;
  openClass: boolean;
  setOpenClass: (value: boolean) => void;
  openSubject: boolean;
  setOpenSubject: (value: boolean) => void;
  openLevel: boolean;
  setOpenLevel: (value: boolean) => void;
  openLanguage: boolean;
  setOpenLanguage: (value: boolean) => void;
  openPrice: boolean;
  setOpenPrice: (value: boolean) => void;
  openRating: boolean;
  setOpenRating: (value: boolean) => void;

  // Selected values & change handlers
  selectedCategories: string[];
  handleCategoryChange: (category: string) => void;

  selectedClassLevels: string[];
  handleClassLevelChange: (classLevel: string) => void;

  selectedSubjects: string[];
  handleSubjectChange: (subject: string) => void;

  selectedLevels: string[];
  handleLevelChange: (level: string) => void;

  selectedLanguages: string[];
  handleLanguageChange: (language: string) => void;

  selectedPriceRange: string;
  handlePriceRangeChange: (range: string) => void;
  minPrice: string;
  setMinPrice: (value: string) => void;
  maxPrice: string;
  setMaxPrice: (value: string) => void;

  selectedRating: number | null;
  handleRatingChange: (rating: number | null) => void;

  onClearAll: () => void;
}

const CATEGORIES = ["Academic", "Technology", "Business", "Arts", "Language"];
const CLASS_LEVELS = [
  { label: "Class 11-12", value: "Class_11_12" },
  { label: "University", value: "Versity" },
];
const SUBJECTS = [
  "Web Development",
  "Physics",
  "Chemistry",
  "Mathematics",
  "English Grammar",
  "Data Science",
  "UI/UX Design",
  "Machine Learning",
  "Digital Marketing",
  "Economics",
];
const LEVELS = ["Beginner", "Intermediate", "Advanced"];
const LANGUAGES = ["English", "Bangla"];

export default function CourseSidebar({
  openCategory,
  setOpenCategory,
  openClass,
  setOpenClass,
  openSubject,
  setOpenSubject,
  openLevel,
  setOpenLevel,
  openLanguage,
  setOpenLanguage,
  openPrice,
  setOpenPrice,
  openRating,
  setOpenRating,

  selectedCategories,
  handleCategoryChange,

  selectedClassLevels,
  handleClassLevelChange,

  selectedSubjects,
  handleSubjectChange,

  selectedLevels,
  handleLevelChange,

  selectedLanguages,
  handleLanguageChange,

  selectedPriceRange,
  handlePriceRangeChange,
  minPrice,
  setMinPrice,
  maxPrice,
  setMaxPrice,

  selectedRating,
  handleRatingChange,

  onClearAll,
}: CourseSidebarProps) {
  return (
    <div className="rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-2xs space-y-5">
      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">Filter</h2>
        <button
          type="button"
          onClick={onClearAll}
          className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* 1. Category Filter */}
      <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpenCategory(!openCategory)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Category</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openCategory ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openCategory && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1.5 pl-1">
                {CATEGORIES.map((cat) => (
                  <label
                    key={cat}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <Checkbox
                      checked={selectedCategories.includes(cat)}
                      onCheckedChange={() => handleCategoryChange(cat)}
                      className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                    />
                    <span className="leading-none">{cat}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 2. Class Level Filter */}
      <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpenClass(!openClass)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Class Level</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openClass ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openClass && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1.5 pl-1">
                {CLASS_LEVELS.map((cl) => (
                  <label
                    key={cl.value}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <Checkbox
                      checked={selectedClassLevels.includes(cl.value)}
                      onCheckedChange={() => handleClassLevelChange(cl.value)}
                      className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                    />
                    <span className="leading-none">{cl.label}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Subject Filter */}
      <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpenSubject(!openSubject)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Subject</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openSubject ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openSubject && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="filter-scrollbar flex max-h-56 flex-col gap-2.5 overflow-y-auto pl-1 pr-1">
                {SUBJECTS.map((sub) => (
                  <label
                    key={sub}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <Checkbox
                      checked={selectedSubjects.includes(sub)}
                      onCheckedChange={() => handleSubjectChange(sub)}
                      className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                    />
                    <span className="leading-none">{sub}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 4. Course Level / Difficulty Filter */}
      <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpenLevel(!openLevel)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Level</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openLevel ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openLevel && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1.5 pl-1">
                {LEVELS.map((lvl) => (
                  <label
                    key={lvl}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <Checkbox
                      checked={selectedLevels.includes(lvl)}
                      onCheckedChange={() => handleLevelChange(lvl)}
                      className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                    />
                    <span className="leading-none">{lvl}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 5. Language Filter */}
      <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpenLanguage(!openLanguage)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Language</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openLanguage ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openLanguage && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1.5 pl-1">
                {LANGUAGES.map((lang) => (
                  <label
                    key={lang}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <Checkbox
                      checked={selectedLanguages.includes(lang)}
                      onCheckedChange={() => handleLanguageChange(lang)}
                      className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                    />
                    <span className="leading-none">{lang}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 6. Price Filter */}
      <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpenPrice(!openPrice)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Price</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openPrice ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openPrice && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1.5 pl-1">
                {[
                  { label: "All Prices", val: "" },
                  { label: "Free ($0)", val: "free" },
                  { label: "Under $30", val: "under-30" },
                  { label: "$30 to $60", val: "30-60" },
                  { label: "$60 & Above", val: "above-60" },
                ].map((item) => (
                  <label
                    key={item.val}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <input
                      type="radio"
                      name="price-filter"
                      className="h-4 w-4 shrink-0 cursor-pointer accent-sky-500"
                      checked={selectedPriceRange === item.val}
                      onChange={() => handlePriceRangeChange(item.val)}
                    />
                    <span className="leading-none">{item.label}</span>
                  </label>
                ))}

                {/* Custom Min - Max input */}
                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-2">
                    Custom Price ($)
                  </p>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min="0"
                      placeholder="Min"
                      value={minPrice}
                      onChange={(e) => setMinPrice(e.target.value)}
                      className="w-1/2 px-2.5 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                    />
                    <span className="text-slate-400">-</span>
                    <input
                      type="number"
                      min="0"
                      placeholder="Max"
                      value={maxPrice}
                      onChange={(e) => setMaxPrice(e.target.value)}
                      className="w-1/2 px-2.5 py-1.5 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 transition-colors"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 7. Rating Filter */}
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setOpenRating(!openRating)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Rating</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openRating ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openRating && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1.5 pl-1">
                <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors">
                  <input
                    type="radio"
                    name="rating-filter"
                    className="h-4 w-4 shrink-0 cursor-pointer accent-sky-500"
                    checked={selectedRating === null}
                    onChange={() => handleRatingChange(null)}
                  />
                  <span className="leading-none">All Ratings</span>
                </label>
                {[4.5, 4.0, 3.5, 3.0].map((star) => (
                  <label
                    key={star}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <input
                      type="radio"
                      name="rating-filter"
                      className="h-4 w-4 shrink-0 cursor-pointer accent-sky-500"
                      checked={selectedRating === star}
                      onChange={() => handleRatingChange(star)}
                    />
                    <span className="flex items-center gap-1 leading-none">
                      <Star size={14} className="text-amber-400 fill-amber-400" />
                      <span>{star.toFixed(1)} & up</span>
                    </span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
