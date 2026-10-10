import {
  Code2,
  BookOpen,
  Briefcase,
  FileCheck,
  Book,
  ChevronRight,
} from "lucide-react";
import { useMemo } from "react";
import { Link } from "react-router";
import type { IBlog } from "@/redux/features/blog/blog.type";

interface BlogSidebarProps {
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  latestBlogs: IBlog[];
  onClearFilters: () => void;
}

const CATEGORY_DEFINITIONS = [
  {
    name: "Technology",
    icon: <Code2 className="w-4 h-4 text-sky-500" />,
  },
  {
    name: "Study Tips",
    icon: <BookOpen className="w-4 h-4 text-sky-500" />,
  },
  {
    name: "Career & Future",
    icon: <Briefcase className="w-4 h-4 text-sky-500" />,
  },
  {
    name: "Education News",
    icon: <FileCheck className="w-4 h-4 text-sky-500" />,
  },
  {
    name: "Others",
    icon: <Book className="w-4 h-4 text-sky-500" />,
  },
];

export default function BlogSidebar({
  selectedCategory,
  onSelectCategory,
  selectedTag,
  onSelectTag,
  latestBlogs,
  onClearFilters,
}: BlogSidebarProps) {
  // Dynamically extract unique tags from real articles
  const dynamicTags = useMemo(() => {
    const tagSet = new Set<string>();
    latestBlogs.forEach((blog) => {
      if (Array.isArray(blog.tags)) {
        blog.tags.forEach((tag) => {
          if (tag && tag.trim()) tagSet.add(tag.trim().toLowerCase());
        });
      }
    });

    const tags = Array.from(tagSet);
    if (tags.length > 0) return tags.slice(0, 12);
    // Sensible defaults if database has no tagged articles yet
    return ["technology", "react", "programming", "education", "career", "study tips"];
  }, [latestBlogs]);

  // Count articles per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    latestBlogs.forEach((blog) => {
      const cat = blog.category || "Others";
      counts[cat] = (counts[cat] || 0) + 1;
    });
    return counts;
  }, [latestBlogs]);

  return (
    <div className="flex flex-col gap-6">
      {/* 1. ALL CATEGORIES */}
      <div className="bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
            Categories
          </h3>
          {(selectedCategory || selectedTag) && (
            <button
              onClick={onClearFilters}
              className="text-xs text-sky-500 hover:underline font-semibold cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>

        <div className="flex flex-col divide-y divide-slate-100 dark:divide-border/60">
          {CATEGORY_DEFINITIONS.map((cat) => {
            const isMainActive = selectedCategory === cat.name;
            const count = categoryCounts[cat.name] || 0;

            return (
              <div key={cat.name} className="py-2.5 first:pt-0 last:pb-0">
                <button
                  type="button"
                  onClick={() => onSelectCategory(isMainActive ? null : cat.name)}
                  className={`w-full flex items-center justify-between py-1 cursor-pointer group transition-colors text-left ${
                    isMainActive
                      ? "text-sky-500 font-semibold"
                      : "text-slate-700 dark:text-slate-200 hover:text-sky-500"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="p-1 rounded-md bg-sky-50 dark:bg-sky-950/40">
                      {cat.icon}
                    </span>
                    <span className="text-sm font-medium">{cat.name}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      {count}
                    </span>
                    <ChevronRight
                      size={14}
                      className={`text-slate-400 group-hover:translate-x-0.5 transition-transform ${
                        isMainActive ? "text-sky-500" : ""
                      }`}
                    />
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. LATEST POSTS */}
      <div className="bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-6 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 mb-4">
          Latest Posts
        </h3>

        {latestBlogs.length === 0 ? (
          <p className="text-xs text-slate-400 py-3">No articles published yet.</p>
        ) : (
          <div className="flex flex-col gap-4">
            {latestBlogs.slice(0, 3).map((item) => {
              const formattedDate = new Date(item.createdAt).toLocaleDateString(
                "en-US",
                {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                }
              );

              return (
                <div key={item.id} className="flex items-center gap-3 group">
                  <Link
                    to={`/blogs/${item.id}`}
                    className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800"
                  >
                    <img
                      src={
                        item.coverImage ||
                        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=300&q=80"
                      }
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </Link>

                  <div className="flex flex-col justify-center flex-1 min-w-0">
                    <Link to={`/blogs/${item.id}`}>
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-sky-500 transition-colors line-clamp-2 leading-snug">
                        {item.title}
                      </h4>
                    </Link>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {formattedDate}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      by {item.author?.name || "Author"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 3. POPULAR TAGS */}
      <div className="bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-6 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 mb-4">
          Popular Tags
        </h3>

        <div className="flex flex-wrap gap-2">
          {dynamicTags.map((tag) => {
            const isActive =
              selectedTag?.toLowerCase() === tag.toLowerCase();

            return (
              <button
                key={tag}
                type="button"
                onClick={() =>
                  onSelectTag(isActive ? null : tag)
                }
                className={`text-xs px-3.5 py-1.5 rounded-full transition-all capitalize cursor-pointer ${
                  isActive
                    ? "bg-sky-500 text-white font-medium shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-normal"
                }`}
              >
                #{tag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
