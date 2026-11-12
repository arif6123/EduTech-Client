import { useMemo } from "react";
import { useParams, useNavigate } from "react-router";
import {
  ArrowLeft,
  Clock,
  Award,
  BookOpen,
  GraduationCap,
  Layers,
  CheckCircle2,
  Lock,
  ArrowRight,
  FileText,
  Target,
  BarChart2,
  Loader2,
  Calendar,
  AlertCircle,
  Users,
} from "lucide-react";
import { useGetScheduledExamByIdQuery } from "@/redux/features/exam/exam.api";

export default function ScheduledExamDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: apiResponse, isLoading, isError } = useGetScheduledExamByIdQuery(
    id ?? "",
    {
      skip: !id,
    }
  );

  const exam = apiResponse?.data;

  // Real schedule status calculations
  const { isEnded, isUpcoming, statusDisplay } = useMemo(() => {
    if (!exam) return { isEnded: false, isUpcoming: false, statusDisplay: "Active / Anytime" };

    const rawStatus = (exam.status || exam.sessionWindow?.status || "").toLowerCase();
    const now = new Date();

    const ended = Boolean(
      rawStatus.includes("ended") ||
      rawStatus.includes("completed") ||
      (exam.endTime && new Date(exam.endTime) < now)
    );

    const upcoming = Boolean(
      rawStatus.includes("upcoming") ||
      rawStatus.includes("scheduled") ||
      (exam.startTime && new Date(exam.startTime) > now)
    );

    let display = exam.sessionWindow?.status || exam.status || "Active / Anytime";
    if (ended) display = "Ended";
    else if (upcoming) display = "Upcoming";

    return { isEnded: ended, isUpcoming: upcoming, statusDisplay: display };
  }, [exam]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-[#0a1020] flex items-center justify-center">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500 mx-auto" />
          <p className="text-xs text-slate-500 dark:text-slate-400">Loading exam details...</p>
        </div>
      </div>
    );
  }

  if (isError || !exam) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-[#0a1020] flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-8 max-w-md w-full text-center space-y-4 shadow-xl">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-500 dark:bg-rose-950/60 dark:text-rose-400 flex items-center justify-center mx-auto">
            <AlertCircle className="w-6 h-6" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">Exam Not Found</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            The exam you are looking for does not exist or may have been unpublished.
          </p>
          <button
            type="button"
            onClick={() => navigate("/exams")}
            className="w-full py-2.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer"
          >
            Back to Exams
          </button>
        </div>
      </div>
    );
  }

  const classLevelDisplay =
    typeof exam.classLevel === "number"
      ? `Class ${exam.classLevel}`
      : String(exam.classLevel || "");

  const totalMarksDisplay =
    exam.totalMarks ??
    exam.totalQuestions ??
    (exam.questions && exam.questions.length > 0 ? exam.questions.length : 0);

  const totalQuestionsDisplay =
    exam.totalQuestions ?? (exam.questions ? exam.questions.length : totalMarksDisplay);

  // Check if About section has meaningful content
  const hasAboutContent = Boolean(
    exam.chapter ||
    exam.aboutExam?.chapter ||
    (exam.topics && exam.topics.length > 0) ||
    exam.aboutExam?.examType ||
    exam.type ||
    exam.subtitle ||
    exam.description ||
    (exam.objectives && exam.objectives.length > 0) ||
    (exam.aboutExam?.formatInstructions && exam.aboutExam.formatInstructions.length > 0)
  );

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-[#0a1020] text-slate-900 dark:text-slate-100 font-sans pb-16 transition-colors">
      <div className="max-w-[1256px] mx-auto px-4 md:px-6 w-full space-y-6 pt-6">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate("/exams")}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Exams</span>
        </button>

        {/* ============================================================ */}
        {/* 1. TOP HERO BANNER */}
        {/* ============================================================ */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-900/90 via-slate-900 to-sky-950/90 text-white p-6 sm:p-10 shadow-xl border border-teal-500/20">
          <div className="absolute top-0 right-0 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-4 max-w-2xl text-center md:text-left">
              {/* Dynamic Badges */}
              <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-xs">
                {exam.chapter && (
                  <span className="px-3 py-1 rounded-full bg-teal-500/20 border border-teal-400/40 text-teal-300 font-bold">
                    {exam.chapter}
                  </span>
                )}
                {classLevelDisplay && (
                  <span className="px-3 py-1 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 font-bold">
                    {classLevelDisplay}
                  </span>
                )}
                {exam.subject && (
                  <span className="px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 font-bold">
                    {exam.subject}
                  </span>
                )}
              </div>

              {/* Big Exam Title */}
              <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
                {exam.title}
              </h1>

              {/* Subtitle / Description if present in backend response */}
              {(exam.subtitle || exam.description) && (
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {exam.subtitle || exam.description}
                </p>
              )}
            </div>

            {/* Graphic Badge */}
            <div className="shrink-0 flex items-center justify-center">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm flex flex-col items-center justify-center p-4 text-center shadow-inner">
                <BookOpen className="w-12 h-12 text-teal-400 mb-2" />
                <span className="text-xs font-bold uppercase tracking-wider text-teal-200">
                  {exam.subject || "Model Test"}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {exam.type || "Mcq"} • {exam.durationMinutes} Mins
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================ */}
        {/* 2. ACTION BUTTONS ROW */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* View Result Button */}
          <button
            type="button"
            onClick={() => navigate(`/exams/result/${exam.id}`)}
            className="w-full py-4 px-6 rounded-2xl font-bold text-sm bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
          >
            <BarChart2 className="w-4 h-4" />
            <span>View Result</span>
          </button>

          {/* Start Exam Button */}
          {isEnded ? (
            <button
              type="button"
              disabled
              className="w-full py-4 px-6 rounded-2xl font-bold text-sm bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500 cursor-not-allowed flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-700/60"
            >
              <Lock className="w-4 h-4" />
              <span>Exam Ended</span>
            </button>
          ) : isUpcoming ? (
            <button
              type="button"
              disabled
              className="w-full py-4 px-6 rounded-2xl font-bold text-sm bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 cursor-not-allowed flex items-center justify-center gap-2 border border-amber-200 dark:border-amber-800"
            >
              <Clock className="w-4 h-4" />
              <span>Upcoming Exam</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => navigate(`/exams/session/${exam.id}`)}
              className="w-full py-4 px-6 rounded-2xl font-bold text-sm bg-sky-500 hover:bg-sky-600 text-white shadow-lg shadow-sky-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
            >
              <span>Start Exam</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* ============================================================ */}
        {/* 3. MAIN CONTENT: LEFT (8 cols) + RIGHT SIDEBAR (4 cols) */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* LEFT COLUMN: EXAM SPEC & DETAILS (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Quick Stats Card */}
            <div className="bg-white dark:bg-[#121c38] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs dark:shadow-xl space-y-5 transition-colors">
              {/* Duration / Total Marks / Type */}
              <div className="grid grid-cols-3 gap-4 pb-4 border-b border-slate-100 dark:border-slate-800/80 text-center sm:text-left">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    Duration
                  </span>
                  <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {exam.durationMinutes} min
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    Total Marks
                  </span>
                  <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {totalMarksDisplay}
                  </span>
                </div>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                    Type
                  </span>
                  <span className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                    {exam.type || "Mcq"}
                  </span>
                </div>
              </div>

              {/* Academic Details Badges */}
              <div className="space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                  Academic Details
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {classLevelDisplay && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#182649] text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200/60 dark:border-slate-700/60">
                      <GraduationCap className="w-3.5 h-3.5 text-sky-500" />
                      <span>{classLevelDisplay}</span>
                    </span>
                  )}
                  {exam.subject && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#182649] text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200/60 dark:border-slate-700/60">
                      <BookOpen className="w-3.5 h-3.5 text-sky-500" />
                      <span>{exam.subject}</span>
                    </span>
                  )}
                  {exam.chapter && (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-[#182649] text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200/60 dark:border-slate-700/60">
                      <Layers className="w-3.5 h-3.5 text-teal-500" />
                      <span>{exam.chapter}</span>
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* About This Exam Card (Render only if present in response) */}
            {hasAboutContent && (
              <div className="bg-white dark:bg-[#121c38] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-xs dark:shadow-xl space-y-6 transition-colors">
                <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white pb-3 border-b border-slate-100 dark:border-slate-800/80">
                  About This Exam
                </h3>

                {/* Chapter if present */}
                {(exam.chapter || exam.aboutExam?.chapter) && (
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      <BookOpen className="w-4 h-4 text-sky-500" />
                      <span>অধ্যায়: {exam.chapter || exam.aboutExam?.chapter}</span>
                    </div>
                  </div>
                )}

                {/* Topics (Render only if backend actually provided topics array) */}
                {exam.topics && exam.topics.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      <Layers className="w-4 h-4 text-teal-500" />
                      <span>টপিকসমূহ:</span>
                    </div>
                    <ul className="space-y-1.5 pl-6 list-disc text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                      {exam.topics.map((t, idx) => (
                        <li key={idx}>{t}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Exam Type if present */}
                {(exam.aboutExam?.examType || exam.type) && (
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                    <FileText className="w-4 h-4 text-purple-500" />
                    <span>পরীক্ষার ধরন: {exam.aboutExam?.examType || exam.type}</span>
                  </div>
                )}

                {/* Description if present */}
                {(exam.subtitle || exam.description) && (
                  <div className="space-y-1.5 pt-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      <FileText className="w-4 h-4 text-sky-500" />
                      <span>বর্ণনা:</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed pl-6">
                      {exam.subtitle || exam.description}
                    </p>
                  </div>
                )}

                {/* Objectives (Render only if backend provided objectives) */}
                {exam.objectives && exam.objectives.length > 0 && (
                  <div className="space-y-2 pt-2">
                    <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                      <Target className="w-4 h-4 text-rose-500" />
                      <span>উদ্দেশ্য:</span>
                    </div>
                    <ul className="space-y-1.5 pl-6 list-disc text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                      {exam.objectives.map((o, idx) => (
                        <li key={idx}>{o}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Timing & Format */}
                <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800/80 text-xs sm:text-sm">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                    <Clock className="w-4 h-4 text-sky-500" />
                    <span>সময়: {exam.durationMinutes} মিনিট</span>
                  </div>
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                    <Award className="w-4 h-4 text-amber-500" />
                    <span>পূর্ণমান: {totalMarksDisplay} নম্বর</span>
                  </div>

                  {/* Format instructions if present */}
                  {exam.aboutExam?.formatInstructions &&
                  exam.aboutExam.formatInstructions.length > 0 ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                        <FileText className="w-4 h-4 text-teal-500" />
                        <span>পরীক্ষার ফরম্যাট:</span>
                      </div>
                      <ul className="space-y-1 pl-6 list-disc text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        {exam.aboutExam.formatInstructions.map((instruction, idx) => (
                          <li key={idx}>{instruction}</li>
                        ))}
                      </ul>
                    </div>
                  ) : totalQuestionsDisplay > 0 ? (
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                        <FileText className="w-4 h-4 text-teal-500" />
                        <span>পরীক্ষার ফরম্যাট:</span>
                      </div>
                      <ul className="space-y-1 pl-6 list-disc text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <li>মোট {totalQuestionsDisplay}টি এমসিকিউ প্রশ্ন থাকবে।</li>
                        <li>প্রতিটি প্রশ্নে ৪টি বিকল্প উত্তর থাকবে, যার মধ্যে একটি সঠিক উত্তর চিহ্নিত করতে হবে।</li>
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>
            )}
          </div>

          {/* RIGHT COLUMN: RULES & ACCESS (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            {/* Exam Rules Card (Render only if examRules is provided by backend) */}
            {exam.examRules && exam.examRules.length > 0 && (
              <div className="bg-white dark:bg-[#121c38] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs dark:shadow-xl space-y-4 transition-colors">
                <h4 className="font-bold text-slate-900 dark:text-white text-sm pb-3 border-b border-slate-100 dark:border-slate-800/80">
                  Exam Rules
                </h4>

                <div className="space-y-4 text-xs">
                  {exam.examRules.map((rule, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <div className="space-y-0.5">
                        <p className="font-bold text-slate-900 dark:text-white">{rule.title}</p>
                        <p className="text-slate-500 dark:text-slate-400">{rule.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Session Window Card */}
            <div className="bg-white dark:bg-[#121c38] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 shadow-xs dark:shadow-xl space-y-4 transition-colors">
              <h4 className="font-bold text-slate-900 dark:text-white text-sm pb-3 border-b border-slate-100 dark:border-slate-800/80">
                Session Window
              </h4>

              <div className="space-y-3 text-xs">
                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                  <span>Status</span>
                  <span
                    className={`font-bold px-2 py-0.5 rounded-md ${
                      isEnded
                        ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400"
                        : isUpcoming
                        ? "bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400"
                        : "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400"
                    }`}
                  >
                    {statusDisplay}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                  <span>Questions</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {exam.sessionWindow?.questions || `${totalQuestionsDisplay} Questions`}
                  </span>
                </div>

                <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                  <span>Duration</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {exam.sessionWindow?.duration || `${exam.durationMinutes} Minutes`}
                  </span>
                </div>

                {exam.startTime && (
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/60">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-sky-500" />
                      <span>Start Time</span>
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {new Date(exam.startTime).toLocaleString([], {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>
                )}

                {exam.endTime && (
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-rose-500" />
                      <span>End Time</span>
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {new Date(exam.endTime).toLocaleString([], {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </span>
                  </div>
                )}

                {exam.totalRegistrations !== undefined && exam.totalRegistrations > 0 && (
                  <div className="flex items-center justify-between text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800/60">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3 text-teal-500" />
                      <span>Registrations</span>
                    </span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {exam.totalRegistrations} Students
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
