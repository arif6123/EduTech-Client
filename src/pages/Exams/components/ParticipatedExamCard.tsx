import { Calendar, Clock, Trophy, CheckCircle2, Sparkles, ArrowRight } from "lucide-react";

export interface IParticipatedExam {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  type: "SCHEDULED" | "AI_PRACTICE";
  date: string;
  timeSpent: string;
  totalQuestions: number;
  score: number;
  accuracy: string;
  rank?: number;
  totalParticipants?: number;
  status: "Passed" | "Excellent" | "Good";
}

interface ParticipatedExamCardProps {
  exam: IParticipatedExam;
  onViewResult: (exam: IParticipatedExam) => void;
}

export default function ParticipatedExamCard({
  exam,
  onViewResult,
}: ParticipatedExamCardProps) {
  const isScheduled = exam.type === "SCHEDULED";
  const percentage = Math.round((exam.score / exam.totalQuestions) * 100);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs hover:shadow-md hover:border-sky-200 dark:hover:border-sky-800/70 transition-[border-color,box-shadow] duration-200 flex flex-col justify-between gap-4 group">
      <div className="space-y-3">
        {/* Top Header: Badges & Status */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold border flex items-center gap-1 ${
                isScheduled
                  ? "bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60"
                  : "bg-indigo-50 text-indigo-700 border-indigo-200/80 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/60"
              }`}
            >
              {isScheduled ? (
                <Calendar className="w-3 h-3" />
              ) : (
                <Sparkles className="w-3 h-3" />
              )}
              <span>{isScheduled ? "Scheduled Exam" : "AI Practice"}</span>
            </span>

            <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {exam.classLevel} • {exam.subject}
            </span>
          </div>

          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              percentage >= 80
                ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60"
                : "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/60"
            }`}
          >
            {percentage >= 80 ? "Excellent" : "Passed"}
          </span>
        </div>

        {/* Exam Title */}
        <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
          {exam.title}
        </h3>

        {/* Date and Time Spent */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{exam.date}</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{exam.timeSpent}</span>
          </span>
        </div>

        {/* Performance Metrics Block */}
        <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-3 border border-slate-100 dark:border-slate-800/80 grid grid-cols-2 gap-2">
          <div>
            <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              Score Obtained
            </span>
            <div className="flex items-baseline gap-1 mt-0.5">
              <span className="text-base font-black text-slate-900 dark:text-white">
                {exam.score}
              </span>
              <span className="text-xs text-slate-400">/ {exam.totalQuestions}</span>
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 ml-1">
                ({percentage}%)
              </span>
            </div>
          </div>

          <div>
            <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
              {isScheduled ? "National Rank" : "Accuracy"}
            </span>
            <div className="flex items-center gap-1 mt-0.5">
              {isScheduled && exam.rank ? (
                <span className="text-base font-black text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" />
                  <span>#{exam.rank}</span>
                  <span className="text-[10px] font-medium text-slate-400">
                    / {exam.totalParticipants}
                  </span>
                </span>
              ) : (
                <span className="text-base font-black text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{exam.accuracy}</span>
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onViewResult(exam)}
          className="w-full inline-flex items-center justify-center gap-2 py-2 px-3 rounded-xl text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-500 hover:text-white text-sky-600 dark:text-sky-300 border border-sky-100 dark:border-sky-900/50 transition-colors cursor-pointer"
        >
          <span>View Result & Analysis</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

