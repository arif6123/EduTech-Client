/* eslint-disable @typescript-eslint/no-explicit-any */
import { useAllBooksQuery } from "@/redux/features/book/book.api";
import type { IBookQueryParams } from "@/redux/features/book/book.type";
import { useEffect, useState, useMemo } from "react";
import { X } from "lucide-react";
import PublicPageBanner from "@/components/layout/PublicPageBanner";
import AppPagination from "@/components/ui/app-pagination";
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
      {/* Page banner */}
      <PublicPageBanner title="Discover Books" />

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
            <div>
              <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Showing {books.length} of {meta?.total ?? books.length} Books
              </p>
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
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
                <option value="softPrice_asc">Soft Price (low to high)</option>
                <option value="softPrice_desc">Soft Price (high to low)</option>
                <option value="hardPrice_asc">Hard Price (low to high)</option>
                <option value="hardPrice_desc">Hard Price (high to low)</option>
                <option value="rating_desc">Top Rated</option>
                <option value="title_asc">Title (A - Z)</option>
              </select>

              {/* Filter button (mobile only) */}
              <button
                type="button"
                className="md:hidden bg-sky-500 hover:bg-sky-600 text-white px-3.5 py-2 rounded-xl text-xs font-semibold shadow-2xs cursor-pointer"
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

          {meta && (
            <AppPagination
              currentPage={currentPage}
              totalPages={meta.totalPage}
              onPageChange={handlePageChange}
              ariaLabel="Book pagination"
            />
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
