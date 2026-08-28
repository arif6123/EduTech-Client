import { useState, useMemo } from "react";
import { Plus, Search, Calendar, Clock, Trash2, Edit3, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { IScheduledExam, TExamStatus, IExamQuestion } from "./scheduledExam.types";
import { INITIAL_SCHEDULED_EXAMS } from "./scheduledExam.constants";
import ExamStatsCards from "./components/ExamStatsCards";
import QuestionStudio from "./components/QuestionStudio";
import AdminDataPanel from "@/components/ui/admin-data-panel";
import {
  useGetScheduledExamsQuery,
  useLazyGetScheduledExamByIdQuery,
  useCreateScheduledExamMutation,
  useUpdateScheduledExamMutation,
  useDeleteScheduledExamMutation,
} from "@/redux/features/exam/exam.api";
import type { ICreateScheduledExamPayload } from "@/redux/features/exam/exam.types";

export default function AdminScheduledExams() {
  const [localExams, setLocalExams] = useState<IScheduledExam[]>(INITIAL_SCHEDULED_EXAMS);
  const [activeTab, setActiveTab] = useState<"ALL" | TExamStatus | "ANYTIME">("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // RTK Query endpoints
  const { data: serverExamsResponse, isLoading: isLoadingExams } = useGetScheduledExamsQuery({ limit: 100 });
  const [getExamDetails, { isLoading: isLoadingExamDetails }] = useLazyGetScheduledExamByIdQuery();
  const [createScheduledExam, { isLoading: isCreating }] = useCreateScheduledExamMutation();
  const [updateScheduledExam, { isLoading: isUpdating }] = useUpdateScheduledExamMutation();
  const [deleteScheduledExam, { isLoading: isDeleting }] = useDeleteScheduledExamMutation();

  // Studio View State
  const [activeStudioExam, setActiveStudioExam] = useState<IScheduledExam | null>(null);

  // Combine server items with local fallback
  const exams: IScheduledExam[] = useMemo(() => {
    if (serverExamsResponse?.data && serverExamsResponse.data.length > 0) {
      return serverExamsResponse.data.map((item) => {
        const isAnytime = !item.startTime && !item.endTime;
        let statusNormalized: TExamStatus = "SCHEDULED";
        const rawStatus = (item.status || "").toLowerCase();
        if (rawStatus.includes("live") || rawStatus.includes("ongoing") || isAnytime) {
          statusNormalized = "LIVE";
        } else if (rawStatus.includes("ended") || rawStatus.includes("completed")) {
          statusNormalized = "COMPLETED";
        } else if (rawStatus.includes("draft")) {
          statusNormalized = "DRAFT";
        }

        return {
          id: item.id,
          title: item.title,
          classLevel: typeof item.classLevel === "number" ? `Class ${item.classLevel}` : (item.classLevel || "Class 11-12"),
          subject: item.subject,
          paper: undefined,
          chapter: "",
          startAt: item.startTime || "",
          endAt: item.endTime || "",
          durationMinutes: item.durationMinutes,
          negativeMark: 0.25,
          status: statusNormalized,
          isPublished: Boolean(item.isPublished),
          totalParticipants: item.totalRegistrations || 0,
          questionsCount: item.totalQuestions || 0,
          isServerItem: true,
          questions: [],
        };
      });
    }
    return localExams;
  }, [serverExamsResponse, localExams]);

  const filteredExams = useMemo(() => {
    return exams.filter((exam) => {
      const isAnytime = !exam.startAt && !exam.endAt;
      if (activeTab === "ANYTIME" && !isAnytime) return false;
      if (activeTab !== "ALL" && activeTab !== "ANYTIME" && exam.status !== activeTab) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          exam.title.toLowerCase().includes(q) ||
          exam.subject.toLowerCase().includes(q) ||
          (exam.chapter || "").toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [exams, activeTab, searchQuery]);

  const handleCreateNew = () => {
    const newExam: IScheduledExam = {
      id: `exam-${Date.now()}`,
      title: "",
      classLevel: "Class 11-12",
      subject: "Information and Communication Technology",
      paper: "1st Paper",
      chapter: "",
      startAt: "",
      endAt: "",
      durationMinutes: 20,
      negativeMark: 0.25,
      status: "DRAFT",
      isPublished: false,
      questions: [
        {
          id: `q-${Date.now()}`,
          questionText: "",
          options: [
            { id: "A", text: "" },
            { id: "B", text: "" },
            { id: "C", text: "" },
            { id: "D", text: "" },
          ],
          correctOption: "",
          marks: 1,
          explanation: "",
        },
      ],
    };
    setActiveStudioExam(newExam);
  };

  const handleEditExam = async (examItem: IScheduledExam) => {
    if (examItem.isServerItem) {
      try {
        const res = await getExamDetails(examItem.id).unwrap();
        if (res?.data) {
          const d = res.data;
          const mappedQuestions: IExamQuestion[] = (d.questions || []).map((q, idx) => ({
            id: q.id || `q-${idx}`,
            questionText: q.question,
            options: [
              { id: "A", text: q.options?.A || "" },
              { id: "B", text: q.options?.B || "" },
              { id: "C", text: q.options?.C || "" },
              { id: "D", text: q.options?.D || "" },
            ],
            correctOption: ((q as any).correctOption || "A") as any,
            marks: 1,
            explanation: (q as any).explanation || "",
          }));

          const mappedExam: IScheduledExam = {
            id: d.id,
            title: d.title,
            classLevel: typeof d.classLevel === "number" ? `Class ${d.classLevel}` : (d.classLevel || "Class 11-12"),
            subject: d.subject,
            chapter: d.questions?.[0]?.chapter || "",
            startAt: d.startTime || "",
            endAt: d.endTime || "",
            durationMinutes: d.durationMinutes || 20,
            negativeMark: 0.25,
            status: d.startTime ? "SCHEDULED" : "LIVE",
            isPublished: true,
            isServerItem: true,
            questions: mappedQuestions.length > 0 ? mappedQuestions : [
              {
                id: `q-${Date.now()}`,
                questionText: "",
                options: [
                  { id: "A", text: "" },
                  { id: "B", text: "" },
                  { id: "C", text: "" },
                  { id: "D", text: "" },
                ],
                correctOption: "",
                marks: 1,
                explanation: "",
              },
            ],
          };
          setActiveStudioExam(mappedExam);
          return;
        }
      } catch (err: any) {
        toast.error(err?.data?.message || "Failed to load exam details");
        return;
      }
    }

    // Fallback for local mock item
    const found = localExams.find((e) => e.id === examItem.id);
    if (found) {
      setActiveStudioExam(found);
    }
  };

  const handleSaveFromStudio = async (updated: IScheduledExam) => {
    let numericClass = 11;
    if (typeof updated.classLevel === "string") {
      const match = updated.classLevel.match(/\d+/);
      if (match) numericClass = parseInt(match[0], 10);
    } else if (typeof updated.classLevel === "number") {
      numericClass = updated.classLevel;
    }

    const payload: ICreateScheduledExamPayload = {
      title: updated.title,
      classLevel: numericClass,
      subject: updated.subject,
      chapter: updated.chapter || undefined,
      durationMinutes: Number(updated.durationMinutes) || 20,
      startTime: updated.startAt ? new Date(updated.startAt).toISOString() : null,
      endTime: updated.endAt ? new Date(updated.endAt).toISOString() : null,
      isPublished: updated.isPublished,
      questions: updated.questions.map((q) => ({
        question: q.questionText,
        optionA: q.options.find((o) => o.id === "A")?.text || "",
        optionB: q.options.find((o) => o.id === "B")?.text || "",
        optionC: q.options.find((o) => o.id === "C")?.text || "",
        optionD: q.options.find((o) => o.id === "D")?.text || "",
        correctOption: q.correctOption || "A",
        explanation: q.explanation || "",
        chapter: updated.chapter || "",
      })),
    };

    const isNew = !updated.id || updated.id.startsWith("exam-");

    try {
      if (isNew) {
        await createScheduledExam(payload).unwrap();
        toast.success("Scheduled Exam created successfully!");
      } else {
        await updateScheduledExam({ id: updated.id, data: payload }).unwrap();
        toast.success("Scheduled Exam updated successfully!");
      }
      setActiveStudioExam(null);
    } catch (err: any) {
      console.error("Save exam error:", err);
      toast.error(err?.data?.message || "Server error saving exam. Saved to local draft.");
      setLocalExams((prev) => {
        const exists = prev.some((e) => e.id === updated.id);
        if (exists) return prev.map((e) => (e.id === updated.id ? updated : e));
        return [updated, ...prev];
      });
      setActiveStudioExam(null);
    }
  };

  const handleDeleteExam = async (id: string) => {
    try {
      if (!id.startsWith("exam-")) {
        await deleteScheduledExam(id).unwrap();
      }
      setLocalExams((prev) => prev.filter((e) => e.id !== id));
      toast.success("Scheduled exam deleted");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete exam");
    }
  };

  const handleTogglePublish = async (id: string, currentPublished: boolean) => {
    try {
      if (!id.startsWith("exam-")) {
        await updateScheduledExam({ id, data: { isPublished: !currentPublished } }).unwrap();
      }
      setLocalExams((prev) =>
        prev.map((e) => (e.id === id ? { ...e, isPublished: !currentPublished } : e))
      );
      toast.success("Exam publish status updated");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update publish status");
    }
  };

  // Split-Screen Studio Mode
  if (activeStudioExam) {
    return (
      <QuestionStudio
        exam={activeStudioExam}
        onSaveExam={handleSaveFromStudio}
        onBack={() => setActiveStudioExam(null)}
        isSaving={isCreating || isUpdating}
      />
    );
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Scheduled Exams & Question Studio
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Create, schedule, and assemble live model tests with the interactive question studio.
          </p>
        </div>

        <button
          type="button"
          onClick={handleCreateNew}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-2xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Create Scheduled Exam</span>
        </button>
      </div>

      {/* Top 4 Stats Cards */}
      <ExamStatsCards exams={exams} />

      {/* Filter and Results Panel */}
      <AdminDataPanel>
        <div className="flex min-h-[72px] flex-col justify-between gap-4 border-b border-slate-100 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/40 md:flex-row md:items-center">
          <div className="flex max-w-full min-w-0 items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80 md:flex-1">
            {(["ALL", "SCHEDULED", "LIVE", "ANYTIME", "COMPLETED", "DRAFT"] as const).map(
              (tab) => {
                const isActive = activeTab === tab;

                return (
                  <button
                    key={tab}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                      isActive
                        ? "text-sky-600 dark:text-sky-400"
                        : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeScheduledExamFilterPill"
                        className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                        transition={{
                          type: "spring",
                          stiffness: 450,
                          damping: 35,
                        }}
                      />
                    )}

                    <span className="relative z-10">
                      {tab === "ALL" ? "All Exams" : tab}
                    </span>
                  </button>
                );
              }
            )}
          </div>

          <div className="relative w-full md:w-72 md:shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exams by title or subject..."
              className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>
        </div>

        {/* Scheduled Exams Table */}
        <div className="overflow-x-auto">
          {isLoadingExams ? (
            <div className="p-12 flex flex-col items-center justify-center gap-2 text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-sky-500" />
              <p className="text-xs">Loading scheduled exams...</p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-800/40 text-slate-500 dark:text-slate-400 font-semibold">
                  <th className="p-4">Exam Title & Details</th>
                  <th className="p-4">Class & Subject</th>
                  <th className="p-4">Schedule & Duration</th>
                  <th className="p-4">Questions & Marks</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Published</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredExams.map((exam) => {
                  const isAnytime = !exam.startAt && !exam.endAt;
                  const questionTotal = exam.questions?.length || exam.questionsCount || 0;
                  const totalMarks =
                    exam.questions && exam.questions.length > 0
                      ? exam.questions.reduce((sum, q) => sum + q.marks, 0)
                      : questionTotal * 1;

                  return (
                    <tr key={exam.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="p-4">
                        <span className="font-bold text-slate-900 dark:text-white block max-w-sm">
                          {exam.title || "Untitled Exam"}
                        </span>
                        <span className="text-[11px] text-slate-400 truncate block max-w-xs mt-0.5">
                          {exam.chapter || "Full Syllabus"}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/60">
                          {exam.classLevel}
                        </span>
                        <span className="text-slate-600 dark:text-slate-300 block text-[11px] font-medium mt-1">
                          {exam.subject} {exam.paper ? `(${exam.paper})` : ""}
                        </span>
                      </td>

                      <td className="p-4 text-[11px] text-slate-500 space-y-0.5">
                        {exam.startAt ? (
                          <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                            <Calendar className="w-3 h-3 text-sky-500" />
                            {new Date(exam.startAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}
                          </span>
                        ) : (
                          <span className="flex items-center gap-1 font-semibold text-emerald-600 dark:text-emerald-400">
                            <Calendar className="w-3 h-3 text-emerald-500" />
                            Anytime Access
                          </span>
                        )}
                        <span className="flex items-center gap-1 text-slate-400">
                          <Clock className="w-3 h-3" />
                          {exam.durationMinutes} Mins
                        </span>
                      </td>

                      <td className="p-4">
                        <span className="font-bold text-slate-900 dark:text-white">
                          {questionTotal} Questions
                        </span>
                        <span className="text-slate-400 block text-[11px]">
                          {totalMarks} Total Marks
                        </span>
                      </td>

                      <td className="p-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            isAnytime
                              ? "bg-purple-50 text-purple-600 dark:bg-purple-950/60 dark:text-purple-400 border border-purple-200 dark:border-purple-800"
                              : exam.status === "LIVE"
                              ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800"
                              : exam.status === "SCHEDULED"
                              ? "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400 border border-sky-200 dark:border-sky-800"
                              : exam.status === "COMPLETED"
                              ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                              : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                          }`}
                        >
                          {isAnytime ? "ANYTIME" : exam.status}
                        </span>
                      </td>

                      <td className="p-4">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(exam.id, exam.isPublished)}
                          className={`w-9 h-5 rounded-full transition-colors relative cursor-pointer ${
                            exam.isPublished ? "bg-emerald-500" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                        >
                          <span
                            className={`block w-4 h-4 rounded-full bg-white transition-transform ${
                              exam.isPublished ? "translate-x-4" : "translate-x-0.5"
                            }`}
                          />
                        </button>
                      </td>

                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            type="button"
                            disabled={isLoadingExamDetails}
                            onClick={() => handleEditExam(exam)}
                            title="Open Question Studio"
                            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-600 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          <button
                            type="button"
                            disabled={isDeleting}
                            onClick={() => handleDeleteExam(exam.id)}
                            title="Delete Exam"
                            className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer disabled:opacity-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>
      </AdminDataPanel>
    </div>
  );
}
