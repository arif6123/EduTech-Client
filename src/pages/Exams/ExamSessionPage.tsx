import { useState, useEffect, useMemo, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router";
import { Send, Loader2, ArrowLeft, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import {
  useSubmitExamAttemptMutation,
  useGetScheduledExamByIdQuery,
} from "@/redux/features/exam/exam.api";
import type { IGeneratedMcqSet } from "@/redux/features/exam/exam.types";
import { ModeToggle } from "@/components/layout/ModeToggler";

// Fixed 10 questions per page (Page 1: 1-10, Page 2: 11-20)
const QUESTIONS_PER_PAGE = 10;

export default function ExamSessionPage() {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();

  // Try to read mcqSet passed from AIPracticeGenerator
  const passedSet = location.state?.mcqSet as IGeneratedMcqSet | undefined;

  // Fallback query for scheduled exam by ID if not in navigation state
  const { data: scheduledExamRes, isLoading: isFetchingExam } =
    useGetScheduledExamByIdQuery(id ?? "", {
      skip: Boolean(passedSet) || !id,
    });

  // Normalize questions from either AI generator or Scheduled Exam endpoint
  const mcqSet = useMemo(() => {
    if (passedSet) return passedSet;

    if (scheduledExamRes?.data) {
      const s = scheduledExamRes.data;
      return {
        id: s.id,
        title: s.title,
        subject: s.subject,
        chapter: s.chapter,
        durationMinutes: s.durationMinutes,
        type: "SCHEDULED" as const,
        creditsSpent: 0,
        questions: (s.questions || []).map((q: any, idx: number) => ({
          id: q.id || `q-${idx}`,
          questionOrder: q.questionOrder || idx + 1,
          question: q.questionText || q.question || "",
          options: Array.isArray(q.options)
            ? q.options.reduce((acc: any, opt: any) => {
                acc[opt.id || opt.key] = opt.text || opt.value || "";
                return acc;
              }, {})
            : q.options || {},
        })),
      };
    }

    return null;
  }, [passedSet, scheduledExamRes]);

  const questions = mcqSet?.questions || [];
  const totalQuestions = questions.length;
  // Fixed total pages based on 10 questions per page (default 2 pages for 20 questions)
  const totalPages = Math.max(1, Math.ceil(totalQuestions / QUESTIONS_PER_PAGE));

  // Local state: page 0 (questions 1-10), page 1 (questions 11-20), etc.
  const [currentPage, setCurrentPage] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [isConfirmModalOpen, setIsConfirmModalOpen] = useState(false);

  // Keep a ref to userAnswers to prevent stale closures during auto-submit
  const userAnswersRef = useRef(userAnswers);
  useEffect(() => {
    userAnswersRef.current = userAnswers;
  }, [userAnswers]);

  // Timer setup: use real durationMinutes from API if available (fallback: 1 min per question or 20 mins)
  const initialDuration = useMemo(() => {
    if (scheduledExamRes?.data?.durationMinutes) {
      return scheduledExamRes.data.durationMinutes * 60;
    }
    return totalQuestions > 0 ? totalQuestions * 60 : 1200;
  }, [scheduledExamRes, totalQuestions]);

  const [timeLeft, setTimeLeft] = useState(initialDuration);

  // Redux Submit Mutation
  const [submitAttempt, { isLoading: isSubmitting }] =
    useSubmitExamAttemptMutation();

  // Countdown timer effect
  useEffect(() => {
    if (totalQuestions === 0) return;

    setTimeLeft(initialDuration);

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [totalQuestions, initialDuration]);

  // Click on top bar question number: dynamically computes page and scrolls to element
  const scrollToQuestion = (questionNum: number) => {
    const targetPage = Math.floor((questionNum - 1) / QUESTIONS_PER_PAGE);

    if (currentPage !== targetPage) {
      setCurrentPage(targetPage);
      setTimeout(() => {
        const el = document.getElementById(`question-card-${questionNum}`);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    } else {
      const el = document.getElementById(`question-card-${questionNum}`);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  // Option select handler
  const handleSelectOption = (questionId: string, optionKey: string) => {
    setUserAnswers((prev) => ({
      ...prev,
      [questionId]: optionKey,
    }));
  };

  // Submit attempt handler
  const handleSubmit = async () => {
    if (isSubmitting || !mcqSet) return;

    const formattedAnswers = Object.entries(userAnswersRef.current).map(
      ([questionId, selectedOption]) => ({
        questionId,
        selectedOption,
      })
    );

    try {
      const response = await submitAttempt({
        setId: mcqSet.id,
        answers: formattedAnswers,
      }).unwrap();

      toast.success(
        response.message || "Exam submitted and result evaluated successfully!"
      );
      setIsConfirmModalOpen(false);
      navigate(`/exams/result/${response.data?.setId || mcqSet.id}`, {
        state: { resultData: response.data },
      });
    } catch (err: any) {
      if (
        err?.status === 409 ||
        err?.data?.message?.includes("already been submitted")
      ) {
        toast.error("This exam set has already been submitted.");
        navigate(`/exams/result/${mcqSet.id}`);
      } else {
        toast.error(
          err?.data?.message || "Failed to submit exam. Please try again."
        );
      }
    }
  };

  // Auto submit when countdown reaches 0 (concurrency-safe with ref)
  const isAutoSubmittedRef = useRef(false);
  useEffect(() => {
    if (
      timeLeft === 0 &&
      totalQuestions > 0 &&
      !isAutoSubmittedRef.current &&
      !isSubmitting
    ) {
      isAutoSubmittedRef.current = true;
      toast.info("Time expired! Automatically submitting your answers.");
      handleSubmit();
    }
  }, [timeLeft, totalQuestions, isSubmitting]);

  const answeredCount = Object.keys(userAnswers).length;
  const leftCount = Math.max(0, totalQuestions - answeredCount);

  // Timer calculations for Circular SVG ring
  const minutes = Math.floor(timeLeft / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const timeProgress =
    initialDuration > 0 ? (timeLeft / initialDuration) * circumference : 0;
  const strokeDashoffset = circumference - timeProgress;

  // Active questions on current page (all 10 questions rendered simultaneously)
  const pageQuestions = questions.slice(
    currentPage * QUESTIONS_PER_PAGE,
    (currentPage + 1) * QUESTIONS_PER_PAGE
  );

  if (isFetchingExam) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0a1020] text-slate-800 dark:text-slate-100 flex items-center justify-center transition-colors">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500 dark:text-sky-400 mx-auto" />
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Loading your exam session...
          </p>
        </div>
      </div>
    );
  }

  if (!mcqSet || totalQuestions === 0) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0a1020] text-slate-800 dark:text-slate-100 flex items-center justify-center p-4 transition-colors">
        <div className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800 p-8 rounded-3xl max-w-md w-full text-center space-y-4 shadow-xl">
          <AlertCircle className="w-12 h-12 text-amber-500 dark:text-amber-400 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            No Exam Session Found
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            Please generate a new AI MCQ set or select an upcoming scheduled exam to start your session.
          </p>
          <button
            type="button"
            onClick={() => navigate("/exams/ai-practice")}
            className="w-full py-2.5 rounded-xl font-bold text-xs bg-sky-500 hover:bg-sky-600 text-white transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to AI Practice</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0a1020] text-slate-900 dark:text-slate-100 flex flex-col font-sans select-none pb-12 transition-colors">
      {/* ============================================================ */}
      {/* 0. TOP PORTAL HEADER */}
      {/* ============================================================ */}
      <header className="bg-white/95 dark:bg-[#0e1628]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800/80 sticky top-0 z-40 transition-colors shadow-2xs">
        <div className="max-w-[1256px] mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                <span>Exam Portal</span>
                <span className="text-slate-400 font-normal">of</span>
                <span className="text-sky-600 dark:text-sky-400 font-extrabold">EduTech</span>
              </h1>
              {mcqSet?.title && (
                <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/60 max-w-xs truncate">
                  {mcqSet.title}
                </span>
              )}
            </div>
            <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
              {mcqSet?.subject
                ? `${mcqSet.subject}${scheduledExamRes?.data?.chapter ? ` • ${scheduledExamRes.data.chapter}` : ""}`
                : mcqSet?.type === "SCHEDULED"
                ? "Official Scheduled Model Test"
                : "Powered by AI MCQ Engine"}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                if (mcqSet?.type === "SCHEDULED" && mcqSet.id) {
                  navigate(`/exams/${mcqSet.id}`);
                } else {
                  navigate("/exams/ai-practice");
                }
              }}
              className="px-3.5 py-1.5 rounded-lg border border-rose-500/40 hover:border-rose-500 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 text-xs font-bold transition-colors cursor-pointer"
            >
              Exit Portal
            </button>
            <ModeToggle />
          </div>
        </div>
      </header>

      <div className="max-w-[1256px] mx-auto px-4 md:px-6 w-full space-y-4 mt-4">
        {/* ============================================================ */}
        {/* 1. TOP BAR: QUESTION NUMBERS GRID (1-10 & 11-20) */}
        {/* ============================================================ */}
        <div className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-4 shadow-xs dark:shadow-xl space-y-3 transition-colors">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 shrink-0 mr-1.5">
              Q:
            </span>

            {/* Dynamic Question Groups per Page (e.g. 1-10, 11-20, ...) */}
            {Array.from({ length: totalPages }).map((_, pageIdx) => {
              const groupQuestions = questions.slice(
                pageIdx * QUESTIONS_PER_PAGE,
                (pageIdx + 1) * QUESTIONS_PER_PAGE
              );
              if (groupQuestions.length === 0) return null;
              const isCurrentGroup = currentPage === pageIdx;

              return (
                <div
                  key={pageIdx}
                  className={`flex items-center gap-1 p-1 rounded-xl transition-all shrink-0 ${
                    isCurrentGroup
                      ? "border-2 border-sky-500 bg-sky-50/50 dark:bg-sky-500/10 shadow-xs"
                      : "border border-slate-200 dark:border-slate-800/80 bg-slate-50/50 dark:bg-[#15203d]/40"
                  }`}
                >
                  {groupQuestions.map((q, idx) => {
                    const qNum = pageIdx * QUESTIONS_PER_PAGE + idx + 1;
                    const isAnswered = Boolean(userAnswers[q.id]);

                    return (
                      <button
                        key={q.id || qNum}
                        type="button"
                        onClick={() => scrollToQuestion(qNum)}
                        className={`h-7 w-7 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center shrink-0 ${
                          isAnswered
                            ? "bg-sky-500 text-white shadow-2xs"
                            : "bg-white dark:bg-[#182649] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#20325d] border border-slate-200 dark:border-slate-700/60"
                        }`}
                        title={`Question ${qNum} (${isAnswered ? "Answered" : "Unanswered"})`}
                      >
                        {qNum}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </div>

          {/* Sub status: Done / Left / Page indicator */}
          <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1 border-t border-slate-200 dark:border-slate-800/60">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-xs bg-sky-500 inline-block" />
                Done: {answeredCount}
              </span>
              <span className="flex items-center gap-1.5 font-medium">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-300 dark:bg-slate-600 inline-block" />
                Left: {leftCount}
              </span>
            </div>

            <span className="font-semibold text-slate-500 dark:text-slate-400">
              Page {currentPage + 1}/{totalPages}
            </span>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. MAIN SPLIT: ALL 10 QUESTIONS (LEFT) + TIMER (RIGHT) */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* LEFT: QUESTIONS LIST (8 cols) - All 10 questions rendered together */}
          <div className="lg:col-span-8 space-y-4">
            {pageQuestions.map((q, pageIdx) => {
              const globalIndex = currentPage * QUESTIONS_PER_PAGE + pageIdx;
              const questionNum = globalIndex + 1;
              const selectedOption = userAnswers[q.id] || null;

              // Format options whether Array or Record<string, string>
              const optionsList = Array.isArray(q.options)
                ? q.options
                : Object.entries(q.options || {}).map(([key, value]) => ({
                    key,
                    text: value,
                  }));

              return (
                <div
                  key={q.id || questionNum}
                  id={`question-card-${questionNum}`}
                  className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-5 sm:p-6 shadow-xs dark:shadow-xl space-y-4 transition-colors scroll-mt-24"
                >
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    Question {questionNum}
                  </h3>

                  <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                    {q.question}
                  </p>

                  {/* Options List */}
                  <div className="space-y-2.5 pt-1">
                    {optionsList.map((opt: any) => {
                      const optionKey = opt.key || opt.id || "";
                      const optionText = opt.text || opt.value || "";
                      const isSelected = selectedOption === optionKey;

                      return (
                        <div
                          key={optionKey}
                          onClick={() => handleSelectOption(q.id, optionKey)}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                            isSelected
                              ? "bg-sky-50 dark:bg-sky-950/60 border-sky-500 dark:border-sky-400 text-sky-900 dark:text-white shadow-2xs"
                              : "bg-slate-50 dark:bg-[#182649] hover:bg-slate-100 dark:hover:bg-[#1f315c] border-slate-200 dark:border-slate-700/60 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? "border-sky-500 bg-sky-500"
                                : "border-slate-300 dark:border-slate-500 bg-white dark:bg-transparent"
                            }`}
                          >
                            {isSelected && (
                              <div className="w-1.5 h-1.5 rounded-full bg-white" />
                            )}
                          </div>
                          <span className="text-xs sm:text-sm font-medium">
                            <strong className="mr-1.5 text-slate-500 dark:text-slate-400">
                              {optionKey})
                            </strong>
                            {optionText}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            {/* Bottom Pagination Controls */}
            <div className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-4 flex items-center justify-between shadow-xs dark:shadow-xl transition-colors">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((prev) => Math.max(0, prev - 1));
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                disabled={currentPage === 0}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-slate-100 dark:bg-[#182649] hover:bg-slate-200 dark:hover:bg-[#20325d] text-slate-700 dark:text-slate-300 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
              >
                Previous
              </button>

              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Page {currentPage + 1} of {totalPages}
              </span>

              <button
                type="button"
                onClick={() => {
                  if (currentPage < totalPages - 1) {
                    setCurrentPage((prev) => prev + 1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    setIsConfirmModalOpen(true);
                  }
                }}
                className="px-6 py-2 rounded-xl text-xs font-bold bg-sky-500 hover:bg-sky-600 text-white shadow-md shadow-sky-500/25 transition-all cursor-pointer"
              >
                {currentPage < totalPages - 1 ? "Next" : totalPages === 1 ? "Submit Exam" : "Finish & Review"}
              </button>
            </div>
          </div>

          {/* RIGHT: CIRCULAR TIMER & SUBMIT SIDEBAR (4 cols) */}
          <div className="lg:col-span-4 sticky top-4 space-y-4">
            <div className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-6 shadow-xs dark:shadow-xl flex flex-col items-center justify-center text-center space-y-6 transition-colors">
              {/* Circular SVG Timer */}
              <div className="relative w-36 h-36 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  {/* Background track circle */}
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    className="text-slate-200 dark:text-slate-800"
                  />
                  {/* Neon Cyan countdown progress ring */}
                  <circle
                    cx="60"
                    cy="60"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="8"
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    className="text-sky-500 dark:text-cyan-400 transition-all duration-1000 ease-linear"
                  />
                </svg>

                {/* Inner digital clock */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-black text-sky-600 dark:text-cyan-400 font-mono tracking-wider">
                    {minutes}:{seconds}
                  </span>
                </div>
              </div>

              {/* Answered Progress Counter */}
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                  Answered
                </span>
                <span className="text-3xl font-black text-slate-900 dark:text-white">
                  {answeredCount}/{totalQuestions}
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(true)}
                disabled={isSubmitting}
                className="w-full py-3 px-6 rounded-xl font-bold text-sm bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 shadow-md dark:shadow-xl transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Submit</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 3. CONFIRM SUBMIT MODAL */}
      {/* ============================================================ */}
      {isConfirmModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/70 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white dark:bg-[#121c38] border border-slate-200 dark:border-slate-700/80 rounded-2xl max-w-sm w-full p-6 text-center shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Submit Exam Attempt?
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              You have answered <strong className="text-sky-600 dark:text-sky-400">{answeredCount}</strong> out of{" "}
              <strong>{totalQuestions}</strong> questions.
              {leftCount > 0 && (
                <span className="block text-amber-600 dark:text-amber-400 mt-1 font-semibold">
                  Notice: {leftCount} question(s) remain unanswered!
                </span>
              )}
            </p>

            <div className="pt-2 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIsConfirmModalOpen(false)}
                disabled={isSubmitting}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#182649] transition-colors cursor-pointer"
              >
                Keep Answering
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm shadow-sky-500/25"
              >
                {isSubmitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-3.5 h-3.5" />
                )}
                <span>Yes, Submit Now</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
