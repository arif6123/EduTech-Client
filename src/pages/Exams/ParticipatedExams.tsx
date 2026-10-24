import { useState, useMemo } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Calendar,
  Sparkles,
  Trophy,
  CheckCircle2,
  FileQuestion,
  Search,
  ArrowLeft,
  RotateCcw,
  BarChart2,
} from "lucide-react";
import { toast } from "sonner";
import ParticipatedExamCard, {
  type IParticipatedExam,
} from "./components/ParticipatedExamCard";
import ExamResultAnalysisModal from "./components/ExamResultAnalysisModal";

// Mock Participated Exam Data
const MOCK_PARTICIPATED_EXAMS: IParticipatedExam[] = [
  {
    id: "pe-1",
    title: "HSC 2026 Physics 1st Paper Mega Model Test: Mechanics & Waves",
    subject: "Physics",
    classLevel: "Class 11-12",
    type: "SCHEDULED",
    date: "Oct 22, 2026 • 10:00 AM",
    timeSpent: "28m 15s",
    totalQuestions: 30,
    score: 27,
    accuracy: "90.0%",
    rank: 14,
    totalParticipants: 420,
    status: "Excellent",
  },
  {
    id: "pe-2",
    title: "Organic Chemistry Reaction Mechanism AI Adaptive Quiz",
    subject: "Chemistry",
    classLevel: "Class 11-12",
    type: "AI_PRACTICE",
    date: "Oct 21, 2026 • 04:30 PM",
    timeSpent: "14m 20s",
    totalQuestions: 15,
    score: 14,
    accuracy: "93.3%",
    status: "Excellent",
  },
  {
    id: "pe-3",
    title: "Higher Mathematics: Calculus & Integration Board Special Test",
    subject: "Higher Math",
    classLevel: "Class 11-12",
    type: "SCHEDULED",
    date: "Oct 19, 2026 • 08:00 PM",
    timeSpent: "38m 40s",
    totalQuestions: 35,
    score: 31,
    accuracy: "88.5%",
    rank: 8,
    totalParticipants: 350,
    status: "Excellent",
  },
  {
    id: "pe-4",
    title: "Biology 1st Paper: Genetics & Evolution Solo Practice",
    subject: "Biology",
    classLevel: "Class 11-12",
    type: "AI_PRACTICE",
    date: "Oct 18, 2026 • 02:15 PM",
    timeSpent: "18m 05s",
    totalQuestions: 20,
    score: 17,
    accuracy: "85.0%",
    status: "Passed",
  },
  {
    id: "pe-5",
    title: "SSC ICT: Web Design & HTML Concept Quick Test",
    subject: "ICT",
    classLevel: "Class 9-10",
    type: "AI_PRACTICE",
    date: "Oct 15, 2026 • 11:45 AM",
    timeSpent: "10m 50s",
    totalQuestions: 15,
    score: 15,
    accuracy: "100%",
    status: "Excellent",
  },
  {
    id: "pe-6",
    title: "National Engineering Admission Simulation: Physics & Math Combined",
    subject: "Physics",
    classLevel: "Admission",
    type: "SCHEDULED",
    date: "Oct 12, 2026 • 09:30 AM",
    timeSpent: "54m 10s",
    totalQuestions: 50,
    score: 42,
    accuracy: "84.0%",
    rank: 22,
    totalParticipants: 680,
    status: "Passed",
  },
];

const SUBJECT_OPTIONS = ["All", "Physics", "Chemistry", "Higher Math", "Biology", "ICT"];

