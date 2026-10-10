import { Eye, Heart, MessageSquare, Pin, Lock, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import { toast } from "sonner";
import type { IBlog } from "@/redux/features/blog/blog.type";
import { useToggleLikeMutation } from "@/redux/features/blog/blog.api";
import { formatBlogContent } from "./BlogDetails";

export type { IBlog };

interface BlogCardProps {
  blog: IBlog;
  layout?: "grid" | "list";
}

export default function BlogCard({ blog, layout = "grid" }: BlogCardProps) {
  const [toggleLike, { isLoading: isLiking }] = useToggleLikeMutation();
  const [isLiked, setIsLiked] = useState(blog.isLikedByMe ?? false);
  const [likesCount, setLikesCount] = useState(blog._count?.likes ?? 0);

  // Keep local state in sync when blog props update
  useEffect(() => {
    setIsLiked(blog.isLikedByMe ?? false);
    setLikesCount(blog._count?.likes ?? 0);
  }, [blog.isLikedByMe, blog._count?.likes]);

  const handleLikeToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLiking) return;

    // Optimistic UI update
    const previousLiked = isLiked;
    const previousCount = likesCount;
    setIsLiked(!previousLiked);
    setLikesCount(previousLiked ? Math.max(0, previousCount - 1) : previousCount + 1);

    try {
      const res = await toggleLike(blog.id).unwrap();
      if (res?.data) {
        setIsLiked(res.data.isLiked);
        setLikesCount(res.data.totalLikes);
      }
    } catch (err: any) {
      // Revert optimistic update
      setIsLiked(previousLiked);
      setLikesCount(previousCount);
      toast.error(err?.data?.message || err?.message || "Please login to like this article");
    }
  };

  const formattedDate = new Date(blog.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const authorName = blog.author?.name || "Author";
  const commentsCount = blog._count?.comments ?? 0;
  const viewsCount = blog.viewsCount ?? 0;
  const plainTextContent = formatBlogContent(blog.content || "")
    .replace(/<[^>]+>/g, "")
    .trim();

  // List layout
  if (layout === "list") {
    return (
      <div className="group bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 p-4 sm:p-5 flex flex-col md:flex-row gap-5">
        {/* Cover Image */}
        <div className="relative md:w-64 h-48 md:h-auto shrink-0 overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800">
          <Link to={`/blogs/${blog.id}`}>
            <img
              src={
                blog.coverImage ||
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
              }
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>
          {blog.isPinned && (
            <span className="absolute top-2.5 left-2.5 bg-amber-500 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow">
              <Pin className="w-3 h-3 fill-current" /> Pinned
            </span>
          )}
          {blog.visibility === "PRIVATE" && (
            <span className="absolute top-2.5 right-2.5 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
              <Lock className="w-3 h-3 text-amber-400" /> Private
            </span>
          )}
        </div>

        {/* Content */}
        <div className="flex flex-col justify-between flex-1 py-1">
          <div>
            <span className="text-sky-500 dark:text-sky-400 text-xs font-bold uppercase tracking-wider">
              {blog.category}
            </span>

            <Link to={`/blogs/${blog.id}`}>
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-500 transition-colors line-clamp-2 mt-1 mb-2">
                {blog.title}
              </h2>
            </Link>

            <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2 mb-3">
              {plainTextContent}
            </p>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-3 border-t border-slate-100 dark:border-border/60">
            <div className="flex items-center gap-1.5 font-medium">
              <span>{formattedDate}</span>
              <span>|</span>
              <span>by {authorName}</span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleLikeToggle}
                disabled={isLiking}
                className={`flex items-center gap-1 transition-colors cursor-pointer ${
                  isLiked ? "text-rose-500 font-semibold" : "hover:text-rose-500"
                }`}
                title="Like article"
              >
                {isLiking ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Heart
                    className={`w-3.5 h-3.5 ${
                      isLiked ? "fill-rose-500 text-rose-500" : ""
                    }`}
                  />
                )}
                <span>{likesCount}</span>
              </button>
              <div className="flex items-center gap-1">
                <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
                <span>{commentsCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-slate-400" />
                <span>{viewsCount}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Grid layout
  return (
    <div className="group flex flex-col justify-between transition-all duration-300">
      <div>
        {/* Card Image */}
        <div className="relative w-full aspect-16/10 overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800 mb-3.5 shadow-xs">
          <Link to={`/blogs/${blog.id}`}>
            <img
              src={
                blog.coverImage ||
                "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80"
              }
              alt={blog.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          {/* Badges */}
          {blog.isPinned && (
            <span className="absolute top-3 left-3 bg-amber-500 text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow">
              <Pin className="w-3 h-3 fill-current" /> Pinned
            </span>
          )}

          {blog.visibility === "PRIVATE" ? (
            <span className="absolute top-3 right-3 bg-black/60 backdrop-blur-md text-white text-[10px] font-medium px-2 py-0.5 rounded-full flex items-center gap-1">
              <Lock className="w-3 h-3 text-amber-400" /> Private
            </span>
          ) : (
            blog.isEveryoneTagged && (
              <span className="absolute top-3 right-3 bg-sky-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                Announcement
              </span>
            )
          )}
        </div>

        {/* Category */}
        <span className="text-sky-500 dark:text-sky-400 text-xs font-bold uppercase tracking-wider block mb-1">
          {blog.category}
        </span>

        {/* Title */}
        <Link to={`/blogs/${blog.id}`}>
          <h2 className="text-lg sm:text-[19px] font-bold text-slate-900 dark:text-slate-100 group-hover:text-sky-500 transition-colors line-clamp-2 leading-snug mb-2">
            {blog.title}
          </h2>
        </Link>
      </div>

      {/* Meta Row: Date | Author & Engagement */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-border/60 mt-1">
        <div className="flex items-center gap-1.5 font-medium truncate">
          <span>{formattedDate}</span>
          <span>|</span>
          <span className="truncate">by {authorName}</span>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 ml-2">
          <button
            onClick={handleLikeToggle}
            disabled={isLiking}
            className={`flex items-center gap-1 transition-colors cursor-pointer ${
              isLiked ? "text-rose-500 font-semibold" : "hover:text-rose-500"
            }`}
            title="Like article"
          >
            {isLiking ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Heart
                className={`w-3.5 h-3.5 ${
                  isLiked ? "fill-rose-500 text-rose-500" : ""
                }`}
              />
            )}
            <span>{likesCount}</span>
          </button>
          <div className="flex items-center gap-1" title="Comments">
            <MessageSquare className="w-3.5 h-3.5 text-slate-400" />
            <span>{commentsCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
