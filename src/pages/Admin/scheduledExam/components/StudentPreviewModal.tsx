import { X } from "lucide-react";
import type { IScheduledExam } from "../scheduledExam.types";

interface StudentPreviewModalProps {
  isOpen: boolean;
  exam: IScheduledExam;
  onClose: () => void;
}

export default function StudentPreviewModal({
  isOpen,
  exam,
  onClose,
}: StudentPreviewModalProps) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 w-full max-w-3xl max-h-[90vh] rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
      >
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/40">
          <div>
            <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
              Student Exam Room Live Preview
            </span>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {exam.title || "Untitled Scheduled Exam"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-6">
          <div className="p-3 bg-sky-50 dark:bg-sky-950/40 rounded-xl border border-sky-100 dark:border-sky-900/50 flex flex-wrap items-center justify-between text-xs text-sky-800 dark:text-sky-200">
            <span>Duration: {exam.durationMinutes} Minutes</span>
            <span>Total Questions: {exam.questions.length}</span>
            <span>Negative Marking: {exam.negativeMark}</span>
          </div>

          <div className="space-y-4">
            {exam.questions.map((q, idx) => (
              <div
                key={q.id || idx}
                className="p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-3"
              >
                <div className="flex items-start justify-between">
                  <span className="font-bold text-sm text-slate-900 dark:text-white">
                    Question {idx + 1}. {q.questionText}
                  </span>
                  <span className="text-[11px] text-slate-400 shrink-0 ml-2">
                    {q.marks} Mark
                  </span>
                </div>

                {q.questionImage && (
                  <img
                    src={q.questionImage}
                    alt="Question Diagram"
                    className="max-h-48 rounded-xl object-contain border border-slate-100 dark:border-slate-800"
                  />
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                  {q.options.map((opt) => (
                    <div
                      key={opt.id}
                      className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-700 dark:text-slate-200"
                    >
                      <strong className="mr-1.5">{opt.id})</strong> {opt.text || "(Empty option)"}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}