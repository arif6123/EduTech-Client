import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  CheckCircle2,
  Lightbulb,
  FileText,
  Download,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import type { IParticipatedExam } from "./ParticipatedExamCard";

interface QuestionItem {
  id: number;
  question: string;
  chapter: string;
  options: string[];
  selectedOption: number;
  correctOption: number;
  explanation: string;
}

// Realistic sample questions for exam review
const MOCK_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    question: "একটি কৃত্রিম উপগ্রহ ভূপৃষ্ঠ হতে নির্দিষ্ট উচ্চতায় বৃত্তাকার কক্ষপথে ঘুরছে। পৃথিবীর ভর M এবং ব্যাসার্ধ R হলে উপগ্রহটির মুক্তিবেগ কত হবে?",
    chapter: "মহাকর্ষ ও অভিকর্ষ",
    options: [
      "sqrt(GM / (R + h))",
      "sqrt(2GM / (R + h))",
      "sqrt(GM / R)",
      "sqrt(2gR)",
    ],
    selectedOption: 0,
    correctOption: 1,
    explanation:
      "কক্ষীয় বেগ Vo = sqrt(GM / (R + h)), কিন্তু নির্দিষ্ট উচ্চতায় যেকোনো বস্তুর মুক্তিবেগ Ve = sqrt(2) * Vo = sqrt(2GM / (R + h))। তাই সঠিক উত্তর (B)।",
  },
  {
    id: 2,
    question: "দুটি সমমানের ভেক্টরের লব্ধির মান এদের যেকোনো একটির মানের সমান হলে ভেক্টরদ্বয়ের মধ্যবর্তী কোণ কত?",
    chapter: "ভেক্টর",
    options: ["60 deg", "90 deg", "120 deg", "180 deg"],
    selectedOption: 2,
    correctOption: 2,
    explanation:
      "লব্ধি R = sqrt(P^2 + Q^2 + 2PQ cos θ)। যেহেতু R = P = Q, সুতরাং P^2 = 2P^2 + 2P^2 cos θ => cos θ = -1/2 => θ = 120 deg।",
  },
  {
    id: 3,
    question: "10 kg ভরের একটি স্থির বস্তুর উপর 20 N বল 5 সেকেন্ড ব্যাপী প্রয়োগ করা হলে বস্তুর গতিশক্তি কত হবে?",
    chapter: "কাজ, শক্তি ও ক্ষমতা",
    options: ["200 J", "400 J", "500 J", "1000 J"],
    selectedOption: 2,
    correctOption: 2,
    explanation:
      "ত্বরণ a = F / m = 20 / 10 = 2 m/s^2। 5 সেকেন্ড পর বেগ v = u + at = 0 + (2 * 5) = 10 m/s। গতিশক্তি Ek = 1/2 * m * v^2 = 1/2 * 10 * 100 = 500 J।",
  },
  {
    id: 4,
    question: "কোনো স্প্রিংকে 2 cm প্রসারিত করতে 4 J কাজ করতে হলে, একে আরও 4 cm প্রসারিত করতে অতিরিক্ত কত কাজ করতে হবে?",
    chapter: "কাজ, শক্তি ও ক্ষমতা",
    options: ["8 J", "16 J", "32 J", "36 J"],
    selectedOption: 1,
    correctOption: 2,
    explanation:
      "মোট প্রসারণ x = 2 + 4 = 6 cm (পূর্বের 3 গুণ)। সুতরাং মোট কাজ = 4 * 3^2 = 36 J। অতিরিক্ত কাজ = 36 - 4 = 32 J।",
  },
];

interface ExamResultAnalysisModalProps {
  isOpen: boolean;
  exam: IParticipatedExam | null;
  onClose: () => void;
}

