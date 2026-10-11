/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAllCoursesQuery } from "@/redux/features/course/course.api";
import type { ICourseQueryParams } from "@/redux/features/course/course.type";
import { ChevronLeft, ChevronRight, LayoutGrid, LayoutList, X } from "lucide-react";
import { useState, useMemo } from "react";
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

  // Windowed pagination items
  const paginationItems = useMemo(() => {
    if (!meta || meta.totalPage <= 1) return [];
    const total = meta.totalPage;
    const current = currentPage;

    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    if (current <= 3) {
      return [1, 2, 3, 4, "...", total];
    }

    if (current >= total - 2) {
      return [1, "...", total - 3, total - 2, total - 1, total];
    }

    return [1, "...", current - 1, current, current + 1, "...", total];
  }, [meta?.totalPage, currentPage]);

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
      {/* title */}
      <div className="bg-sky-500 max-w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw]">
        <h1 className="max-w-[1256px] mx-auto text-[28px] sm:text-[32px] md:text-[36px] text-white font-bold py-8">
          Discover Books
        </h1>
      </div>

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
          <div className="flex flex-col justify-between">
            <div className="mb-4">
              <p className="font-semibold text-base">
                Showing {courses.length} of {meta?.total ?? courses.length}
              </p>
            </div>

            <div className="flex justify-between w-full">
              {/* Layout Switcher */}
              <div className="flex">
                <div
                  onClick={() => setLayout("grid")}
                  className={
                    layout === "grid"
                      ? "w-12 h-12 bg-sky-500 flex items-center text-white  justify-center rounded-l-xl"
                      : "w-12 h-12 hover:bg-sky-200 flex justify-center items-center bg-white rounded-l-xl dark:bg-black"
                  }
                >
                  <LayoutGrid className="text-2xl" />
                </div>
                <div
                  onClick={() => setLayout("list")}
                  className={
                    layout === "list"
                      ? "w-12 h-12 bg-sky-500 flex items-center justify-center rounded-r-xl"
                      : "w-12 h-12 hover:bg-sky-200 flex justify-center bg-white items-center rounded-r-xl dark:bg-black"
                  }
                >
                  <LayoutList className="text-2xl" />
                </div>
              </div>
              <select
                value={sortOption}
                onChange={(e) => {
                  setSortOption(e.target.value);
                  setCurrentPage(1);
                }}
                className="select h-10 max-w-[300px] w-full select-info outline-none focus:ring-0 focus:outline-none border border-sky-500 px-4 mr-4 cursor-pointer"
              >
                <option value="createdAt_desc">Release Date (newest first)</option>
                <option value="createdAt_asc">Release Date (oldest first)</option>
                <option value="price_asc">Price (low to high)</option>
                <option value="price_desc">Price (high to low)</option>
                <option value="averageRating_desc">Top Rated</option>
              </select>

              {/* Filter Button (mobile only) */}
              <button
                className="md:hidden bg-sky-500 text-white px-4 py-2 rounded"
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

          {/* Pagination */}
          {meta && meta.totalPage > 1 && (
            <div className="flex items-center justify-center my-8 gap-2 flex-wrap">
              {/* Prev Button */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="h-9 px-3 flex items-center justify-center gap-1 text-sm font-medium border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-gray-700 dark:text-gray-300 rounded-[4px] cursor-pointer hover:bg-gray-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Previous Page"
              >
                <ChevronLeft size={16} />
                <span>Prev</span>
              </button>

              {/* Page Numbers & Ellipsis */}
              {paginationItems.map((item, index) => {
                if (typeof item === "string") {
                  return (
                    <span
                      key={`ellipsis-${index}`}
                      className="h-9 w-9 flex items-center justify-center text-sm text-gray-400 select-none"
                    >
                      ...
                    </span>
                  );
                }

                const isActive = currentPage === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => handlePageChange(item)}
                    className={`min-w-[36px] h-9 px-3 flex items-center justify-center text-sm font-medium border rounded-[4px] cursor-pointer transition-colors ${
                      isActive
                        ? "bg-sky-500 border-sky-500 text-white shadow-sm"
                        : "bg-white dark:bg-neutral-900 border-gray-200 dark:border-neutral-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}

              {/* Next Button */}
              <button
                type="button"
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === meta.totalPage}
                className="h-9 px-3 flex items-center justify-center gap-1 text-sm font-medium border border-gray-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 text-gray-700 dark:text-gray-300 rounded-[4px] cursor-pointer hover:bg-gray-100 dark:hover:bg-neutral-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                aria-label="Next Page"
              >
                <span>Next</span>
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
