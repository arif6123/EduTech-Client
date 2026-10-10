import { Heart, X, Sparkles, CheckCircle2 } from "lucide-react";
import type { IBlog } from "@/redux/features/blog/blog.type";

interface BlogLikesModalProps {
  blog: IBlog | null;
  onClose: () => void;
}

export default function BlogLikesModal({ blog, onClose }: BlogLikesModalProps) {
  if (!blog) return null;

  const totalLikes = blog._count?.likes ?? 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-md max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center">
              <Heart className="w-5 h-5 fill-rose-500 stroke-rose-500" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Article Endorsements
              </h3>
              <p className="text-[11px] text-slate-400 truncate max-w-[240px]">
                {blog.title}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col items-center justify-center text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center shadow-xs">
            <Heart className="w-8 h-8 fill-rose-500 stroke-rose-500 animate-pulse" />
          </div>

          <div>
            <h4 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {totalLikes}
            </h4>
            <p className="text-xs text-slate-400 mt-1">Total Reader Likes</p>
          </div>

          <div className="w-full bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3 border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" />
              Community Engagement
            </span>
            <span className="font-semibold text-slate-800 dark:text-slate-100">
              {totalLikes > 0 ? "Active Interest" : "Fresh Post"}
            </span>
          </div>

          {blog.isLikedByMe && (
            <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-medium">
              <CheckCircle2 className="w-4 h-4" />
              <span>You have liked this article</span>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 text-right">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
