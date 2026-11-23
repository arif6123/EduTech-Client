import type { Course } from "@/data/Course";
import { ArrowRight, BookOpen, Clock, Star } from "lucide-react";
import { Link } from "react-router";

export default function CourseCard({
  thumbnail,
  title,
  category,
  level,
  instructor,
  hours,
  lessons,
  fees,
  rating,
  reviews,
}: Course) {
  const instructorInitials = instructor
    .split(" ")
    .map((name) => name[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <article className="group min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-sky-300 hover:shadow-[0_18px_38px_rgba(15,23,42,0.09)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700/60">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-sky-500 px-[9px] py-[5px] text-[10px] font-extrabold text-white">
          {level}
        </span>
      </div>

      <div className="p-4">
        <div className="mb-[9px] flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="font-bold text-sky-600 dark:text-sky-400">
            {category}
          </span>
          <span className="flex items-center gap-1">
            <Star className="size-3.5 fill-amber-400 text-amber-400" />
            {rating.toFixed(1)} ({reviews})
          </span>
        </div>

        <h3 className="min-h-[44px] text-[18px] font-bold leading-[1.35] tracking-[-0.01em] text-slate-900 transition-colors group-hover:text-sky-600 dark:text-white dark:group-hover:text-sky-400">
          {title}
        </h3>

        <div className="my-3 flex items-center gap-[7px] text-xs text-slate-500 dark:text-slate-400">
          <span className="grid size-[25px] place-items-center rounded-full bg-sky-100 text-[9px] font-black text-sky-700 dark:bg-sky-950/60 dark:text-sky-400">
            {instructorInitials}
          </span>
          <span>{instructor}</span>
        </div>

        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <div className="flex items-center gap-[5px]">
            <Clock className="size-3.5 text-slate-400" />
            <span>{hours} hrs</span>
          </div>
          <div className="flex items-center gap-[5px]">
            <BookOpen className="size-3.5 text-slate-400" />
            <span>{lessons} lectures</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <Link
            to="/courses"
            className="flex items-center gap-1 text-xs font-extrabold text-slate-700 transition-colors hover:text-sky-600 dark:text-slate-200 dark:hover:text-sky-400"
          >
            View course
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
          <span className="text-base font-extrabold text-sky-600 dark:text-sky-400">
            ৳{fees.toLocaleString("en-BD")}
          </span>
        </div>
      </div>
    </article>
  );
}
