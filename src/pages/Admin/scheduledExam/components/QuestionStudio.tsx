import { useState } from "react";
import {
  ArrowLeft,
  FileCode,
  Eye,
  Save,
  Send,
  Plus,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import type { IScheduledExam, IExamQuestion } from "../scheduledExam.types";
import ActiveQuestionEditor from "./ActiveQuestionEditor";
import BulkImportModal from "./BulkImportModal";
import StudentPreviewModal from "./StudentPreviewModal";

interface QuestionStudioProps {
  exam: IScheduledExam;
  onSaveExam: (updated: IScheduledExam) => void;
  onBack: () => void;
  isSaving?: boolean;
}

export default function QuestionStudio({
  exam: initialExam,
  onSaveExam,
  onBack,
  isSaving = false,
}: QuestionStudioProps) {
  const [exam, setExam] = useState<IScheduledExam>(initialExam);
  const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
  const [isAnytime, setIsAnytime] = useState<boolean>(!initialExam.startAt && !initialExam.endAt);

  // Modals
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const activeQuestion = exam.questions[activeQuestionIndex] || exam.questions[0];

  const totalQuestions = exam.questions.length;
  const totalMarks = exam.questions.reduce((acc, curr) => acc + curr.marks, 0);

  const handleUpdateActiveQuestion = (updated: IExamQuestion) => {
    const nextQuestions = [...exam.questions];
    nextQuestions[activeQuestionIndex] = updated;
    setExam({ ...exam, questions: nextQuestions });
  };

  const handleAddQuestion = () => {
    const newQ: IExamQuestion = {
      id: `q-${Date.now()}`,
      questionText: "",
      chapter: exam.chapter?.trim() || "",
      options: [
        { id: "A", text: "" },
        { id: "B", text: "" },
        { id: "C", text: "" },
        { id: "D", text: "" },
      ],
      correctOption: "",
      marks: 1,
      explanation: "",
    };
    setExam({ ...exam, questions: [...exam.questions, newQ] });
    setActiveQuestionIndex(exam.questions.length);
  };

  const handleDuplicateQuestion = () => {
    const copy: IExamQuestion = {
      ...activeQuestion,
      id: `q-${Date.now()}`,
    };
    const nextQuestions = [...exam.questions];
    nextQuestions.splice(activeQuestionIndex + 1, 0, copy);
    setExam({ ...exam, questions: nextQuestions });
    setActiveQuestionIndex(activeQuestionIndex + 1);
    toast.success("Question duplicated");
  };

  const handleDeleteQuestion = () => {
    if (exam.questions.length <= 1) return;
    const nextQuestions = exam.questions.filter((_, idx) => idx !== activeQuestionIndex);
    setExam({ ...exam, questions: nextQuestions });
    setActiveQuestionIndex(Math.max(0, activeQuestionIndex - 1));
    toast.info("Question deleted");
  };

  const handleBulkImport = (imported: IExamQuestion[]) => {
    const importedChapter = imported.find((question) => question.chapter?.trim())
      ?.chapter?.trim();
    const chapter = exam.chapter?.trim() || importedChapter || "";
    const normalizedQuestions = imported.map((question) => ({
      ...question,
      chapter: question.chapter?.trim() || chapter,
    }));

    setExam({
      ...exam,
      chapter,
      questions: [...exam.questions, ...normalizedQuestions],
    });
  };

  const handleSaveDraft = () => {
    if (!exam.title.trim()) {
      toast.error("Please enter an exam title");
      return;
    }
    if (!exam.chapter?.trim()) {
      toast.error("Please enter a chapter or topic name");
      return;
    }
    if (exam.questions.length === 0) {
      toast.error("Please add at least one question");
      return;
    }
    const finalStartAt = isAnytime ? "" : exam.startAt;
    const finalEndAt = isAnytime ? "" : exam.endAt;
    onSaveExam({
      ...exam,
      startAt: finalStartAt,
      endAt: finalEndAt,
      status: "DRAFT",
      isPublished: false,
    });
  };

  const handleSchedulePublish = () => {
    if (!exam.title.trim()) {
      toast.error("Please enter an exam title");
      return;
    }
    if (!exam.chapter?.trim()) {
      toast.error("Please enter a chapter or topic name");
      return;
    }
    if (exam.questions.length === 0) {
      toast.error("Please add at least one question");
      return;
    }
    if (!isAnytime) {
      if (!exam.startAt || !exam.endAt) {
        toast.error("Please specify both start and end datetime for scheduled window");
        return;
      }
      if (new Date(exam.endAt) <= new Date(exam.startAt)) {
        toast.error("End datetime must be after start datetime");
        return;
      }
    }
    const hasIncomplete = exam.questions.some(q => !q.questionText.trim() || !q.correctOption);
    if (hasIncomplete) {
      toast.warning("Some questions are missing question text or correct answer option.");
    }

    const finalStartAt = isAnytime ? "" : exam.startAt;
    const finalEndAt = isAnytime ? "" : exam.endAt;
    onSaveExam({
      ...exam,
      startAt: finalStartAt,
      endAt: finalEndAt,
      status: isAnytime ? "LIVE" : "SCHEDULED",
      isPublished: true,
    });
  };

  return (
    <div className="space-y-4">
      {/* Top Action Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={exam.title}
                onChange={(e) => setExam({ ...exam, title: e.target.value })}
                placeholder="Enter Scheduled Exam Title..."
                className="text-base font-bold text-slate-900 dark:text-white bg-transparent border-b border-transparent hover:border-slate-300 focus:border-sky-500 focus:outline-none transition-colors w-72 sm:w-96"
              />
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/60">
                {isAnytime ? "ANYTIME" : exam.status}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              {totalQuestions} Questions • Total Marks: {totalMarks}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsBulkOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <FileCode className="w-3.5 h-3.5 text-sky-500" />
            <span>Bulk Import (JSON)</span>
          </button>

          <button
            type="button"
            onClick={() => setIsPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-sky-500" />
            <span>Student Preview</span>
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSaveDraft}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
            <span>Save Draft</span>
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSchedulePublish}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-2xs transition-colors cursor-pointer disabled:opacity-50"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            <span>Publish Exam</span>
          </button>
        </div>
      </div>

      {/* Split-Screen Studio Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left Sidebar: Exam Settings & Question Palette (4 cols) */}
        <div className="lg:col-span-4 space-y-4">
          {/* Settings Panel */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs space-y-3">
            <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
              Exam Schedule & Settings
            </h4>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">
                  Class
                </label>
                <select
                  value={exam.classLevel}
                  onChange={(e) => setExam({ ...exam, classLevel: e.target.value as any })}
                  className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value="Class 8">Class 8</option>
                  <option value="Class 9-10">Class 9-10</option>
                  <option value="Class 11-12">Class 11-12</option>
                </select>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">
                  Subject
                </label>
                <input
                  type="text"
                  value={exam.subject}
                  onChange={(e) => setExam({ ...exam, subject: e.target.value })}
                  placeholder="e.g. Physics"
                  className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>
            </div>

            {/* Chapter / Topic */}
            <div>
              <label className="block text-[10px] text-slate-400 font-semibold mb-1">
                Chapter / Topic Name
              </label>
              <input
                type="text"
                value={exam.chapter || ""}
                onChange={(e) => setExam({ ...exam, chapter: e.target.value })}
                placeholder="e.g. Vectors or Ch 01"
                className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2 text-xs">
              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">
                  Duration (Mins)
                </label>
                <input
                  type="number"
                  value={exam.durationMinutes}
                  onChange={(e) => setExam({ ...exam, durationMinutes: Number(e.target.value) || 30 })}
                  className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 font-semibold mb-1">
                  Negative Mark
                </label>
                <select
                  value={exam.negativeMark}
                  onChange={(e) => setExam({ ...exam, negativeMark: Number(e.target.value) })}
                  className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                >
                  <option value={0}>None (0)</option>
                  <option value={0.25}>0.25 Mark</option>
                  <option value={0.5}>0.50 Mark</option>
                </select>
              </div>
            </div>

            {/* Access Mode Toggle */}
            <div>
              <label className="block text-[10px] text-slate-400 font-semibold mb-1">
                Access Mode
              </label>
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
                <button
                  type="button"
                  onClick={() => {
                    setIsAnytime(true);
                    setExam({ ...exam, startAt: "", endAt: "" });
                  }}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    isAnytime
                      ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-2xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  Anytime Access
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsAnytime(false);
                    if (!exam.startAt) {
                      const now = new Date();
                      const start = new Date(now.getTime() + 60 * 60 * 1000).toISOString();
                      const end = new Date(now.getTime() + 3 * 60 * 60 * 1000).toISOString();
                      setExam({ ...exam, startAt: start, endAt: end });
                    }
                  }}
                  className={`py-1.5 px-2 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    !isAnytime
                      ? "bg-white dark:bg-slate-900 text-sky-600 dark:text-sky-400 shadow-2xs"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  Scheduled Window
                </button>
              </div>
            </div>

            {/* Datetime configuration */}
            {!isAnytime ? (
              <div className="space-y-2">
                <div className="space-y-1 text-xs">
                  <label className="block text-[10px] text-slate-400 font-semibold">
                    Start Datetime
                  </label>
                  <input
                    type="datetime-local"
                    value={exam.startAt ? exam.startAt.slice(0, 16) : ""}
                    onChange={(e) => setExam({ ...exam, startAt: e.target.value })}
                    className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="space-y-1 text-xs">
                  <label className="block text-[10px] text-slate-400 font-semibold">
                    End Datetime
                  </label>
                  <input
                    type="datetime-local"
                    value={exam.endAt ? exam.endAt.slice(0, 16) : ""}
                    onChange={(e) => setExam({ ...exam, endAt: e.target.value })}
                    className="w-full p-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
                  />
                </div>
              </div>
            ) : (
              <div className="p-2.5 rounded-xl bg-sky-50 dark:bg-sky-950/40 border border-sky-100 dark:border-sky-900/50 text-[11px] text-sky-700 dark:text-sky-300">
                <span className="font-semibold block">Open 24/7 Practice Mode</span>
                Students can attend this test anytime without strict schedule constraints.
              </div>
            )}
          </div>

          {/* Interactive Question Palette */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                Question Palette
              </h4>
              <button
                type="button"
                onClick={handleAddQuestion}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Question</span>
              </button>
            </div>

            <div className="grid grid-cols-5 gap-2 max-h-60 overflow-y-auto p-1">
              {exam.questions.map((q, idx) => {
                const isActive = idx === activeQuestionIndex;
                const isComplete = Boolean(q.questionText.trim() && q.correctOption);

                let badgeStyle = "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";
                if (isComplete) {
                  badgeStyle = "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700";
                } else {
                  badgeStyle = "bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-300 dark:border-amber-700";
                }

                if (isActive) {
                  badgeStyle += " ring-2 ring-sky-500 font-black";
                }

                return (
                  <button
                    key={q.id || idx}
                    type="button"
                    onClick={() => setActiveQuestionIndex(idx)}
                    className={`h-9 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${badgeStyle}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Complete
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-500"></span> Missing Answer
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full ring-2 ring-sky-500"></span> Active
              </span>
            </div>
          </div>
        </div>

        {/* Right Workspace: Active Question Editor (8 cols) */}
        <div className="lg:col-span-8">
          <ActiveQuestionEditor
            question={activeQuestion}
            index={activeQuestionIndex}
            totalQuestions={totalQuestions}
            onChange={handleUpdateActiveQuestion}
            onDuplicate={handleDuplicateQuestion}
            onDelete={handleDeleteQuestion}
            onPrev={() => setActiveQuestionIndex(Math.max(0, activeQuestionIndex - 1))}
            onNext={() => setActiveQuestionIndex(Math.min(totalQuestions - 1, activeQuestionIndex + 1))}
            onSaveAndAddNext={handleAddQuestion}
            hasPrev={activeQuestionIndex > 0}
            hasNext={activeQuestionIndex < totalQuestions - 1}
          />
        </div>
      </div>

      {/* Modals */}
      <BulkImportModal
        isOpen={isBulkOpen}
        onClose={() => setIsBulkOpen(false)}
        onImport={handleBulkImport}
      />

      <StudentPreviewModal
        isOpen={isPreviewOpen}
        exam={exam}
        onClose={() => setIsPreviewOpen(false)}
      />
    </div>
  );
}