export default function ExamResultAnalysisModal({
  isOpen,
  exam,
  onClose,
}: ExamResultAnalysisModalProps) {
  const [filterTab, setFilterTab] = useState<"ALL" | "CORRECT" | "INCORRECT">("ALL");

  const filteredQuestions = useMemo(() => {
    return MOCK_QUESTIONS.filter((q) => {
      const isCorrect = q.selectedOption === q.correctOption;
      if (filterTab === "CORRECT") return isCorrect;
      if (filterTab === "INCORRECT") return !isCorrect;
      return true;
    });
  }, [filterTab]);

  if (!isOpen || !exam) return null;

  const percentage = Math.round((exam.score / exam.totalQuestions) * 100);

  const handleDownloadReport = () => {
    toast.success(`Downloading PDF scorecard for "${exam.title}"`);
  };

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-3 bg-white dark:bg-slate-900 sticky top-0 z-10">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/60">
                  {exam.classLevel} • {exam.subject}
                </span>
                <span className="text-xs text-slate-400">• {exam.date}</span>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white line-clamp-1">
                {exam.title}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownloadReport}
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>PDF Scorecard</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Content */}
          <div className="p-4 sm:p-6 overflow-y-auto space-y-6">
            {/* Core KPI Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Your Score
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xl sm:text-2xl font-black text-sky-600 dark:text-sky-400">
                    {exam.score}
                  </span>
                  <span className="text-xs text-slate-400">/ {exam.totalQuestions}</span>
                </div>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  {percentage}% Obtained
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  {exam.type === "SCHEDULED" ? "National Merit" : "Exam Type"}
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xl sm:text-2xl font-black text-amber-600 dark:text-amber-400">
                    {exam.rank ? `#${exam.rank}` : "Solo AI"}
                  </span>
                  {exam.totalParticipants && (
                    <span className="text-xs text-slate-400">/ {exam.totalParticipants}</span>
                  )}
                </div>
                <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400">
                  {exam.rank ? "Top 3.3% Percentile" : "Adaptive Practice"}
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Accuracy Rate
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xl sm:text-2xl font-black text-emerald-600 dark:text-emerald-400">
                    {exam.accuracy}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">
                  {exam.score} Correct • {exam.totalQuestions - exam.score} Wrong
                </span>
              </div>

              <div className="bg-slate-50 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                  Time Consumed
                </span>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xl sm:text-2xl font-black text-indigo-600 dark:text-indigo-400">
                    {exam.timeSpent}
                  </span>
                </div>
                <span className="text-[11px] text-slate-400">Avg 48s / Question</span>
              </div>
            </div>

            {/* Question Review Header and Filter Tabs */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-sky-500" />
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                    Question Analysis & Detailed Solution
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold">
                  <button
                    type="button"
                    onClick={() => setFilterTab("ALL")}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      filterTab === "ALL"
                        ? "bg-sky-500 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    All ({MOCK_QUESTIONS.length})
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilterTab("CORRECT")}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      filterTab === "CORRECT"
                        ? "bg-emerald-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Correct (2)
                  </button>

                  <button
                    type="button"
                    onClick={() => setFilterTab("INCORRECT")}
                    className={`px-3 py-1 rounded-lg transition-colors cursor-pointer ${
                      filterTab === "INCORRECT"
                        ? "bg-rose-600 text-white"
                        : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    Incorrect (2)
                  </button>
                </div>
              </div>

              {/* Questions List */}
              <div className="space-y-4">
                {filteredQuestions.map((q) => {
                  const isCorrect = q.selectedOption === q.correctOption;
                  return (
                    <div
                      key={q.id}
                      className={`p-4 sm:p-5 rounded-2xl border transition-colors space-y-3 ${
                        isCorrect
                          ? "bg-emerald-50/30 dark:bg-emerald-950/10 border-emerald-200/80 dark:border-emerald-800/40"
                          : "bg-rose-50/30 dark:bg-rose-950/10 border-rose-200/80 dark:border-rose-800/40"
                      }`}
                    >
                      {/* Question Item Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                              isCorrect ? "bg-emerald-500" : "bg-rose-500"
                            }`}
                          >
                            {q.id}
                          </span>
                          <span
                            className={`text-xs font-bold ${
                              isCorrect
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-rose-700 dark:text-rose-400"
                            }`}
                          >
                            {isCorrect ? "Correct (+1 Mark)" : "Incorrect (-0.25 Mark)"}
                          </span>
                        </div>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {q.chapter}
                        </span>
                      </div>

                      {/* Question Text */}
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                        {q.question}
                      </p>

                      {/* 4 Options Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                        {q.options.map((opt, idx) => {
                          const isStudentSelected = q.selectedOption === idx;
                          const isCorrectChoice = q.correctOption === idx;

                          let badgeClass =
                            "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300";

                          if (isCorrectChoice) {
                            badgeClass =
                              "border-emerald-300 dark:border-emerald-700 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 font-bold";
                          } else if (isStudentSelected && !isCorrectChoice) {
                            badgeClass =
                              "border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 text-rose-800 dark:text-rose-200 font-bold";
                          }

                          return (
                            <div
                              key={idx}
                              className={`p-2.5 rounded-xl border flex items-center justify-between ${badgeClass}`}
                            >
                              <span>
                                {String.fromCharCode(65 + idx)}) {opt}
                              </span>
                              {isCorrectChoice && (
                                <span className="text-[11px] font-bold text-emerald-600 flex items-center gap-1">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>Correct</span>
                                </span>
                              )}
                              {isStudentSelected && !isCorrectChoice && (
                                <span className="text-[11px] font-bold text-rose-600 flex items-center gap-1">
                                  <AlertCircle className="w-3 h-3" />
                                  <span>Your Answer</span>
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>

                      {/* Teacher's Note Explanation Box */}
                      <div className="p-3 bg-white dark:bg-slate-900/90 rounded-xl border border-slate-200/80 dark:border-slate-800 text-xs space-y-1">
                        <span className="font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1">
                          <Lightbulb className="w-3.5 h-3.5" />
                          <span>Teacher's Note / Solution:</span>
                        </span>
                        <p className="text-slate-600 dark:text-slate-300 leading-relaxed pl-4.5">
                          {q.explanation}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

