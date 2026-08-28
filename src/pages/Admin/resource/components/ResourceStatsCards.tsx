import { FolderKanban, CheckCircle2, Globe, Download } from "lucide-react";
import CardCornerWave from "@/components/ui/card-corner-wave";

interface ResourceStatsCardsProps {
  totalCount: number;
  verifiedCount: number;
  publishedCount: number;
  totalDownloads: number;
}

export default function ResourceStatsCards({
  totalCount,
  verifiedCount,
  publishedCount,
  totalDownloads,
}: ResourceStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Total Resources
          </p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalCount}
          </h3>
          <span className="text-[11px] text-sky-600 font-semibold mt-1 block">
            Class 8–12 Library
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-sky-50 dark:bg-sky-950/60 text-sky-500 rounded-2xl flex items-center justify-center border border-sky-100 dark:border-sky-900/60">
          <FolderKanban className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
      </div>

      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Verified by Teachers
          </p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {verifiedCount}
          </h3>
          <span className="text-[11px] text-emerald-600 font-semibold mt-1 block">
            Quality Checked
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-500 rounded-2xl flex items-center justify-center border border-emerald-100 dark:border-emerald-900/60">
          <CheckCircle2 className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-emerald-500 dark:text-emerald-400" />
      </div>

      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Live & Published
          </p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {publishedCount}
          </h3>
          <span className="text-[11px] text-violet-600 font-semibold mt-1 block">
            Visible to Students
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-violet-50 dark:bg-violet-950/60 text-violet-500 rounded-2xl flex items-center justify-center border border-violet-100 dark:border-violet-900/60">
          <Globe className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-violet-500 dark:text-violet-400" />
      </div>

      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Total Downloads
          </p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalDownloads.toLocaleString()}
          </h3>
          <span className="text-[11px] text-amber-600 font-semibold mt-1 block">
            Student Engagement
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-amber-50 dark:bg-amber-950/60 text-amber-500 rounded-2xl flex items-center justify-center border border-amber-100 dark:border-amber-900/60">
          <Download className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
      </div>
    </div>
  );
}

