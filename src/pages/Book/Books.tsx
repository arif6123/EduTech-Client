/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAllBooksQuery } from "@/redux/features/book/book.api";
import type { IBookQueryParams } from "@/redux/features/book/book.type";
import { useEffect, useState, useMemo } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Book from "./Book";
import BookSidebar from "./BookSidebar";

export default function Books() {
  // Mobile drawer state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Accordion toggle states
  const [openCategory, setOpenCategory] = useState(true);
  const [openCopyType, setOpenCopyType] = useState(true);
  const [openLanguage, setOpenLanguage] = useState(true);
  const [openPrice, setOpenPrice] = useState(true);
  const [openRating, setOpenRating] = useState(true);

  // Filter selection states
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedCopyTypes, setSelectedCopyTypes] = useState<string[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string>("");
  const [minPrice, setMinPrice] = useState<string>("");
  const [maxPrice, setMaxPrice] = useState<string>("");
  const [selectedRating, setSelectedRating] = useState<number | null>(null);

  // Pagination & Sorting states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;
  const [sortOption, setSortOption] = useState("createdAt_desc");

  // Translate sortOption to sortBy & sortOrder
  const { sortBy, sortOrder } = useMemo(() => {
    const [by, order] = sortOption.split("_");
    return {
      sortBy: by || "createdAt",
      sortOrder: (order as "asc" | "desc") || "desc",
    };
  }, [sortOption]);

  // Construct query parameters
  const queryParams: IBookQueryParams = useMemo(() => {
    let resolvedMinPrice: number | undefined = undefined;
    let resolvedMaxPrice: number | undefined = undefined;

    if (selectedPriceRange === "under-15") {
      resolvedMinPrice = 0;
      resolvedMaxPrice = 15;
    } else if (selectedPriceRange === "15-30") {
      resolvedMinPrice = 15;
      resolvedMaxPrice = 30;
    } else if (selectedPriceRange === "above-30") {
      resolvedMinPrice = 30;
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
      copyType:
        selectedCopyTypes.length > 0
          ? selectedCopyTypes.join(",")
          : undefined,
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
    selectedCopyTypes,
    selectedLanguages,
    selectedPriceRange,
    minPrice,
    maxPrice,
    selectedRating,
    sortBy,
    sortOrder,
  ]);

  // Fetch books from server
  const { data } = useAllBooksQuery(queryParams);
  const books = data?.data || [];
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

  const handleCopyTypeChange = (copyType: string) => {
    setSelectedCopyTypes((prev) =>
      prev.includes(copyType)
        ? prev.filter((t) => t !== copyType)
        : [...prev, copyType]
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
    setSelectedCopyTypes([]);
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

  // Lock body scroll when mobile drawer is open, close on Esc
  useEffect(() => {
    if (isSidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSidebarOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSidebarOpen]);

  const sidebarProps = {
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
    setMinPrice: handleCustomMinPriceChange,
    maxPrice,
    setMaxPrice: handleCustomMaxPriceChange,

    selectedRating,
    handleRatingChange,

    onClearAll: handleClearAll,
  };

  return (
    <div className="">
      {/* Title */}
      <div className="bg-sky-500 w-[100vw] relative left-[50%] right-[50%] ml-[-50vw] mr-[-50vw]">
        <h1 className="max-w-[1256px] mx-auto text-[28px] sm:text-[32px] md:text-[36px] text-white font-bold py-8">
          Discover Books
        </h1>
      </div>

      {/* Layout: sidebar + content */}
      <div className="flex relative mt-6">
        {/* Desktop sidebar */}
        <aside className="hidden md:block w-[290px]">
          <BookSidebar {...sidebarProps} />
        </aside>

        {/* Main content */}
        <section className="flex-1 px-6">
          {/* Top bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 gap-4">
            <p className="font-semibold text-base">
              Showing {books.length} of {meta?.total ?? books.length}
            </p>

            <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
              <select
                value={sortOption}
                onChange={(e) => {
                  setSortOption(e.target.value);
                  setCurrentPage(1);
                }}
                className="select h-10 max-w-[280px] w-full select-info outline-none focus:ring-0 focus:outline-none border border-sky-500 px-4 cursor-pointer"
              >
                <option value="createdAt_desc">Release Date (newest first)</option>
                <option value="createdAt_asc">Release Date (oldest first)</option>
                <option value="softPrice_asc">Soft Price (low to high)</option>
                <option value="softPrice_desc">Soft Price (high to low)</option>
                <option value="hardPrice_asc">Hard Price (low to high)</option>
                <option value="hardPrice_desc">Hard Price (high to low)</option>
                <option value="rating_desc">Top Rated</option>
                <option value="title_asc">Title (A - Z)</option>
              </select>

              {/* Filter button (mobile only) */}
              <button
                className="md:hidden bg-sky-500 text-white px-4 py-2 rounded"
                onClick={() => setIsSidebarOpen(true)}
              >
                Filter
              </button>
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mx-auto">
            {books.length > 0 ? (
              books.map((book: any, index: number) => (
                <Book key={book.id || book._id || index} book={book} />
              ))
            ) : (
              <p className="col-span-3 text-center text-gray-500 py-10">
                No books found.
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
        </section>
      </div>

      {/* Mobile Drawer */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-50 flex">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Drawer */}
          <div className="relative h-full w-[85vw] max-w-[320px] bg-white dark:bg-black shadow-lg p-4 z-50 overflow-y-auto">
            <button
              className="absolute top-3 right-3 text-gray-600"
              onClick={() => setIsSidebarOpen(false)}
              aria-label="Close filters"
            >
              <X size={24} />
            </button>

            <BookSidebar {...sidebarProps} />
          </div>
        </div>
      )}
    </div>
  );
}
