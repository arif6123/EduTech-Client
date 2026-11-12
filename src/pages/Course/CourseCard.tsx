import CardRating from '@/components/ui/cardRating';
import { Book, Timer, TimerIcon, User } from 'lucide-react';
import { Link } from 'react-router';

// import thumbnail from "@/assets/teacher-1.jpg"

type CourseCardProps = {
  id?: string;
  _id?: string;
  title: string;
  level: string;
  instructor?: { name: string; photo?: string; status?: string };
  duration?: number;       // optional
  price?: number;          // optional
  averageRating?: number;  // optional
  layout: "grid" | "list";
  thumbnail?: string;
};

export default function CourseCard({ id, _id, averageRating, title, level, instructor, duration, price, layout, thumbnail }: CourseCardProps) {
  const courseId = id || _id;

  return (
    <Link to={`/courses/${courseId}`} className="group">
      <div
        className={
          layout === "grid"
            ? "w-full max-w-[290px] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs hover:shadow-md hover:border-sky-300 dark:hover:border-sky-700/60 transition-all overflow-hidden flex flex-col justify-between"
            : "w-full max-w-[918px] bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xs hover:shadow-md transition-all flex flex-col sm:flex-row overflow-hidden"
        }
      >
        {layout === "grid" ? (
          <>
            <div className="relative overflow-hidden aspect-[16/10] bg-slate-100 dark:bg-slate-800">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src={thumbnail}
                alt={title}
              />
              <span className="absolute top-2.5 left-2.5 bg-sky-500 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full shadow-2xs">
                {level}
              </span>
            </div>
            <div className="p-4 flex flex-col justify-between grow space-y-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                  {title}
                </h3>
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-400 space-y-2">
                <div className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <p className="truncate">{instructor?.name || "EduTech Faculty"}</p>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <TimerIcon className="w-3.5 h-3.5 text-slate-400" />
                    <span>{duration ? `${duration} hrs` : "Self-paced"}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Book className="w-3.5 h-3.5 text-slate-400" />
                    <span>46 lectures</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-1 border-t border-slate-100 dark:border-slate-800/80">
                  <CardRating />
                  <span className="text-sm font-bold text-sky-600 dark:text-sky-400">
                    {price ?? averageRating} TK
                  </span>
                </div>
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="w-full sm:w-[320px] aspect-[16/10] bg-slate-100 dark:bg-slate-800 shrink-0 overflow-hidden">
              <img
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                src={thumbnail}
                alt={title}
              />
            </div>
            <div className="p-5 w-full flex flex-col justify-between space-y-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/60 dark:border-sky-800/60 text-[11px] font-bold px-2 py-0.5 rounded-full">
                    {level}
                  </span>
                  <div className="flex items-center gap-1 text-xs text-slate-500">
                    <Timer className="w-3.5 h-3.5" />
                    <span>{duration ? `${duration} hrs` : "Self-paced"}</span>
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors line-clamp-1">
                  {title}
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">
                  Hands-on curriculum with real-world practice problems, quizzes, and mentor guidance.
                </p>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    <span>{instructor?.name || "EduTech Faculty"}</span>
                  </div>
                  <CardRating />
                </div>
                <span className="text-base font-bold text-sky-600 dark:text-sky-400">
                  {price} TK
                </span>
              </div>
            </div>
          </>
        )}
      </div>
    </Link>
  );
}
