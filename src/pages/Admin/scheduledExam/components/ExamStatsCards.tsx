import { Calendar, PlayCircle, Clock, Users } from "lucide-react";
import CardCornerWave from "@/components/ui/card-corner-wave";
import type { IScheduledExam } from "../scheduledExam.types";

interface ExamStatsCardsProps {
  exams: IScheduledExam[];
}

export default function ExamStatsCards({ exams }: ExamStatsCardsProps) {
  const totalCount = exams.length;
  const liveCount = exams.filter((e) => e.status === "LIVE").length;
  const scheduledCount = exams.filter((e) => e.status === "SCHEDULED").length;
  const totalSubmissions = exams.reduce((sum, e) => sum + (e.totalParticipants || 0), 0);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Total Scheduled
          </span>
          <span className="mt-1 block text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalCount} Exams
          </span>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400">
          <Calendar className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
      </div>

      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Currently Live
          </span>
          <span className="mt-1 block text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
            {liveCount} Live
          </span>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
          <PlayCircle className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-emerald-500 dark:text-emerald-400" />
      </div>

      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Upcoming
          </span>
          <span className="mt-1 block text-2xl font-extrabold text-indigo-600 dark:text-indigo-400">
            {scheduledCount} Tests
          </span>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
          <Clock className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-indigo-500 dark:text-indigo-400" />
      </div>

      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <span className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Total Submissions
          </span>
          <span className="mt-1 block text-2xl font-extrabold text-slate-900 dark:text-white">
            {totalSubmissions}
          </span>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
          <Users className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
      </div>
    </div>
  );
}
