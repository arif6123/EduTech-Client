import { useState, useMemo } from "react";
import {
  LayoutGrid,
  LayoutList,
  Search,
  ChevronDown,
  Loader2,
  RefreshCw,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router";
import BlogCard from "./BlogCard";
import BlogSidebar from "./BlogSidebar";
import { useGetAllBlogsQuery } from "@/redux/features/blog/blog.api";

export default function Blogs() {
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"newest" | "views" | "likes">("newest");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Real API Query
  const {
    data: blogsResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetAllBlogsQuery();

  const allBlogs = useMemo(() => {
    return blogsResponse?.data || [];
  }, [blogsResponse]);

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory(null);
    setSelectedTag(null);
    setCurrentPage(1);
  };

  // Filter & Sort
  const filteredBlogs = useMemo(() => {
    return allBlogs
      .filter((blog) => {
        // Search term
        if (searchTerm.trim()) {
          const query = searchTerm.toLowerCase();
          const matchesTitle = blog.title?.toLowerCase().includes(query);
          const matchesContent = (blog.content || "").toLowerCase().includes(query);
          const matchesCategory = (blog.category || "").toLowerCase().includes(query);
          const matchesAuthor = (blog.author?.name || "").toLowerCase().includes(query);
          const matchesTags = Array.isArray(blog.tags)
            ? blog.tags.some((t) => t?.toLowerCase().includes(query))
            : false;

          if (
            !matchesTitle &&
            !matchesContent &&
            !matchesCategory &&
            !matchesAuthor &&
            !matchesTags
          ) {
            return false;
          }
        }

        // Category filter
        if (selectedCategory) {
          if (
            (blog.category || "").toLowerCase() !==
            selectedCategory.toLowerCase()
          ) {
            return false;
          }
        }

        // Tag filter
        if (selectedTag) {
          if (
            !Array.isArray(blog.tags) ||
            !blog.tags
              .map((t) => t?.toLowerCase())
              .includes(selectedTag.toLowerCase())
          ) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        // Pinned posts come first
        if (a.isPinned && !b.isPinned) return -1;
        if (!a.isPinned && b.isPinned) return 1;

        if (sortBy === "newest") {
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        }
        if (sortBy === "views") {
          return (b.viewsCount ?? 0) - (a.viewsCount ?? 0);
        }
        if (sortBy === "likes") {
          return (b._count?.likes ?? 0) - (a._count?.likes ?? 0);
        }
        return 0;
      });
  }, [allBlogs, searchTerm, selectedCategory, selectedTag, sortBy]);

  const totalPages = Math.ceil(filteredBlogs.length / itemsPerPage);
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentBlogs = filteredBlogs.slice(indexOfFirstItem, indexOfLastItem);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-[1256px] mx-auto px-4 py-8">
      {/* 1. HERO HEADER AREA */}
      <div className="flex flex-col items-center text-center pt-4 pb-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-500 mb-4">
          <Link to="/" className="hover:text-sky-500 transition-colors">
            HOME
          </Link>
          <span className="text-slate-400">/</span>
          <span className="text-slate-900 dark:text-slate-100 font-extrabold">
            BLOG
          </span>
        </nav>

        {/* Big Bold Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-slate-900 dark:text-slate-100 uppercase mb-4">
          LEARN,{" "}
          <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-500">
            GROW &
          </span>{" "}
          INSPIRE
        </h1>

        {/* Subtitle */}
        <p className="max-w-2xl text-slate-500 dark:text-slate-400 text-sm sm:text-base leading-relaxed">
          Actionable ideas, practical guides and inspiring stories for modern
          learners. Build skills, advance your career, and make learning a lifelong
          habit.
        </p>
      </div>

      {/* 2. CONTROLS TOOLBAR */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-100 dark:border-border/60">
        {/* Left Controls */}
        <div className="flex items-center gap-4">
          {/* Grid / List Switcher */}
          <div className="flex items-center gap-1 text-slate-400">
            <button
              onClick={() => setLayout("grid")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                layout === "grid"
                  ? "text-sky-500 bg-sky-50 dark:bg-sky-950/40"
                  : "hover:text-slate-600 dark:hover:text-slate-300"
              }`}
              title="Grid View"
            >
              <LayoutGrid size={20} />
            </button>
            <button
              onClick={() => setLayout("list")}
              className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                layout === "list"
                  ? "text-sky-500 bg-sky-50 dark:bg-sky-950/40"
                  : "hover:text-slate-600 dark:hover:text-slate-300"
              }`}
              title="List View"
            >
              <LayoutList size={20} />
            </button>
          </div>

          <div className="h-4 w-px bg-slate-200 dark:bg-border" />

          {/* Results count */}
          <span className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
            Showing {filteredBlogs.length} results
          </span>

          <div className="h-4 w-px bg-slate-200 dark:bg-border" />

          {/* Sort Dropdown */}
          <div className="relative flex items-center">
            <select
              value={sortBy}
              onChange={(e) =>
                setSortBy(e.target.value as "newest" | "views" | "likes")
              }
              className="appearance-none bg-transparent text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 pr-5 py-1 outline-none cursor-pointer hover:text-sky-500 transition-colors"
            >
              <option value="newest">Sort by: Newest</option>
              <option value="views">Sort by: Most Popular</option>
              <option value="likes">Sort by: Most Liked</option>
            </select>
            <ChevronDown
              size={14}
              className="absolute right-0 pointer-events-none text-slate-400"
            />
          </div>
        </div>

        {/* Right Search Input */}
        <div className="relative w-full sm:w-80">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search articles..."
            className="w-full bg-slate-50 dark:bg-card border border-slate-200 dark:border-border rounded-full pl-5 pr-12 py-2.5 text-xs sm:text-sm outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-all placeholder:text-slate-400"
          />
          <button
            type="button"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center transition-colors shadow-xs"
          >
            <Search size={14} />
          </button>
        </div>
      </div>

      {/* 3. MAIN TWO-COLUMN CONTENT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT COLUMN: BLOG POSTS (8 Cols) */}
        <div className="lg:col-span-8 flex flex-col justify-between">
          {/* Active Filter indicator */}
          {(selectedCategory || selectedTag || searchTerm) && (
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-border/60">
              <span className="text-xs text-slate-500">
                Filtering by:{" "}
                <strong className="text-sky-500">
                  {selectedCategory || (selectedTag && `#${selectedTag}`) || `"${searchTerm}"`}
                </strong>
              </span>
              <button
                onClick={handleClearFilters}
                className="text-xs text-rose-500 hover:underline font-semibold cursor-pointer"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Loading Skeleton State */}
          {isLoading ? (
            <div
              className={
                layout === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10"
                  : "flex flex-col gap-6"
              }
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl border border-slate-100 dark:border-border bg-white dark:bg-card p-4 animate-pulse flex flex-col gap-3"
                >
                  <div className="w-full aspect-16/10 bg-slate-200 dark:bg-slate-800 rounded-xl" />
                  <div className="h-3 w-20 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="h-5 w-4/5 bg-slate-200 dark:bg-slate-800 rounded" />
                  <div className="h-3 w-full bg-slate-200 dark:bg-slate-800 rounded mt-1" />
                  <div className="h-8 border-t border-slate-100 dark:border-border mt-3 flex justify-between items-center pt-2">
                    <div className="h-3 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
                    <div className="h-3 w-16 bg-slate-200 dark:bg-slate-800 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            /* Error State */
            <div className="text-center py-16 bg-white dark:bg-card border border-rose-100 dark:border-rose-950 rounded-2xl p-8">
              <AlertCircle className="w-10 h-10 text-rose-500 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
                Failed to load articles
              </h3>
              <p className="text-xs text-slate-400 mb-4 max-w-sm mx-auto">
                {(error as any)?.data?.message ||
                  (error as any)?.message ||
                  "Unable to connect to the server. Please check your network or try again."}
              </p>
              <button
                onClick={() => refetch()}
                className="inline-flex items-center gap-2 bg-[#0ea5e9] hover:bg-sky-600 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors cursor-pointer"
              >
                <RefreshCw size={14} /> Retry
              </button>
            </div>
          ) : currentBlogs.length > 0 ? (
            /* Real Cards Grid / List */
            <div
              className={
                layout === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-10"
                  : "flex flex-col gap-6"
              }
            >
              {currentBlogs.map((blog) => (
                <BlogCard key={blog.id} blog={blog} layout={layout} />
              ))}
            </div>
          ) : (
            /* Empty State */
            <div className="text-center py-20 bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-8">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
                No articles found
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                We couldn't find any articles matching your search or filters.
              </p>
              <button
                onClick={handleClearFilters}
                className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {!isLoading && totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="px-3.5 py-1.5 text-xs font-semibold border border-slate-200 dark:border-border rounded-xl disabled:opacity-40 bg-white dark:bg-card hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => handlePageChange(index + 1)}
                  className={`w-8 h-8 flex items-center justify-center text-xs font-bold rounded-xl border transition-all cursor-pointer ${
                    currentPage === index + 1
                      ? "bg-sky-500 text-white border-sky-500 shadow-xs"
                      : "bg-white dark:bg-card border-slate-200 dark:border-border hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                disabled={currentPage === totalPages}
                onClick={() => handlePageChange(currentPage + 1)}
                className="px-3.5 py-1.5 text-xs font-semibold border border-slate-200 dark:border-border rounded-xl disabled:opacity-40 bg-white dark:bg-card hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: SIDEBAR (4 Cols) */}
        <aside className="lg:col-span-4 sticky top-20">
          <BlogSidebar
            selectedCategory={selectedCategory}
            onSelectCategory={(cat) => {
              setSelectedCategory(cat);
              setCurrentPage(1);
            }}
            selectedTag={selectedTag}
            onSelectTag={(tag) => {
              setSelectedTag(tag);
              setCurrentPage(1);
            }}
            latestBlogs={allBlogs}
            onClearFilters={handleClearFilters}
          />
        </aside>
      </div>
    </div>
  );
}
