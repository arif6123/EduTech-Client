import { Layers, Trash2, ExternalLink, BookOpen, Users } from "lucide-react";
import { Link } from "react-router";
import type { ICourseItem } from "@/redux/features/course/course.type";

interface CourseTableProps {
  courses: ICourseItem[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
  currentPage: number;
  onPageChange: (page: number) => void;
  onManageCurriculum: (course: ICourseItem) => void;
  onDeleteCourse: (courseId: string, courseTitle: string) => void;
}

export default function CourseTable({
  courses,
  meta,
  currentPage,
  onPageChange,
  onManageCurriculum,
  onDeleteCourse,
}: CourseTableProps) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3.5 px-4">Course Info</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Level</th>
              <th className="py-3.5 px-4">Price</th>
              <th className="py-3.5 px-4">Students</th>
              <th className="py-3.5 px-4 text-center">Curriculum</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {courses.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-12 text-center text-slate-400">
                  <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50 stroke-1" />
                  <p className="font-medium text-sm">No courses found matching your criteria.</p>
                </td>
              </tr>
            ) : (
              courses.map((course) => {
                const courseId = course.id || course._id || "";
                const thumbnail =
                  course.thumbnail ||
                  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=160&q=80";

                return (
                  <tr
                    key={courseId}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors group"
                  >
                    {/* Course Info */}
                    <td className="py-4 px-4 max-w-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={thumbnail}
                          alt={course.title}
                          className="w-14 h-11 rounded-xl object-cover border border-slate-100 dark:border-slate-800 shrink-0 shadow-2xs"
                        />
                        <div className="min-w-0">
                          <h4
                            className="font-semibold text-slate-900 dark:text-white truncate group-hover:text-[#0ea5e9] transition-colors"
                            title={course.title}
                          >
                            {course.title}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">
                            {course.subject} • {course.duration || 0} hrs
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-blue-900/60">
                        {course.category}
                      </span>
                    </td>

                    {/* Level */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/60">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                        {course.level}
                      </span>
                    </td>

                    {/* Price */}
                    <td className="py-4 px-4 whitespace-nowrap font-bold text-slate-900 dark:text-white">
                      ${Number(course.price || 0).toFixed(2)}
                    </td>

                    {/* Students Count */}
                    <td className="py-4 px-4 whitespace-nowrap text-xs text-slate-600 dark:text-slate-300 font-semibold">
                      <div className="flex items-center gap-1.5">
                        <Users className="w-3.5 h-3.5 text-slate-400" />
                        <span>{(course.studentsEnrolled || 0).toLocaleString()}</span>
                      </div>
                    </td>

                    {/* Manage Curriculum Button */}
                    <td className="py-4 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => onManageCurriculum(course)}
                        title="View & organize sections and video lectures"
                        className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-sky-50 dark:bg-sky-950/40 hover:bg-sky-100 dark:hover:bg-sky-900/60 text-[#0ea5e9] dark:text-sky-300 rounded-xl text-xs font-bold transition-all border border-sky-200/80 dark:border-sky-800 shadow-2xs cursor-pointer"
                      >
                        <Layers className="w-3.5 h-3.5 text-[#0ea5e9]" />
                        <span>Curriculum</span>
                      </button>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/courses/${courseId}`}
                          title="Preview public course details"
                          className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => onDeleteCourse(courseId, course.title)}
                          title="Delete course"
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Bar */}
      {meta && meta.totalPage > 0 && (
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
          <span>
            Showing {Math.min((currentPage - 1) * meta.limit + 1, meta.total)} to{" "}
            {Math.min(currentPage * meta.limit, meta.total)} of {meta.total} courses
          </span>

          <div className="flex items-center gap-1.5">
            {/* Prev Button */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => onPageChange(currentPage - 1)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Previous
            </button>

            {/* Dynamic Page Number Buttons */}
            {Array.from({ length: meta.totalPage }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === meta.totalPage || Math.abs(p - currentPage) <= 1)
              .map((p, idx, arr) => (
                <span key={p} className="flex items-center">
                  {idx > 0 && arr[idx - 1] !== p - 1 && (
                    <span className="px-1 text-slate-400">...</span>
                  )}
                  <button
                    type="button"
                    onClick={() => onPageChange(p)}
                    className={`px-3 py-1.5 rounded-lg font-bold transition-all cursor-pointer ${
                      currentPage === p
                        ? "bg-[#0ea5e9] text-white shadow-2xs"
                        : "border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700"
                    }`}
                  >
                    {p}
                  </button>
                </span>
              ))}

            {/* Next Button */}
            <button
              type="button"
              disabled={currentPage === meta.totalPage}
              onClick={() => onPageChange(currentPage + 1)}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

