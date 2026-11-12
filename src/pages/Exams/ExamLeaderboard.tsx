import { useState } from "react";
import { Medal, Trophy, Loader2, User, Award } from "lucide-react";
import { useGetGlobalLeaderboardQuery } from "@/redux/features/exam/exam.api";
import AppPagination from "@/components/ui/app-pagination";

const CLASS_FILTER_OPTIONS = [
  { value: "all", label: "All Classes & Subjects" },
  { value: "10", label: "Class 10 All Subjects" },
  { value: "9", label: "Class 9 All Subjects" },
  { value: "11", label: "Class 11 All Subjects" },
  { value: "12", label: "Class 12 All Subjects" },
  { value: "8", label: "Class 8 All Subjects" },
];

export default function ExamLeaderboard() {
  const [selectedClass, setSelectedClass] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const { data: response, isLoading, isFetching } = useGetGlobalLeaderboardQuery({
    classLevel: selectedClass !== "all" ? selectedClass : undefined,
    page: currentPage,
    limit: itemsPerPage,
  });

  const myStats = response?.data?.myStats;
  const meritList = response?.data?.meritList || [];
  const meta = response?.meta;
  const totalPages = meta?.totalPage || 1;

  const handleClassChange = (newClass: string) => {
    setSelectedClass(newClass);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-6">
      {/* ============================================================ */}
      {/* 1. STUDENT PERSONAL STANDING PIN CARD */}
      {/* ============================================================ */}
      {myStats ? (
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-2xs dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sky-500 text-xl font-bold text-white shadow-xs">
              {myStats.rankDisplay || `#${myStats.rank}`}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {myStats.studentName}
                </h3>
                {myStats.classLevel && (
                  <span className="rounded-lg border border-sky-100 bg-sky-50 px-2.5 py-0.5 text-xs font-bold text-sky-600 dark:border-sky-900/70 dark:bg-sky-950/50 dark:text-sky-400">
                    {myStats.classLevel}
                  </span>
                )}
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {myStats.percentileText || "Keep participating in model tests to boost your ranking!"}
              </p>
            </div>
          </div>

          <div className="flex w-full items-center overflow-x-auto rounded-xl border border-slate-100 bg-slate-50 px-5 py-3 text-xs dark:border-slate-800 dark:bg-slate-800/60 md:w-auto">
            <div className="min-w-[90px]">
              <span className="block text-[10px] font-bold uppercase text-slate-400">
                Total Tests
              </span>
              <strong className="text-sm font-bold text-slate-900 dark:text-white">
                {myStats.totalTestsDisplay || `${myStats.totalTests} Exams`}
              </strong>
            </div>
            <div className="mx-4 h-6 w-px shrink-0 bg-slate-200 dark:bg-slate-700" />
            <div className="min-w-[100px]">
              <span className="block text-[10px] font-bold uppercase text-slate-400">
                Avg. Accuracy
              </span>
              <strong className="text-sm font-bold text-emerald-600 dark:text-emerald-400">
                {myStats.avgAccuracyDisplay || `${myStats.avgAccuracy}%`}
              </strong>
            </div>
            <div className="mx-4 h-6 w-px shrink-0 bg-slate-200 dark:bg-slate-700" />
            <div className="min-w-[85px]">
              <span className="block text-[10px] font-bold uppercase text-slate-400">
                Total Points
              </span>
              <strong className="text-sm font-bold text-sky-600 dark:text-sky-400">
                {myStats.totalPointsDisplay || `${myStats.totalPoints} Pts`}
              </strong>
            </div>
          </div>
        </section>
      ) : (
        <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs dark:border-slate-800 dark:bg-slate-900 md:flex-row md:items-center">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold">
              <User className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <span>Nationwide Leaderboard</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                  Live
                </span>
              </h3>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                Attend scheduled or AI model tests to get your personal rank card displayed here.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ============================================================ */}
      {/* 2. NATIONWIDE MERIT LIST */}
      {/* ============================================================ */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col items-start justify-between gap-3 border-b border-slate-100 p-6 dark:border-slate-800 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 text-amber-500" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Nationwide Merit List
            </h3>
            {isFetching && <Loader2 className="w-4 h-4 text-sky-500 animate-spin ml-2" />}
          </div>

          <select
            value={selectedClass}
            onChange={(e) => handleClassChange(e.target.value)}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 outline-none focus:ring-2 focus:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 cursor-pointer"
          >
            {CLASS_FILTER_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          {isLoading ? (
            <div className="p-12 flex flex-col items-center justify-center gap-2 text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-sky-500" />
              <p className="text-xs">Loading leaderboard ranking...</p>
            </div>
          ) : meritList.length > 0 ? (
            <table className="w-full min-w-[760px] text-left text-xs">
              <thead className="border-b border-slate-100 bg-slate-50/70 text-[11px] font-semibold uppercase text-slate-500 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-3">Rank</th>
                  <th className="px-6 py-3">Student Name</th>
                  <th className="px-6 py-3">Institution / School</th>
                  <th className="px-6 py-3">Score</th>
                  <th className="px-6 py-3">Accuracy</th>
                  <th className="px-6 py-3">Time Taken</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700 dark:divide-slate-800 dark:text-slate-300">
                {meritList.map((student) => {
                  let rankColor = "text-slate-700 dark:text-slate-300";
                  let isMedal = false;

                  if (student.rank === 1) {
                    rankColor = "text-amber-500";
                    isMedal = true;
                  } else if (student.rank === 2) {
                    rankColor = "text-slate-400";
                    isMedal = true;
                  } else if (student.rank === 3) {
                    rankColor = "text-amber-700 dark:text-amber-600";
                    isMedal = true;
                  }

                  const rowClass = student.isCurrentUser
                    ? "border-l-4 border-l-sky-500 bg-sky-50/70 dark:bg-sky-950/40 font-semibold"
                    : "transition-colors hover:bg-sky-50/40 dark:hover:bg-sky-950/20";

                  return (
                    <tr key={student.studentId || student.rank} className={rowClass}>
                      <td className={`px-6 py-3.5 font-bold ${rankColor}`}>
                        <span className="flex items-center gap-1.5">
                          {isMedal ? (
                            <Medal className="h-4 w-4" />
                          ) : (
                            <span className="w-4 inline-block text-center" />
                          )}
                          <span>{student.rankDisplay || `#${student.rank}`}</span>
                        </span>
                      </td>

                      <td className="px-6 py-3.5 font-bold text-slate-900 dark:text-white">
                        {student.studentName}
                        {student.isCurrentUser && (
                          <span className="ml-1.5 text-[11px] font-bold text-sky-600 dark:text-sky-400">
                            (You)
                          </span>
                        )}
                      </td>

                      <td className="px-6 py-3.5 text-slate-500 dark:text-slate-400">
                        {student.institution || "Online Learner"}
                      </td>

                      <td className="px-6 py-3.5 font-bold text-slate-900 dark:text-white">
                        {student.scoreDisplay}
                      </td>

                      <td className="px-6 py-3.5 font-bold text-emerald-600 dark:text-emerald-400">
                        {student.accuracyDisplay}
                      </td>

                      <td className="px-6 py-3.5 text-slate-500 dark:text-slate-400">
                        {student.timeTakenDisplay}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="p-12 text-center space-y-3">
              <Award className="w-10 h-10 text-slate-300 dark:text-slate-600 mx-auto" />
              <p className="text-xs text-slate-500">
                No ranking records found for the selected class.
              </p>
            </div>
          )}
        </div>

        {/* Pagination if total pages > 1 */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100 dark:border-slate-800">
            <AppPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={(page) => setCurrentPage(page)}
              ariaLabel="Leaderboard pagination"
            />
          </div>
        )}
      </section>
    </div>
  );
}
