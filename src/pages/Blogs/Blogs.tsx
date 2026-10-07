import { useState, useMemo } from "react";
import { LayoutGrid, LayoutList, Search, ChevronDown } from "lucide-react";
import { Link } from "react-router";
import BlogCard, { type IBlog } from "./BlogCard";
import BlogSidebar from "./BlogSidebar";

// Curated mock data inspired by the design and matching our backend API schema
const BLOG_POSTS: IBlog[] = [
  {
    id: "blog-1",
    title: "A Beginner’s Roadmap to Web Development in 2024",
    content:
      "A comprehensive, step-by-step roadmap covering HTML5 semantic layout, modern CSS styling with Tailwind, React 19 fundamentals, and backend API integration for aspiring developers.",
    coverImage:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800&q=80",
    category: "Web Development",
    tags: ["react", "javascript", "career"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: true,
    viewsCount: 1240,
    author: {
      name: "Daniel Kim",
      picture: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      role: "Instructor",
    },
    _count: { likes: 78, comments: 16 },
    isLikedByMe: true,
    createdAt: "2024-01-12T10:00:00.000Z",
  },
  {
    id: "blog-2",
    title: "10 Study Habits That Actually Make a Difference",
    content:
      "Proven study techniques including the Pomodoro method, active recall, spaced repetition, and digital note-taking strategies to maximize learning efficiency without fatigue.",
    coverImage:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
    category: "Study Tips",
    tags: ["study plan", "interview"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 940,
    author: {
      name: "Priya Sharma",
      picture: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
      role: "Instructor",
    },
    _count: { likes: 62, comments: 11 },
    isLikedByMe: false,
    createdAt: "2024-01-08T12:00:00.000Z",
  },
  {
    id: "blog-3",
    title: "How to Prepare for Exams Without Burnout",
    content:
      "Actionable techniques to organize your revision schedule, maintain mental well-being, and tackle challenging technical questions during peak exam periods.",
    coverImage:
      "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    category: "Exam Preparation",
    tags: ["study plan", "career"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 820,
    author: {
      name: "Alex Chen",
      picture: null,
      role: "Instructor",
    },
    _count: { likes: 45, comments: 9 },
    isLikedByMe: false,
    createdAt: "2023-12-28T09:30:00.000Z",
  },
  {
    id: "blog-4",
    title: "Designing Engaging Learning Experiences in the Digital Age",
    content:
      "How interactive components, gamified progress milestones, and community-driven feedback loops dramatically enhance student engagement and retention rates.",
    coverImage:
      "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80",
    category: "Learning Design",
    tags: ["ui design", "career"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 710,
    author: {
      name: "Maria Lopez",
      picture: null,
      role: "Student",
    },
    _count: { likes: 39, comments: 6 },
    isLikedByMe: false,
    createdAt: "2023-12-20T14:15:00.000Z",
  },
  {
    id: "blog-5",
    title: "7 Must-Read Programming Books for Every Developer",
    content:
      "From Clean Code and Design Patterns to System Design and JavaScript The Good Parts, discover the essential literature every software engineer should keep on their shelf.",
    coverImage:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80",
    category: "Book Reviews",
    tags: ["books", "javascript", "python"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 1105,
    author: {
      name: "James Park",
      picture: null,
      role: "Student",
    },
    _count: { likes: 84, comments: 14 },
    isLikedByMe: true,
    createdAt: "2023-12-14T11:00:00.000Z",
  },
  {
    id: "blog-6",
    title: "A Practical Guide to Data Science for Real-World Projects",
    content:
      "Learn how to extract, clean, visualize, and build predictive machine learning models using Python, Pandas, and Scikit-Learn on industry datasets.",
    coverImage:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
    category: "Data Science",
    tags: ["data science", "python"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 950,
    author: {
      name: "Sarah Johnson",
      picture: null,
      role: "Instructor",
    },
    _count: { likes: 53, comments: 12 },
    isLikedByMe: false,
    createdAt: "2023-12-05T08:00:00.000Z",
  },
  {
    id: "blog-7",
    title: "5 In-Demand Tech Skills to Learn in 2024",
    content:
      "Exploring full-stack TypeScript, Cloud Architecture, DevOps automation, Prompt Engineering, and AI application frameworks shaping tech hiring.",
    coverImage:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80",
    category: "Web Development",
    tags: ["career", "react", "javascript"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 1320,
    author: {
      name: "Daniel Kim",
      picture: null,
      role: "Instructor",
    },
    _count: { likes: 92, comments: 20 },
    isLikedByMe: false,
    createdAt: "2024-01-10T16:00:00.000Z",
  },
  {
    id: "blog-8",
    title: "How to Build a Learning Routine That Sticks",
    content:
      "Strategies for building sustainable daily habits, setting realistic learning goals, and managing mental fatigue when studying software engineering.",
    coverImage:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    category: "Study Tips",
    tags: ["study plan"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 680,
    author: {
      name: "Priya Sharma",
      picture: null,
      role: "Instructor",
    },
    _count: { likes: 41, comments: 8 },
    isLikedByMe: false,
    createdAt: "2024-01-04T13:00:00.000Z",
  },
  {
    id: "blog-9",
    title: "From Student to Pro: A Career Roadmap in Tech",
    content:
      "How to craft a competitive portfolio, prepare for behavioral & system design interviews, and land your first engineering role in tech.",
    coverImage:
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80",
    category: "Career Advice",
    tags: ["career", "interview"],
    isEveryoneTagged: false,
    visibility: "PUBLIC",
    isPinned: false,
    viewsCount: 890,
    author: {
      name: "Maria Lopez",
      picture: null,
      role: "Student",
    },
    _count: { likes: 67, comments: 15 },
    isLikedByMe: false,
    createdAt: "2023-12-22T15:00:00.000Z",
  },
];

export default function Blogs() {
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"newest" | "views" | "likes">("newest");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const handleClearFilters = () => {
    setSearchTerm("");
    setSelectedCategory(null);
    setSelectedTag(null);
    setCurrentPage(1);
  };

  // Filter & Sort
  const filteredBlogs = useMemo(() => {
    return BLOG_POSTS.filter((blog) => {
      // Search
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesTitle = blog.title.toLowerCase().includes(query);
        const matchesContent = blog.content.toLowerCase().includes(query);
        const matchesCategory = blog.category.toLowerCase().includes(query);
        const matchesAuthor = blog.author.name.toLowerCase().includes(query);
        if (!matchesTitle && !matchesContent && !matchesCategory && !matchesAuthor) {
          return false;
        }
      }

      // Category
      if (selectedCategory) {
        if (selectedCategory === "Programming") {
          if (
            blog.category !== "Web Development" &&
            blog.category !== "App Development"
          ) {
            return false;
          }
        } else if (blog.category.toLowerCase() !== selectedCategory.toLowerCase()) {
          return false;
        }
      }

      // Tag
      if (selectedTag) {
        if (!blog.tags.map((t) => t.toLowerCase()).includes(selectedTag.toLowerCase())) {
          return false;
        }
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
      if (sortBy === "views") {
        return b.viewsCount - a.viewsCount;
      }
      if (sortBy === "likes") {
        return b._count.likes - a._count.likes;
      }
      return 0;
    });
  }, [searchTerm, selectedCategory, selectedTag, sortBy]);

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
      {/* 1. HERO HEADER AREA (Matching reference image) */}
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

      {/* 2. CONTROLS TOOLBAR (Left: View toggles & Sort | Right: Rounded Search Bar) */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-8 mb-8 border-b border-slate-100 dark:border-border/60">
        {/* Left Controls */}
        <div className="flex items-center gap-4">
          {/* Grid / List Switcher */}
          <div className="flex items-center gap-1 text-slate-400">
            <button
              onClick={() => setLayout("grid")}
              className={`p-1.5 rounded-lg transition-colors ${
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
              className={`p-1.5 rounded-lg transition-colors ${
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

        {/* Right Search Input (Pill style matching the image) */}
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
          <button className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-sky-600 hover:bg-sky-700 text-white flex items-center justify-center transition-colors shadow-xs">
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
                className="text-xs text-rose-500 hover:underline font-semibold"
              >
                Clear Filter
              </button>
            </div>
          )}

          {/* Cards Grid / List */}
          {currentBlogs.length > 0 ? (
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
            <div className="text-center py-20 bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-8">
              <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-1">
                No articles found
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                We couldn't find any articles matching your search or filters.
              </p>
              <button
                onClick={handleClearFilters}
                className="bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center mt-12 gap-2">
              <button
                disabled={currentPage === 1}
                onClick={() => handlePageChange(currentPage - 1)}
                className="px-3.5 py-1.5 text-xs font-semibold border border-slate-200 dark:border-border rounded-xl disabled:opacity-40 bg-white dark:bg-card hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Prev
              </button>

              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index}
                  onClick={() => handlePageChange(index + 1)}
                  className={`w-8 h-8 flex items-center justify-center text-xs font-bold rounded-xl border transition-all ${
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
                className="px-3.5 py-1.5 text-xs font-semibold border border-slate-200 dark:border-border rounded-xl disabled:opacity-40 bg-white dark:bg-card hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: SIDEBAR (4 Cols - matching reference image) */}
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
            latestBlogs={BLOG_POSTS}
            onClearFilters={handleClearFilters}
          />
        </aside>
      </div>
    </div>
  );
}
