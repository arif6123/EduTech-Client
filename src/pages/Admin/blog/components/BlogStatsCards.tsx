import { BookOpen, Heart, MessageSquare, Eye, CheckCircle2, Sparkles } from "lucide-react";
import CardCornerWave from "@/components/ui/card-corner-wave";

interface BlogStatsCardsProps {
  totalBlogs: number;
  totalLikes: number;
  totalComments: number;
  totalViews: number;
}

export default function BlogStatsCards({
  totalBlogs,
  totalLikes,
  totalComments,
  totalViews,
}: BlogStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Blogs */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Posts</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalBlogs}
          </h3>
          <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1 mt-1">
            <CheckCircle2 className="w-3 h-3" /> Published & Live
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-[#0ea5e9] flex items-center justify-center">
          <BookOpen className="w-6 h-6 stroke-2" />
        </div>
        <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
      </div>

      {/* Total Likes */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Likes</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalLikes}
          </h3>
          <span className="text-[11px] text-rose-500 font-medium flex items-center gap-1 mt-1">
            <Heart className="w-3 h-3 fill-rose-500" /> Reader Endorsements
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-rose-50 dark:bg-rose-950/60 text-rose-500 flex items-center justify-center">
          <Heart className="w-6 h-6 stroke-2" />
        </div>
        <CardCornerWave accentClass="text-rose-500 dark:text-rose-400" />
      </div>

      {/* Total Comments */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">User Discussions</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalComments}
          </h3>
          <span className="text-[11px] text-indigo-500 font-medium flex items-center gap-1 mt-1">
            <MessageSquare className="w-3 h-3" /> Community Comments
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-500 flex items-center justify-center">
          <MessageSquare className="w-6 h-6 stroke-2" />
        </div>
        <CardCornerWave accentClass="text-indigo-500 dark:text-indigo-400" />
      </div>

      {/* Total Views */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Views</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalViews.toLocaleString()}
          </h3>
          <span className="text-[11px] text-sky-500 font-medium flex items-center gap-1 mt-1">
            <Sparkles className="w-3 h-3" /> Organic Impressions
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 rounded-2xl bg-amber-50 dark:bg-amber-950/60 text-amber-500 flex items-center justify-center">
          <Eye className="w-6 h-6 stroke-2" />
        </div>
        <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
      </div>
    </div>
  );
}
