import { useState, useMemo } from "react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  Sparkles,
  Trophy,
  CheckCircle2,
  FileQuestion,
  Search,
  RotateCcw,
  Loader2,
} from "lucide-react";
import ParticipatedExamCard from "./components/ParticipatedExamCard";
import { useGetExamHistoryQuery } from "@/redux/features/exam/exam.api";
import type { ExamHistoryFilterType } from "@/redux/features/exam/exam.types";
import PublicPageBanner from "@/components/layout/PublicPageBanner";

// Standard decorative bottom-right wave ornament
function CardCornerWave({ accentClass }: { accentClass: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 132 72"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -right-px -bottom-px z-0 h-[72px] w-[132px] fill-current ${accentClass}`}
    >
      <path
        className="opacity-[0.06]"
        d="M132 0V72H0C20 60 29 39 54 32C78 25 94 13 132 0Z"
      />
      <path
        className="opacity-10"
        d="M132 24V72H18C38 63 48 48 70 44C94 40 107 31 132 24Z"
      />
      <path
        className="opacity-[0.16]"
        d="M132 44V72H43C63 66 74 57 94 55C111 53 121 48 132 44Z"
      />
    </svg>
  );
}

const SUBJECT_OPTIONS = ["All", "Physics", "Chemistry", "Higher Math", "Biology", "ICT"];

export default function ParticipatedExams() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ExamHistoryFilterType>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [sortBy, setSortBy] = useState<"newest" | "score">("newest");

  // Fetch real exam history from backend
  const { data: historyResponse, isLoading, isFetching } = useGetExamHistoryQuery({
    type: activeTab,
  });

  const examsList = historyResponse?.data ?? [];
  const counts = historyResponse?.meta?.counts ?? {
    all: 0,
    scheduled: 0,
    aiGenerated: 0,
  };

  // Summary Metrics directly derived from backend data
  const stats = useMemo(() => {
    const totalExams = examsList.length;
    const totalQuestions = examsList.reduce((acc, curr) => acc + (curr.totalScore || 0), 0);
    const totalScore = examsList.reduce((acc, curr) => acc + (curr.score || 0), 0);
    const avgScorePercentage =
      totalQuestions > 0 ? Math.round((totalScore / totalQuestions) * 100) : 0;

    return {
      totalExams: historyResponse?.meta?.total ?? totalExams,
      totalQuestions,
      avgScorePercentage,
    };
  }, [examsList, historyResponse?.meta?.total]);

  // Client-side search and subject filtering
  const filteredExams = useMemo(() => {
    return examsList
      .filter((exam) => {
        // Subject filter
        if (
          selectedSubject !== "All" &&
          !exam.subject?.toLowerCase().includes(selectedSubject.toLowerCase())
        ) {
          return false;
        }

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchTitle = exam.title?.toLowerCase().includes(q);
          const matchSubject = exam.subject?.toLowerCase().includes(q);
          const matchClass = String(exam.classLevel).toLowerCase().includes(q);
          if (!matchTitle && !matchSubject && !matchClass) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === "score") {
          const aPercent = a.totalScore > 0 ? a.score / a.totalScore : 0;
          const bPercent = b.totalScore > 0 ? b.score / b.totalScore : 0;
          return bPercent - aPercent;
        }
        return 0; // Default newest
      });
  }, [examsList, selectedSubject, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedSubject("All");
    setSortBy("newest");
    setActiveTab("ALL");
  };

  return (
    <div>
      {/* Full-width Top Blue Banner matching Books & Courses pages */}
      <PublicPageBanner title="Discover Exams" />

      <div className="py-6 space-y-6 max-w-[1256px] mx-auto px-4 md:px-6">
        {/* Metric Stat Cards with Bottom-Right Wave Ornament */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {/* Total Completed */}
          <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Total Completed
              </span>
              <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center">
                <FileQuestion className="w-4 h-4" />
              </div>
            </div>
            <div className="relative z-10 mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {stats.totalExams}
              </span>
              <span className="text-xs text-slate-500 font-medium">Exams</span>
            </div>
            <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
          </div>

          {/* Average Accuracy */}
          <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Average Accuracy
              </span>
              <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="relative z-10 mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-emerald-600 dark:text-emerald-400">
                {stats.avgScorePercentage}%
              </span>
              <span className="text-xs text-slate-500 font-medium">Across all sets</span>
            </div>
            <CardCornerWave accentClass="text-emerald-500 dark:text-emerald-400" />
          </div>

          {/* Total Solved */}
          <div className="relative overflow-hidden p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-2xs">
            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Total Solved
              </span>
              <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center">
                <Trophy className="w-4 h-4" />
              </div>
            </div>
            <div className="relative z-10 mt-2 flex items-baseline gap-1.5">
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                {stats.totalQuestions}
              </span>
              <span className="text-xs text-slate-500 font-medium">Questions Attempted</span>
            </div>
            <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
          </div>
        </div>

        {/* Segmented Filter Tabs & Dynamic Counts per tab-design.md */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
            {[
              { id: "ALL", label: "All Completed Exams", count: counts.all, icon: Trophy },
              { id: "SCHEDULED", label: "Scheduled Exams", count: counts.scheduled, icon: Calendar },
              { id: "AI_GENERATED", label: "AI Practice Sets", count: counts.aiGenerated, icon: Sparkles },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveTab(tab.id as ExamHistoryFilterType)}
                  className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                    isActive
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeParticipatedExamTabPill"
                      className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                        isActive
                          ? "bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300"
                          : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

        {/* Search & Subject Filters */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative min-w-[200px]">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exam title..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 dark:text-slate-200"
            />
          </div>

          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            {SUBJECT_OPTIONS.map((sub) => (
              <option key={sub} value={sub}>
                {sub} Subject
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as "newest" | "score")}
            className="px-3 py-1.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 focus:outline-none focus:ring-1 focus:ring-sky-500 text-slate-800 dark:text-slate-200 cursor-pointer"
          >
            <option value="newest">Sort: Newest First</option>
            <option value="score">Sort: Highest Score</option>
          </select>
        </div>
      </div>

      {/* Exam Cards Grid */}
      {isLoading || isFetching ? (
        <div className="py-20 flex flex-col items-center justify-center gap-3 text-slate-500">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
          <p className="text-xs font-medium">Loading participated exam history...</p>
        </div>
      ) : filteredExams.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredExams.map((exam) => (
              <motion.div
                key={exam.attemptId || exam.setId}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
              >
                <ParticipatedExamCard
                  exam={exam}
                  onViewResult={(setId) => navigate(`/exams/result/${setId}`)}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 p-6">
          <FileQuestion className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
            No Participated Exams Found
          </h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed">
            You haven't participated in any exams matching these filters. Attend scheduled model tests or generate instant AI practice tests to track your progress.
          </p>
          <div className="pt-2 flex items-center justify-center gap-3">
            <button
              onClick={handleResetFilters}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
            <Link
              to="/exams"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Generate AI Practice</span>
            </Link>
          </div>
        </div>
      )}
    </div>
    </div>
  );
}
