import { useState, useMemo } from "react";
import { Plus, Search, Calendar, Clock, Trash2, Edit3 } from "lucide-react";
import { toast } from "sonner";
import type { IScheduledExam, TExamStatus } from "./scheduledExam.types";
import { INITIAL_SCHEDULED_EXAMS } from "./scheduledExam.constants";
import ExamStatsCards from "./components/ExamStatsCards";
import QuestionStudio from "./components/QuestionStudio";

export default function AdminScheduledExams() {
  const [exams, setExams] = useState<IScheduledExam[]>(INITIAL_SCHEDULED_EXAMS);
  const [activeTab, setActiveTab] = useState<"ALL" | TExamStatus>("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  // Studio View State
  const [activeStudioExam, setActiveStudioExam] = useState<IScheduledExam | null>(null);

  const filteredExams = useMemo(() => {
    return exams.filter((exam) => {
      if (activeTab !== "ALL" && exam.status !== activeTab) return false;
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
      title: "New Scheduled Model Test",
      classLevel: "Class 11-12",
      subject: "Physics",
      paper: "1st Paper",
      chapter: "",
      startAt: new Date(Date.now() + 86400000).toISOString(),
      endAt: new Date(Date.now() + 90000000).toISOString(),
      durationMinutes: 45,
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

  const handleSaveFromStudio = (updated: IScheduledExam) => {
    setExams((prev) => {
      const exists = prev.some((e) => e.id === updated.id);
      if (exists) {
        return prev.map((e) => (e.id === updated.id ? updated : e));
      }
      return [updated, ...prev];
    });
    setActiveStudioExam(null);
  };

  const handleDeleteExam = (id: string) => {
    setExams((prev) => prev.filter((e) => e.id !== id));
    toast.info("Scheduled exam deleted");
  };

  const handleTogglePublish = (id: string) => {
    setExams((prev) =>
      prev.map((e) => (e.id === id ? { ...e, isPublished: !e.isPublished } : e))
    );
    toast.success("Exam publish status updated");
  };

  // If Studio is open, render Split-Screen Studio
  if (activeStudioExam) {
    return (
      <QuestionStudio
        exam={activeStudioExam}
        onSaveExam={handleSaveFromStudio}
        onBack={() => setActiveStudioExam(null)}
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

      {/* Filter and Tab Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1">
          {(["ALL", "SCHEDULED", "LIVE", "COMPLETED", "DRAFT"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activeTab === tab
                  ? "bg-sky-500 text-white font-bold"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              }`}
            >
              {tab === "ALL" ? "All Exams" : tab}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search exams by title or subject..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Scheduled Exams Table */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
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
              {filteredExams.map((exam) => (
                <tr key={exam.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="p-4">
                    <span className="font-bold text-slate-900 dark:text-white block max-w-sm">
                      {exam.title}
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
                    <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                      <Calendar className="w-3 h-3 text-sky-500" />
                      {new Date(exam.startAt).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}
                    </span>
                    <span className="flex items-center gap-1 text-slate-400">
                      <Clock className="w-3 h-3" />
                      {exam.durationMinutes} Mins
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="font-bold text-slate-900 dark:text-white">
                      {exam.questions.length} Questions
                    </span>
                    <span className="text-slate-400 block text-[11px]">
                      {exam.questions.reduce((sum, q) => sum + q.marks, 0)} Total Marks
                    </span>
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        exam.status === "LIVE"
                          ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400 border border-rose-200 dark:border-rose-800"
                          : exam.status === "SCHEDULED"
                          ? "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400 border border-sky-200 dark:border-sky-800"
                          : exam.status === "COMPLETED"
                          ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                          : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
                      }`}
                    >
                      {exam.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => handleTogglePublish(exam.id)}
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
                        onClick={() => setActiveStudioExam(exam)}
                        title="Open Question Studio"
                        className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sky-600 hover:bg-sky-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteExam(exam.id)}
                        title="Delete Exam"
                        className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}