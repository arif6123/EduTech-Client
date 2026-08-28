import { ChevronDown, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Checkbox } from "@/components/ui/checkbox";

export interface BookSidebarProps {
  // Accordion open/close states
  openCategory: boolean;
  setOpenCategory: (v: boolean) => void;
  openCopyType: boolean;
  setOpenCopyType: (v: boolean) => void;
  openLanguage: boolean;
  setOpenLanguage: (v: boolean) => void;
  openPrice: boolean;
  setOpenPrice: (v: boolean) => void;
  openRating: boolean;
  setOpenRating: (v: boolean) => void;

  // Selected values & handlers
  selectedCategories: string[];
  handleCategoryChange: (category: string) => void;

  selectedCopyTypes: string[];
  handleCopyTypeChange: (copyType: string) => void;

  selectedLanguages: string[];
  handleLanguageChange: (language: string) => void;

  selectedPriceRange: string;
  handlePriceRangeChange: (range: string) => void;
  minPrice: string;
  setMinPrice: (val: string) => void;
  maxPrice: string;
  setMaxPrice: (val: string) => void;

  selectedRating: number | null;
  handleRatingChange: (rating: number | null) => void;

  onClearAll: () => void;
}

const CATEGORIES = ["Academic", "Technology", "Business"];
const COPY_TYPES = ["Hardcopy", "Softcopy"];
const LANGUAGES = ["English", "Bangla"];

export default function BookSidebar({
  openCategory,
  setOpenCategory,
  openCopyType,
  setOpenCopyType,
  openLanguage,
  setOpenLanguage,
  openPrice,
  setOpenPrice,
  openRating,
  setOpenRating,

  selectedCategories,
  handleCategoryChange,

  selectedCopyTypes,
  handleCopyTypeChange,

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
}: BookSidebarProps) {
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

      {/* 2. Format / CopyType Filter */}
      <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => setOpenCopyType(!openCopyType)}
          className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
        >
          <span>Format (Copy Type)</span>
          <ChevronDown
            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
              openCopyType ? "rotate-180" : ""
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {openCopyType && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden"
            >
              <div className="space-y-2.5 pt-1.5 pl-1">
                {COPY_TYPES.map((type) => (
                  <label
                    key={type}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <Checkbox
                      checked={selectedCopyTypes.includes(type)}
                      onCheckedChange={() => handleCopyTypeChange(type)}
                      className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                    />
                    <span className="leading-none">{type}</span>
                  </label>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. Language Filter */}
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

      {/* 4. Price Filter */}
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
                  { label: "Under $15", val: "under-15" },
                  { label: "$15 to $30", val: "15-30" },
                  { label: "$30 & Above", val: "above-30" },
                ].map((item) => (
                  <label
                    key={item.val}
                    className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                  >
                    <input
                      type="radio"
                      name="book-price-filter"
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

      {/* 5. Rating Filter */}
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
                    name="book-rating-filter"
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
                      name="book-rating-filter"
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
