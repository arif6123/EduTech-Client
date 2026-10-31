import { Calendar, PlayCircle, Clock, Users } from "lucide-react";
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
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
          <Calendar className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Total Scheduled
          </span>
          <span className="text-xl font-bold text-slate-900 dark:text-white">
            {totalCount} Exams
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
          <PlayCircle className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Currently Live
          </span>
          <span className="text-xl font-bold text-emerald-600 dark:text-emerald-400">
            {liveCount} Live
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Upcoming
          </span>
          <span className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
            {scheduledCount} Tests
          </span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
        <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
          <Users className="w-5 h-5" />
        </div>
        <div>
          <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
            Total Submissions
          </span>
          <span className="text-xl font-bold text-slate-900 dark:text-white">
            {totalSubmissions}
          </span>
        </div>
      </div>
    </div>
  );
}