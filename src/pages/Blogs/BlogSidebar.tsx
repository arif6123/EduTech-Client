import {
  Code2,
  BookOpen,
  Briefcase,
  FileCheck,
  Book,
  ChevronRight,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import type { IBlog } from "./BlogCard";

interface BlogSidebarProps {
  selectedCategory: string | null;
  onSelectCategory: (cat: string | null) => void;
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  latestBlogs: IBlog[];
  onClearFilters: () => void;
}

export default function BlogSidebar({
  selectedCategory,
  onSelectCategory,
  selectedTag,
  onSelectTag,
  latestBlogs,
  onClearFilters,
}: BlogSidebarProps) {
  const [openProgramming, setOpenProgramming] = useState(true);

  const categories = [
    {
      id: "programming",
      name: "Programming",
      icon: <Code2 className="w-4 h-4 text-sky-500" />,
      subcategories: ["Web Development", "App Development"],
    },
    {
      id: "study-tips",
      name: "Study Tips",
      icon: <BookOpen className="w-4 h-4 text-sky-500" />,
    },
    {
      id: "career-advice",
      name: "Career Advice",
      icon: <Briefcase className="w-4 h-4 text-sky-500" />,
    },
    {
      id: "exam-preparation",
      name: "Exam Preparation",
      icon: <FileCheck className="w-4 h-4 text-sky-500" />,
    },
    {
      id: "book-reviews",
      name: "Book Reviews",
      icon: <Book className="w-4 h-4 text-sky-500" />,
    },
  ];

  const popularTags = [
    "react",
    "javascript",
    "ui design",
    "study plan",
    "interview",
    "career",
    "python",
    "data science",
    "books",
  ];

  return (
    <div className="flex flex-col gap-6">
      {/* 1. ALL CATEGORIES */}
      <div className="bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-6 shadow-xs">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">
            All Categories
          </h3>
          {(selectedCategory || selectedTag) && (
            <button
              onClick={onClearFilters}
              className="text-xs text-sky-500 hover:underline font-semibold"
            >
              Reset
            </button>
          )}
        </div>

        <div className="flex flex-col divide-y divide-slate-100 dark:divide-border/60">
          {categories.map((cat) => {
            const hasSub = Boolean(cat.subcategories);
            const isMainActive = selectedCategory === cat.name;

            return (
              <div key={cat.id} className="py-2.5 first:pt-0 last:pb-0">
                <div
                  onClick={() => {
                    if (hasSub) {
                      setOpenProgramming(!openProgramming);
                    } else {
                      onSelectCategory(isMainActive ? null : cat.name);
                    }
                  }}
                  className={`flex items-center justify-between py-1 cursor-pointer group transition-colors ${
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

                  {hasSub ? (
                    <ChevronDown
                      size={16}
                      className={`text-slate-400 transition-transform duration-200 ${
                        openProgramming ? "rotate-0" : "-rotate-90"
                      }`}
                    />
                  ) : (
                    <ChevronRight
                      size={16}
                      className="text-slate-400 group-hover:translate-x-0.5 transition-transform"
                    />
                  )}
                </div>

                {/* Subcategories (e.g. Web Development, App Development) */}
                {hasSub && openProgramming && cat.subcategories && (
                  <div className="pl-9 pr-2 pt-2 flex flex-col gap-2">
                    {cat.subcategories.map((sub) => {
                      const isSubActive = selectedCategory === sub;
                      return (
                        <button
                          key={sub}
                          onClick={() =>
                            onSelectCategory(isSubActive ? null : sub)
                          }
                          className={`text-left text-xs transition-colors flex items-center gap-2 ${
                            isSubActive
                              ? "text-sky-500 font-bold"
                              : "text-slate-500 hover:text-sky-500 dark:text-slate-400"
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isSubActive ? "bg-sky-500" : "bg-slate-300 dark:bg-slate-600"
                            }`}
                          />
                          {sub}
                        </button>
                      );
                    })}
                  </div>
                )}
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
                    by {item.author.name}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. POPULAR TAGS */}
      <div className="bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-6 shadow-xs">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 mb-4">
          Popular Tags
        </h3>

        <div className="flex flex-wrap gap-2">
          {popularTags.map((tag) => {
            const isActive =
              selectedTag?.toLowerCase() === tag.toLowerCase();

            return (
              <button
                key={tag}
                onClick={() =>
                  onSelectTag(isActive ? null : tag)
                }
                className={`text-xs px-3.5 py-1.5 rounded-full transition-all capitalize ${
                  isActive
                    ? "bg-sky-500 text-white font-medium shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 font-normal"
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
