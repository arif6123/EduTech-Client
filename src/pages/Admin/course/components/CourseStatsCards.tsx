import { BookOpen, FolderGit2, PlayCircle, GraduationCap } from "lucide-react";
import CardCornerWave from "@/components/ui/card-corner-wave";

interface CourseStatsCardsProps {
  totalCourses: number;
  totalModules: number;
  totalLessons: number;
  totalStudents: number;
}

export default function CourseStatsCards({
  totalCourses,
  totalModules,
  totalLessons,
  totalStudents,
}: CourseStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Total Courses */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Courses</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalCourses.toLocaleString()}
          </h3>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold flex items-center gap-1 mt-1">
            Active Catalog
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-sky-50 dark:bg-sky-950/60 text-[#0ea5e9] rounded-2xl flex items-center justify-center border border-sky-100/60 dark:border-sky-900/60">
          <BookOpen className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
      </div>

      {/* 2. Total Modules */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Curriculum Modules</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalModules.toLocaleString()}
          </h3>
          <span className="text-[11px] text-slate-400 mt-1 block">Organized Sections</span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center border border-indigo-100/60 dark:border-indigo-900/60">
          <FolderGit2 className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-indigo-500 dark:text-indigo-400" />
      </div>

      {/* 3. Total Lessons */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Video Lectures</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalLessons.toLocaleString()}
          </h3>
          <span className="text-[11px] text-[#0ea5e9] font-semibold mt-1 block">HD Streaming Ready</span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 rounded-2xl flex items-center justify-center border border-amber-100/60 dark:border-amber-900/60">
          <PlayCircle className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
      </div>

      {/* 4. Total Students */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Learners</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalStudents.toLocaleString()}
          </h3>
          <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold mt-1 block">
            Enrolled Students
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center border border-emerald-100/60 dark:border-emerald-900/60">
          <GraduationCap className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-emerald-500 dark:text-emerald-400" />
      </div>
    </div>
  );
}