export default function ParticipatedExams() {
  const [activeTab, setActiveTab] = useState<"ALL" | "SCHEDULED" | "AI_PRACTICE">("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [sortBy, setSortBy] = useState<"newest" | "score">("newest");
  const [selectedResultExam, setSelectedResultExam] = useState<IParticipatedExam | null>(null);

  // Summary Metrics
  const stats = useMemo(() => {
    const totalExams = MOCK_PARTICIPATED_EXAMS.length;
    const totalQuestions = MOCK_PARTICIPATED_EXAMS.reduce(
      (acc, curr) => acc + curr.totalQuestions,
      0
    );
    const totalScore = MOCK_PARTICIPATED_EXAMS.reduce((acc, curr) => acc + curr.score, 0);
    const avgScorePercentage = Math.round((totalScore / totalQuestions) * 100);
    const bestRank = Math.min(
      ...MOCK_PARTICIPATED_EXAMS.filter((e) => e.rank !== undefined).map((e) => e.rank!)
    );

    return {
      totalExams,
      totalQuestions,
      avgScorePercentage,
      bestRank: bestRank !== Infinity ? bestRank : "-",
    };
  }, []);

  // Filter and Sort List
  const filteredExams = useMemo(() => {
    return MOCK_PARTICIPATED_EXAMS.filter((exam) => {
      // Tab filter
      if (activeTab !== "ALL" && exam.type !== activeTab) return false;

      // Subject filter
      if (selectedSubject !== "All" && exam.subject !== selectedSubject) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = exam.title.toLowerCase().includes(q);
        const matchSubject = exam.subject.toLowerCase().includes(q);
        const matchClass = exam.classLevel.toLowerCase().includes(q);
        if (!matchTitle && !matchSubject && !matchClass) return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === "score") {
        const aPercent = a.score / a.totalQuestions;
        const bPercent = b.score / b.totalQuestions;
        return bPercent - aPercent;
      }
      return 0; // default newest
    });
  }, [activeTab, selectedSubject, searchQuery, sortBy]);

  const handleViewResult = (exam: IParticipatedExam) => {
    setSelectedResultExam(exam);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedSubject("All");
    setSortBy("newest");
    setActiveTab("ALL");
  };

  return (
    <div className="py-6 space-y-6 px-4 max-w-7xl mx-auto">
      {/* Top Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <Link
            to="/exams"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go to Live Exams</span>
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Participated Exams & Performance History
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/60 dark:border-sky-800/60">
              <BarChart2 className="w-3 h-3" />
              <span>{MOCK_PARTICIPATED_EXAMS.length} Attended</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Review your past scores, national merit rankings, and performance across Scheduled Exams & AI Practice Tests.
          </p>
        </div>
      </div>

      {/* Top Summary Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Total Exams
            </span>
            <span className="text-lg font-black text-slate-900 dark:text-white">
              {stats.totalExams} Tests
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Avg. Accuracy
            </span>
            <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
              {stats.avgScorePercentage}%
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Best Rank
            </span>
            <span className="text-lg font-black text-amber-600 dark:text-amber-400">
              #{stats.bestRank}
            </span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
            <FileQuestion className="w-5 h-5" />
          </div>
          <div>
            <span className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
              Solved MCQs
            </span>
            <span className="text-lg font-black text-slate-900 dark:text-white">
              {stats.totalQuestions}
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Tab Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs space-y-4">
        {/* Top Row: Exam Type Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("ALL")}
              className={`relative px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg ${
                activeTab === "ALL"
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <span>All Participated ({MOCK_PARTICIPATED_EXAMS.length})</span>
              {activeTab === "ALL" && (
                <motion.div
                  layoutId="activeParticipatedExamTab"
                  className="absolute bottom-0 inset-x-2 h-0.5 bg-sky-500 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("SCHEDULED")}
              className={`relative px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg ${
                activeTab === "SCHEDULED"
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>
                Scheduled Exams (
                {MOCK_PARTICIPATED_EXAMS.filter((e) => e.type === "SCHEDULED").length}
                )
              </span>
              {activeTab === "SCHEDULED" && (
                <motion.div
                  layoutId="activeParticipatedExamTab"
                  className="absolute bottom-0 inset-x-2 h-0.5 bg-sky-500 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("AI_PRACTICE")}
              className={`relative px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg ${
                activeTab === "AI_PRACTICE"
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                AI Practice Exams (
                {MOCK_PARTICIPATED_EXAMS.filter((e) => e.type === "AI_PRACTICE").length}
                )
              </span>
              {activeTab === "AI_PRACTICE" && (
                <motion.div
                  layoutId="activeParticipatedExamTab"
                  className="absolute bottom-0 inset-x-2 h-0.5 bg-sky-500 rounded-full"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, subject..."
              className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
            />
          </div>
        </div>

        {/* Bottom Row: Subject Filter & Sorting */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
              Subject:
            </span>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
            >
              {SUBJECT_OPTIONS.map((sub) => (
                <option key={sub} value={sub}>
                  {sub === "All" ? "All Subjects" : sub}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-semibold uppercase text-[10px] tracking-wider">
                Sort:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "newest" | "score")}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
              >
                <option value="newest">Recently Participated</option>
                <option value="score">Highest Score</option>
              </select>
            </div>

            {(searchQuery || selectedSubject !== "All" || activeTab !== "ALL") && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1 text-rose-500 hover:text-rose-600 font-semibold cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Participated Exam Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${activeTab}-${selectedSubject}-${searchQuery}-${sortBy}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {filteredExams.length === 0 ? (
            <div className="border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-12 text-center my-4 shadow-xs space-y-3">
              <div className="w-14 h-14 bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <Trophy className="w-7 h-7" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                No Participated Exams Found
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                You haven't participated in any exams matching these filters. Attend scheduled model tests or generate instant AI practice tests to track your progress.
              </p>
              <div className="pt-2">
                <Link
                  to="/exams"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer shadow-2xs"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Explore Live Exams</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredExams.map((exam) => (
                <ParticipatedExamCard
                  key={exam.id}
                  exam={exam}
                  onViewResult={handleViewResult}
                />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Result & Analysis Modal */}
      <ExamResultAnalysisModal
        isOpen={!!selectedResultExam}
        exam={selectedResultExam}
        onClose={() => setSelectedResultExam(null)}
      />
    </div>
  );
}

