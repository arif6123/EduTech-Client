import { ChevronDown, Star } from "lucide-react";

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
            size={24}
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
                  checked={selectedCategories.includes(cat)}
                  onChange={() => handleCategoryChange(cat)}
                />
                {cat}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 2. Format / CopyType Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenCopyType(!openCopyType)}
        >
          <h3 className="font-semibold">Format (Copy Type)</h3>
          <ChevronDown
            size={24}
            className={`transition-transform duration-300 ${
              openCopyType ? "rotate-0" : "-rotate-90"
            }`}
          />
        </div>
        {openCopyType && (
          <div className="flex flex-col gap-2 pl-2">
            {COPY_TYPES.map((type) => (
              <label
                key={type}
                className="flex items-center gap-2 cursor-pointer text-sm"
              >
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  checked={selectedCopyTypes.includes(type)}
                  onChange={() => handleCopyTypeChange(type)}
                />
                {type}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 3. Language Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenLanguage(!openLanguage)}
        >
          <h3 className="font-semibold">Language</h3>
          <ChevronDown
            size={24}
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
                  checked={selectedLanguages.includes(lang)}
                  onChange={() => handleLanguageChange(lang)}
                />
                {lang}
              </label>
            ))}
          </div>
        )}
      </div>

      {/* 4. Price Filter */}
      <div className="mb-6">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenPrice(!openPrice)}
        >
          <h3 className="font-semibold">Price</h3>
          <ChevronDown
            size={24}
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
                name="book-price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === ""}
                onChange={() => handlePriceRangeChange("")}
              />
              All Prices
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="book-price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === "under-15"}
                onChange={() => handlePriceRangeChange("under-15")}
              />
              Under $15
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="book-price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === "15-30"}
                onChange={() => handlePriceRangeChange("15-30")}
              />
              $15 to $30
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="book-price-filter"
                className="radio radio-sm"
                checked={selectedPriceRange === "above-30"}
                onChange={() => handlePriceRangeChange("above-30")}
              />
              $30 & Above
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

      {/* 5. Rating Filter */}
      <div className="mb-4">
        <div
          className="flex items-center justify-between mb-2 cursor-pointer select-none"
          onClick={() => setOpenRating(!openRating)}
        >
          <h3 className="font-semibold">Rating</h3>
          <ChevronDown
            size={24}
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
                name="book-rating-filter"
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
                  name="book-rating-filter"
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
