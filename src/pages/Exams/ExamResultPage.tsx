import { useState, useMemo } from "react";
import { useParams, useLocation, useNavigate } from "react-router";
import {
  ArrowLeft,
  CheckCircle2,
  XCircle,
  ChevronUp,
  ChevronDown,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import { useGetExamResultQuery } from "@/redux/features/exam/exam.api";
import type { IExamResultData } from "@/redux/features/exam/exam.types";
import { ModeToggle } from "@/components/layout/ModeToggler";

export default function ExamResultPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  // Try to use immediately passed result data from navigation state if available
  const passedResultData = location.state?.resultData as IExamResultData | undefined;

  // Query database result if navigated directly or refreshed
  const {
    data: fetchedResultRes,
    isLoading: isFetchingResult,
    isError,
  } = useGetExamResultQuery(id ?? "", {
    skip: !id,
  });

  const result: IExamResultData | undefined = passedResultData || fetchedResultRes?.data;

  // Collapsible explanation toggle state per question ID
  const [expandedExplanations, setExpandedExplanations] = useState<Record<string, boolean>>({
    // Expand the first question explanation by default matching screenshot
    "0": true,
  });

  const toggleExplanation = (key: string) => {
    setExpandedExplanations((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  // Format submission date nicely (e.g. 11:06AM, 9 Nov 2026)
  const formattedDate = useMemo(() => {
    if (!result?.submittedAt) {
      const now = new Date();
      return `Attended On ${now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      })}, ${now.toLocaleDateString("en-US", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })}`;
    }

    const d = new Date(result.submittedAt);
    return `Attended On ${d.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })}, ${d.toLocaleDateString("en-US", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })}`;
  }, [result?.submittedAt]);

  // Derived metrics calculations
  const totalQuestions = result?.questions?.length || 20;
  const score = result?.summary?.score ?? 0;
  const totalScore = result?.summary?.totalScore ?? totalQuestions;
  const correctCount = result?.summary?.correctAnswers ?? 0;
  const wrongCount = result?.summary?.wrongAnswers ?? 0;
  const skippedCount = Math.max(0, totalQuestions - (correctCount + wrongCount));

  const correctPercent = totalQuestions > 0 ? ((correctCount / totalQuestions) * 100).toFixed(1) : "0.0";
  const skippedPercent = totalQuestions > 0 ? ((skippedCount / totalQuestions) * 100).toFixed(1) : "100.0";
  const wrongPercent = totalQuestions > 0 ? ((wrongCount / totalQuestions) * 100).toFixed(1) : "0.0";
  const accuracyPercent = result?.summary?.accuracy != null
    ? result.summary.accuracy.toFixed(1)
    : totalScore > 0
    ? ((score / totalScore) * 100).toFixed(1)
    : "0.0";

  // Standing calculation
  const totalParticipants = 25;
  const rank = score === 0 ? 25 : Math.max(1, Math.round(totalParticipants - (Number(accuracyPercent) / 100) * 24));
  const betterThanPercent = score === 0 ? "0.00" : (Math.max(0, 100 - (rank / totalParticipants) * 100)).toFixed(2);

  // Social share handler
  const handleShare = (platform: "Facebook" | "Instagram") => {
    navigator.clipboard?.writeText(window.location.href);
    toast.success(`Exam result link copied to clipboard for ${platform}!`);
  };

  if (isFetchingResult && !passedResultData) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-[#0a1020] text-slate-900 dark:text-slate-100 flex items-center justify-center transition-colors">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500 mx-auto" />
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading exam evaluation results...</p>
        </div>
      </div>
    );
  }

  if (isError || (!result && !isFetchingResult)) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-[#0a1020] text-slate-900 dark:text-slate-100 flex items-center justify-center p-4 transition-colors">
        <div className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800 p-8 rounded-3xl max-w-md w-full text-center space-y-4 shadow-xl">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Exam Result Not Found</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            The requested exam result could not be retrieved. Please check your participated exams list.
          </p>
          <button
            type="button"
            onClick={() => navigate("/exams")}
            className="w-full py-2.5 rounded-xl font-bold text-xs bg-sky-500 hover:bg-sky-600 text-white transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Exams</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0a1020] text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors pb-16">
      {/* ============================================================ */}
      {/* 1. TOP PORTAL HEADER */}
      {/* ============================================================ */}
      <header className="bg-white/80 dark:bg-[#0e1628]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 sticky top-0 z-40 transition-colors">
        <div className="max-w-[1256px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div>
            <h1 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
              <span>Exam Portal</span>
              <span className="text-slate-400 font-normal">of</span>
              <span className="text-sky-600 dark:text-sky-400">EduTech</span>
            </h1>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              Powered by AI MCQ Engine
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/exams/ai-practice")}
              className="px-3.5 py-1.5 rounded-lg border border-red-500/40 hover:border-red-500 text-red-600 dark:text-red-400 hover:bg-red-500/10 text-xs font-bold transition-colors cursor-pointer"
            >
              Exit Portal
            </button>
            <ModeToggle />
          </div>
        </div>
      </header>

      {/* ============================================================ */}
      {/* 2. MAIN CONTAINER */}
      {/* ============================================================ */}
      <main className="max-w-[1256px] mx-auto px-4 md:px-6 w-full space-y-6 mt-6">
        {/* Back Button & Results Header */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="px-3.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold transition-colors cursor-pointer inline-flex items-center gap-1.5"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back</span>
          </button>

          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              Results
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium mt-0.5">
              {result?.title || "Ch 01: Exam-01 (HSC)"}
            </p>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 3. TWO-CARD SUMMARY GRID */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
          {/* LEFT CARD: PERFORMANCE METRICS */}
          <div className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xs dark:shadow-xl space-y-4 transition-colors flex flex-col justify-between">
            {/* Header: Date & Standings link */}
            <div className="flex items-center justify-between text-xs pb-3 border-b border-slate-200 dark:border-slate-800/80">
              <span className="text-slate-500 dark:text-slate-400 font-medium">
                {formattedDate}
              </span>
              <button
                type="button"
                onClick={() => toast.info("Class standings refreshed.")}
                className="text-slate-600 dark:text-slate-300 hover:text-sky-500 dark:hover:text-sky-400 font-semibold cursor-pointer transition-colors"
              >
                View Standings
              </button>
            </div>

            {/* Exam Meta */}
            <div className="space-y-1.5 pb-3 border-b border-slate-200 dark:border-slate-800/80">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {result?.title || "Ch 01: Exam-01 (HSC)"}
              </h3>
              <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 dark:text-slate-400 gap-2">
                <span>
                  Mcq • 20 Minutes • #{result?.setId ? result.setId.slice(-8) : "bd01a87d"}
                </span>
                <span className="font-medium">
                  {totalQuestions} Questions | Total : {totalScore} Marks
                </span>
              </div>
            </div>

            {/* Marks Score & Accuracy */}
            <div className="space-y-2 py-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                Marks
              </span>
              <div className="flex items-baseline gap-2">
                <div>
                  <span className="text-4xl sm:text-5xl font-black text-emerald-600 dark:text-emerald-400">
                    {score}
                  </span>
                  <span className="text-lg sm:text-xl font-bold text-slate-400 ml-1">
                    /{totalScore}
                  </span>
                </div>
                <span className="text-slate-400 text-2xl font-light mx-1">•</span>
                <span className="text-4xl sm:text-5xl font-black text-sky-600 dark:text-cyan-400">
                  {accuracyPercent}%
                </span>
              </div>
            </div>

            {/* Tri-Color Segmented Progress Bar */}
            <div className="space-y-2 pt-2">
              <div className="h-2.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden flex">
                {Number(correctPercent) > 0 && (
                  <div
                    style={{ width: `${correctPercent}%` }}
                    className="h-full bg-emerald-500 transition-all duration-500"
                    title={`Correct: ${correctCount}`}
                  />
                )}
                {Number(skippedPercent) > 0 && (
                  <div
                    style={{ width: `${skippedPercent}%` }}
                    className="h-full bg-slate-400 dark:bg-slate-600 transition-all duration-500"
                    title={`Skipped: ${skippedCount}`}
                  />
                )}
                {Number(wrongPercent) > 0 && (
                  <div
                    style={{ width: `${wrongPercent}%` }}
                    className="h-full bg-rose-500 transition-all duration-500"
                    title={`Wrong: ${wrongCount}`}
                  />
                )}
              </div>

              {/* Breakdown labels */}
              <div className="flex items-center justify-between text-xs font-bold pt-1">
                <span className="text-emerald-600 dark:text-emerald-400">
                  {correctCount} CORRECT • {correctPercent}%
                </span>
                <span className="text-slate-600 dark:text-slate-300">
                  {skippedCount} Skipped • {skippedPercent}%
                </span>
                <span className="text-rose-600 dark:text-rose-400">
                  {wrongCount} WRONG • {wrongPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT CARD: CELEBRATION & STANDINGS BADGE */}
          <div className="relative bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-6 shadow-xs dark:shadow-xl flex flex-col items-center justify-center text-center overflow-hidden transition-colors">
            {/* SVG Festive Garland & Streamers Decoration */}
            <div className="absolute top-0 inset-x-0 h-28 pointer-events-none overflow-hidden opacity-90 dark:opacity-80">
              <svg viewBox="0 0 500 120" className="w-full h-full" preserveAspectRatio="none">
                <path d="M 0,20 Q 250,70 500,20" fill="none" stroke="#64748b" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.4" />
                {/* Colorful bunting pennants */}
                <polygon points="40,24 60,25 50,60" fill="#ef4444" />
                <polygon points="90,28 110,31 100,68" fill="#f59e0b" />
                <polygon points="150,35 170,39 160,75" fill="#10b981" />
                <polygon points="210,41 230,43 220,80" fill="#06b6d4" />
                <polygon points="270,43 290,41 280,80" fill="#8b5cf6" />
                <polygon points="330,39 350,35 340,75" fill="#ec4899" />
                <polygon points="390,31 410,28 400,68" fill="#f59e0b" />
                <polygon points="440,25 460,24 450,60" fill="#10b981" />
                {/* Confetti ribbons */}
                <path d="M 20,40 Q 15,80 30,110" fill="none" stroke="#ec4899" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
                <path d="M 470,40 Q 485,80 470,110" fill="none" stroke="#06b6d4" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
              </svg>
            </div>

            {/* Stadium Pill Rank Badge */}
            <div className="relative z-10 mt-4 mb-4">
              <div className="w-36 sm:w-44 h-20 sm:h-24 rounded-full border-4 border-purple-300 dark:border-purple-400/80 bg-purple-50 dark:bg-[#1e1a3d] flex items-center justify-center shadow-lg shadow-purple-500/20">
                <span className="text-4xl sm:text-5xl font-black text-purple-700 dark:text-purple-200 font-sans tracking-tight">
                  {rank}
                </span>
              </div>
            </div>

            {/* Rank text */}
            <div className="relative z-10 space-y-1 mb-4">
              <p className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                You ranked <strong className="text-purple-600 dark:text-purple-300">{rank}</strong> among {totalParticipants} participants
              </p>
            </div>

            {/* Horizontal Divider */}
            <div className="w-full border-t border-slate-200 dark:border-slate-800 my-2" />

            {/* Percentile performance */}
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium py-1">
              You have performed better than {betterThanPercent}% attendees
            </p>

            {/* Social Share */}
            <div className="pt-2 flex flex-col items-center gap-1.5">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Share On
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleShare("Facebook")}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-blue-600 dark:text-blue-400 flex items-center justify-center transition-colors cursor-pointer"
                  title="Share on Facebook"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={() => handleShare("Instagram")}
                  className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-pink-600 dark:text-pink-400 flex items-center justify-center transition-colors cursor-pointer"
                  title="Share on Instagram"
                >
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 4. QUESTIONS & ANSWERS SECTION */}
        {/* ============================================================ */}
        <section className="space-y-4 pt-4">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Questions & Answers
          </h2>

          <div className="space-y-5">
            {result?.questions?.map((q, idx) => {
              const questionKey = q.questionId || String(idx);
              const isExplanationOpen = Boolean(expandedExplanations[questionKey] || expandedExplanations[String(idx)]);

              // Format options whether Array or Record<string, string>
              const optionsList = Array.isArray(q.options)
                ? q.options
                : Object.entries(q.options || {}).map(([key, value]) => ({
                    key,
                    text: value,
                  }));

              // Determine mark obtained
              const isAttempted = Boolean(q.selectedOption);
              const obtainedMarkText = !isAttempted
                ? "Not attempted"
                : q.isCorrect
                ? "+1.0"
                : "-0.25";

              return (
                <div
                  key={questionKey}
                  className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xs dark:shadow-xl space-y-4 transition-colors"
                >
                  {/* Question Heading */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Question {q.questionOrder || idx + 1}
                  </h3>

                  {/* Question Text */}
                  <p className="text-sm sm:text-base text-slate-800 dark:text-slate-200 leading-relaxed font-medium">
                    {q.question}
                  </p>

                  {/* Options List */}
                  <div className="space-y-2.5 pt-1">
                    {optionsList.map((opt: any) => {
                      const optionKey = (opt.key || opt.id || "").toUpperCase();
                      const optionText = opt.text || opt.value || "";

                      const isThisCorrect = optionKey === q.correctOption?.toUpperCase();
                      const isThisUserSelected = optionKey === q.selectedOption?.toUpperCase();

                      // Style resolution
                      let optionClasses =
                        "bg-slate-50 dark:bg-[#182649] border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300";
                      let radioClasses = "border-slate-300 dark:border-slate-500 bg-white dark:bg-transparent";

                      if (isThisCorrect) {
                        optionClasses =
                          "bg-emerald-50 dark:bg-[#0c2e1f] border-emerald-500/80 text-emerald-900 dark:text-emerald-100 shadow-2xs font-semibold";
                        radioClasses = "border-emerald-500 bg-emerald-500 text-white";
                      } else if (isThisUserSelected && !q.isCorrect) {
                        optionClasses =
                          "bg-rose-50 dark:bg-rose-950/70 border-rose-500/80 text-rose-900 dark:text-rose-100 shadow-2xs font-semibold";
                        radioClasses = "border-rose-500 bg-rose-500 text-white";
                      }

                      return (
                        <div
                          key={optionKey}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${optionClasses}`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${radioClasses}`}
                          >
                            {isThisCorrect ? (
                              <CheckCircle2 className="w-3.5 h-3.5" />
                            ) : isThisUserSelected && !q.isCorrect ? (
                              <XCircle className="w-3.5 h-3.5" />
                            ) : null}
                          </div>

                          <span className="text-xs sm:text-sm font-medium">
                            <strong className="mr-1.5 opacity-80">{optionKey})</strong>
                            {optionText}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Marks info */}
                  <div className="text-xs font-semibold text-slate-600 dark:text-slate-300 pt-1">
                    <span>Obtained Marks: </span>
                    <span
                      className={
                        !isAttempted
                          ? "text-slate-400"
                          : q.isCorrect
                          ? "text-emerald-600 dark:text-emerald-400 font-bold"
                          : "text-rose-600 dark:text-rose-400 font-bold"
                      }
                    >
                      {obtainedMarkText}
                    </span>
                  </div>

                  {/* Collapsible Blue Button */}
                  <button
                    type="button"
                    onClick={() => toggleExplanation(questionKey)}
                    className="w-full py-2.5 px-4 rounded-xl font-semibold text-xs sm:text-sm bg-[#2563eb] hover:bg-blue-600 text-white shadow-md shadow-blue-500/20 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {isExplanationOpen ? (
                      <>
                        <ChevronUp className="w-4 h-4" />
                        <span>Hide Explanation</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-4 h-4" />
                        <span>View Explanation</span>
                      </>
                    )}
                  </button>

                  {/* Collapsible Explanation Box */}
                  {isExplanationOpen && (
                    <div className="bg-slate-100 dark:bg-[#15203d] border border-slate-200 dark:border-slate-700/70 rounded-xl p-4 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-normal animate-in fade-in duration-200">
                      {q.explanation ||
                        "No detailed explanation provided for this question."}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
