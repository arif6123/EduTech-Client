import { ChevronDown, Star } from "lucide-react";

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
    <div className="p-4 border-b bg-white dark:bg-black rounded-lg">
      {/* Top Header */}
      <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-100 dark:border-neutral-800">
        <h2 className="text-lg font-bold">Filter</h2>
        <button
          type="button"
          onClick={onClearAll}
          className="text-sm text-blue-600 hover:underline cursor-pointer"
        >
          Clear All
        </button>
      </div>

      {/* 1. Category Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenCategory(!openCategory)}
        >
          <h3 className="font-semibold">Category</h3>
          <ChevronDown
            size={26}
            className={`transition-transform duration-300 ${
              openCategory ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openCategory && (
          <div className="flex flex-col gap-2 pl-2">
            {CATEGORIES.map((cat) => (
              <label
                key={cat}
                className="flex items-center gap-2 cursor-pointer text-sm"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  onChange={() => handleCategoryChange(cat)}
                  checked={selectedCategories.includes(cat)}
                />
                {cat}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 2. Class Level Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenClass(!openClass)}
        >
          <h3 className="font-semibold">Class Level</h3>
          <ChevronDown
            size={26}
            className={`transition-transform duration-300 ${
              openClass ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openClass && (
          <div className="flex flex-col gap-2 pl-2">
            {CLASS_LEVELS.map((cl) => (
              <label
                key={cl.value}
                className="flex items-center gap-2 cursor-pointer text-sm"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  onChange={() => handleClassLevelChange(cl.value)}
                  checked={selectedClassLevels.includes(cl.value)}
                />
                {cl.label}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 3. Subject Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenSubject(!openSubject)}
        >
          <h3 className="font-semibold">Subject</h3>
          <ChevronDown
            size={26}
            className={`transition-transform duration-300 ${
              openSubject ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openSubject && (
          <div className="flex flex-col gap-2 pl-2 max-h-56 overflow-y-auto pr-1">
            {SUBJECTS.map((sub) => (
              <label
                key={sub}
                className="flex items-center gap-2 cursor-pointer text-sm"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  onChange={() => handleSubjectChange(sub)}
                  checked={selectedSubjects.includes(sub)}
                />
                {sub}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 4. Course Level / Difficulty Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenLevel(!openLevel)}
        >
          <h3 className="font-semibold">Level</h3>
          <ChevronDown
            size={26}
            className={`transition-transform duration-300 ${
              openLevel ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openLevel && (
          <div className="flex flex-col gap-2 pl-2">
            {LEVELS.map((lvl) => (
              <label
                key={lvl}
                className="flex items-center gap-2 cursor-pointer text-sm"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  onChange={() => handleLevelChange(lvl)}
                  checked={selectedLevels.includes(lvl)}
                />
                {lvl}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 5. Language Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenLanguage(!openLanguage)}
        >
          <h3 className="font-semibold">Language</h3>
          <ChevronDown
            size={26}
            className={`transition-transform duration-300 ${
              openLanguage ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openLanguage && (
          <div className="flex flex-col gap-2 pl-2">
            {LANGUAGES.map((lang) => (
              <label
                key={lang}
                className="flex items-center gap-2 cursor-pointer text-sm"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  onChange={() => handleLanguageChange(lang)}
                  checked={selectedLanguages.includes(lang)}
                />
                {lang}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 6. Price Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenPrice(!openPrice)}
        >
          <h3 className="font-semibold">Price</h3>
          <ChevronDown
            size={26}
            className={`transition-transform duration-300 ${
              openPrice ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openPrice && (
          <div className="flex flex-col gap-2 pl-2 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === ""}
                onChange={() => handlePriceRangeChange("")}
              />
              All Prices
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === "free"}
                onChange={() => handlePriceRangeChange("free")}
              />
              Free ($0)
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === "under-30"}
                onChange={() => handlePriceRangeChange("under-30")}
              />
              Under $30
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === "30-60"}
                onChange={() => handlePriceRangeChange("30-60")}
              />
              $30 to $60
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === "above-60"}
                onChange={() => handlePriceRangeChange("above-60")}
              />
              $60 & Above
            </label>

            {/* Custom Min - Max input */}
            <div className="mt-2 pt-2 border-t border-gray-100 dark:border-neutral-800">
              <p className="text-xs text-gray-500 mb-1.5">Custom Price ($)</p>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0"
                  placeholder="Min"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-1/2 px-2 py-1 text-xs border rounded outline-none focus:border-sky-500 bg-transparent"
                />
                <span className="text-gray-400">-</span>
                <input
                  type="number"
                  min="0"
                  placeholder="Max"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-1/2 px-2 py-1 text-xs border rounded outline-none focus:border-sky-500 bg-transparent"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 7. Rating Filter */}
      <div className="mb-4">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenRating(!openRating)}
        >
          <h3 className="font-semibold">Rating</h3>
          <ChevronDown
            size={26}
            className={`transition-transform duration-300 ${
              openRating ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openRating && (
          <div className="flex flex-col gap-2 pl-2 text-sm">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating-filter"
                className="radio radio-sm"
                checked={selectedRating === null}
                onChange={() => handleRatingChange(null)}
              />
              All Ratings
            </label>
            {[4.5, 4.0, 3.5, 3.0].map((star) => (
              <label
                key={star}
                className="flex items-center gap-2 cursor-pointer"
              >
                <input
                  type="radio"
                  name="rating-filter"
                  className="radio radio-sm"
                  checked={selectedRating === star}
                  onChange={() => handleRatingChange(star)}
                />
                <span className="flex items-center gap-1">
                  <Star size={14} className="text-amber-400 fill-amber-400" />
                  <span>{star.toFixed(1)} & up</span>
                </span>
              </label>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
