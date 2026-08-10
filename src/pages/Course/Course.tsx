/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAllCoursesQuery } from "@/redux/features/course/course.api";
import type { ICourseQueryParams } from "@/redux/features/course/course.type";
import { LayoutGrid, LayoutList, X } from "lucide-react";
import { useState, useMemo } from "react";
import PublicPageBanner from "@/components/layout/PublicPageBanner";
import AppPagination from "@/components/ui/app-pagination";
import CourseCard from "./CourseCard";
import CourseSidebar from "./CourseSidebar";

export default function Course() {
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  // Accordion toggle states
  const [openCategory, setOpenCategory] = useState(true);
  const [openClass, setOpenClass] = useState(true);
  const [openSubject, setOpenSubject] = useState(true);
  const [openLevel, setOpenLevel] = useState(true);
  const [openLanguage, setOpenLanguage] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [openRating, setOpenRating] = useState(true);

  // Filter selection states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedClassLevels, setSelectedClassLevels] = useState<string[]>([]);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [selectedRating, setSelectedRating] = useState<number | null>(null);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Server-side pagination & sorting states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;
  const [sortOption, setSortOption] = useState("createdAt_desc");

  // Translate sortOption to sortBy and sortOrder
  const { sortBy, sortOrder } = useMemo(() => {
    const [by, order] = sortOption.split("_");
    return {
      sortBy: by || "createdAt",
      sortOrder: (order as "asc" | "desc") || "desc",
    };
  }, [sortOption]);

  // Query parameters sent to backend
  const queryParams: ICourseQueryParams = useMemo(() => {
    let resolvedMinPrice: number | undefined = undefined;
    let resolvedMaxPrice: number | undefined = undefined;

    if (selectedPriceRange === "free") {
      resolvedMinPrice = 0;
      resolvedMaxPrice = 0;
    } else if (selectedPriceRange === "under-30") {
      resolvedMinPrice = 0;
      resolvedMaxPrice = 30;
    } else if (selectedPriceRange === "30-60") {
      resolvedMinPrice = 30;
      resolvedMaxPrice = 60;
    } else if (selectedPriceRange === "above-60") {
      resolvedMinPrice = 60;
    } else if (selectedPriceRange === "custom") {
      if (minPrice !== "") resolvedMinPrice = Number(minPrice);
      if (maxPrice !== "") resolvedMaxPrice = Number(maxPrice);
    }

    return {
      page: currentPage,
      limit: itemsPerPage,
      category:
        selectedCategories.length > 0
          ? selectedCategories.join(",")
          : undefined,
      classLevel:
        selectedClassLevels.length > 0
          ? selectedClassLevels.join(",")
          : undefined,
      subject:
        selectedSubjects.length > 0 ? selectedSubjects.join(",") : undefined,
      level:
        selectedLevels.length > 0 ? selectedLevels.join(",") : undefined,
      language:
        selectedLanguages.length > 0
          ? selectedLanguages.join(",")
          : undefined,
      minPrice: resolvedMinPrice,
      maxPrice: resolvedMaxPrice,
      minRating: selectedRating !== null ? selectedRating : undefined,
      sortBy,
      sortOrder,
    };
  }, [
    currentPage,
    itemsPerPage,
    selectedCategories,
    selectedClassLevels,
    selectedSubjects,
    selectedLevels,
    selectedLanguages,
    selectedPriceRange,
    minPrice,
    maxPrice,
    selectedRating,
    sortBy,
    sortOrder,
  ]);

  // Fetch courses with server-side query params
  const { data } = useAllCoursesQuery(queryParams);
  const courses = data?.data || [];
  const meta = data?.meta;

  // Filter change handlers
  const handleCategoryChange = (category: string) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  const handleClassLevelChange = (classLevel: string) => {
    setSelectedClassLevels((prev) =>
      prev.includes(classLevel)
        ? prev.filter((cl) => cl !== classLevel)
        : [...prev, classLevel]
    );
    setCurrentPage(1);
  };

  const handleSubjectChange = (subject: string) => {
    setSelectedSubjects((prev) =>
      prev.includes(subject)
        ? prev.filter((s) => s !== subject)
        : [...prev, subject]
    );
    setCurrentPage(1);
  };

  const handleLevelChange = (level: string) => {
    setSelectedLevels((prev) =>
      prev.includes(level)
        ? prev.filter((l) => l !== level)
        : [...prev, level]
    );
    setCurrentPage(1);
  };

  const handleLanguageChange = (language: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(language)
        ? prev.filter((l) => l !== language)
        : [...prev, language]
    );
    setCurrentPage(1);
  };

  const handlePriceRangeChange = (range: string) => {
    setSelectedPriceRange(range);
    setMinPrice("");
    setMaxPrice("");
    setCurrentPage(1);
  };

  const handleCustomMinPriceChange = (val: string) => {
    setMinPrice(val);
    setSelectedPriceRange("custom");
    setCurrentPage(1);
  };

  const handleCustomMaxPriceChange = (val: string) => {
    setMaxPrice(val);
    setSelectedPriceRange("custom");
    setCurrentPage(1);
  };

  const handleRatingChange = (rating: number | null) => {
    setSelectedRating(rating);
    setCurrentPage(1);
  };

  const handleClearAll = () => {
    setSelectedCategories([]);
    setSelectedClassLevels([]);
    setSelectedSubjects([]);
    setSelectedLevels([]);
    setSelectedLanguages([]);
    setSelectedPriceRange("");
    setMinPrice("");
    setMaxPrice("");
    setSelectedRating(null);
    setCurrentPage(1);
  };

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const sidebarProps = {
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
    setMinPrice: handleCustomMinPriceChange,
    maxPrice,
    setMaxPrice: handleCustomMaxPriceChange,

    selectedRating,
    handleRatingChange,

    onClearAll: handleClearAll,
  };

  return (
    <div className="">
      {/* Page banner */}
      <PublicPageBanner title="Discover Courses" />

      {/* main content */}
      <div className="flex relative mt-6">
        {/* Sidebar (desktop) */}
        <div className="hidden md:block w-[290px]">
          <CourseSidebar {...sidebarProps} />
        </div>

        {/* Sidebar (mobile drawer) */}
        {isSidebarOpen && (
          <div className="fixed inset-0 z-50 flex">
            {/* Overlay */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={() => setIsSidebarOpen(false)}
            />
            {/* Drawer */}
            <div className="relative w-[290px] bg-white dark:bg-black h-full shadow-lg p-4 z-50 overflow-y-auto">
              <button
                className="absolute top-3 right-3 text-gray-600"
                onClick={() => setIsSidebarOpen(false)}
              >
                <X size={24} />
              </button>
              <CourseSidebar {...sidebarProps} />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex flex-col gap-4 sm:gap-6 lg:gap-10 w-full max-w-[918px] ml-auto ">
          {/* Top bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2">
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Showing {courses.length} of {meta?.total ?? courses.length} Courses
              </p>
            </div>

            <div className="flex items-center gap-3">
              {/* Layout Switcher */}
              <div className="flex items-center p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => setLayout("grid")}
                  aria-label="Grid view"
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    layout === "grid"
                      ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-2xs font-bold"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setLayout("list")}
                  aria-label="List view"
                  className={`p-2 rounded-lg transition-colors cursor-pointer ${
                    layout === "list"
                      ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-2xs font-bold"
                      : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>

              {/* Sort Selector */}
              <select
                value={sortOption}
                onChange={(e) => {
                  setSortOption(e.target.value);
                  setCurrentPage(1);
                }}
                className="h-10 px-3.5 text-xs font-semibold rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 text-slate-700 dark:text-slate-200 shadow-2xs outline-none focus:border-sky-500 transition-colors cursor-pointer"
              >
                <option value="createdAt_desc">Release Date (newest first)</option>
                <option value="createdAt_asc">Release Date (oldest first)</option>
                <option value="price_asc">Price (low to high)</option>
                <option value="price_desc">Price (high to low)</option>
                <option value="averageRating_desc">Top Rated</option>
              </select>

              {/* Filter Button (mobile only) */}
              <button
                type="button"
                className="md:hidden bg-sky-500 hover:bg-sky-600 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-2xs cursor-pointer"
                onClick={() => setIsSidebarOpen(true)}
              >
                Filter
              </button>
            </div>
          </div>

          {/* Courses Grid/List */}
          <div
            className={
              layout === "grid"
                ? "grid grid-cols-1 mx-auto md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "flex flex-col gap-6"
            }
          >
            {courses.length > 0 ? (
              courses.map((course: any, index: number) => (
                <CourseCard
                  key={course.id || course._id || index}
                  {...course}
                  layout={layout}
                />
              ))
            ) : (
              <p className="col-span-3 text-center text-gray-500">
                No courses found.
              </p>
            )}
          </div>

          {meta && (
            <AppPagination
              currentPage={currentPage}
              totalPages={meta.totalPage}
              onPageChange={handlePageChange}
              ariaLabel="Course pagination"
            />
          )}
        </div>
      </div>
    </div>
  );
}
