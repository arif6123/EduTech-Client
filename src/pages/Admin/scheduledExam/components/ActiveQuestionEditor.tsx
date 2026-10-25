import { Trash2, Copy, CheckCircle2, Image as ImageIcon } from "lucide-react";
import type { IExamQuestion } from "../scheduledExam.types";

interface ActiveQuestionEditorProps {
  question: IExamQuestion;
  index: number;
  totalQuestions: number;
  onChange: (updated: IExamQuestion) => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSaveAndAddNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export default function ActiveQuestionEditor({
  question,
  index,
  totalQuestions,
  onChange,
  onDuplicate,
  onDelete,
  onPrev,
  onNext,
  onSaveAndAddNext,
  hasPrev,
  hasNext,
}: ActiveQuestionEditorProps) {
  const handleTextChange = (field: keyof IExamQuestion, val: any) => {
    onChange({ ...question, [field]: val });
  };

  const handleOptionTextChange = (optionId: "A" | "B" | "C" | "D", text: string) => {
    const updatedOptions = question.options.map((opt) =>
      opt.id === optionId ? { ...opt, text } : opt
    );
    onChange({ ...question, options: updatedOptions });
  };

  const handleSelectCorrectOption = (optionId: "A" | "B" | "C" | "D") => {
    onChange({ ...question, correctOption: optionId });
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs space-y-5">
      {/* Question Header & Action Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 font-bold text-xs flex items-center justify-center">
            #{index + 1}
          </span>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Question {index + 1} of {totalQuestions}
            </h3>
            <span className="text-[11px] text-slate-400">
              {question.correctOption
                ? `Correct Answer Selected: (${question.correctOption})`
                : "Select correct answer radio below"}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mr-2">
            <span>Marks:</span>
            <input
              type="number"
              min={1}
              value={question.marks}
              onChange={(e) => handleTextChange("marks", Number(e.target.value) || 1)}
              className="w-14 px-2 py-1 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-center font-bold"
            />
          </div>

          <button
            type="button"
            onClick={onDuplicate}
            title="Duplicate Question"
            className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Copy className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onDelete}
            title="Delete Question"
            disabled={totalQuestions <= 1}
            className="p-1.5 rounded-lg border border-rose-200 dark:border-rose-900/60 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors disabled:opacity-40 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Question Textarea */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Question Stem / Text
        </label>
        <textarea
          rows={3}
          value={question.questionText}
          onChange={(e) => handleTextChange("questionText", e.target.value)}
          placeholder="Type or paste question statement here (Bangla / English / LaTeX allowed)..."
          className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
        />
      </div>

      {/* Optional Diagram / Image URL */}
      <div className="space-y-1.5">
        <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <ImageIcon className="w-3.5 h-3.5" />
          <span>Question Image / Diagram URL (Optional)</span>
        </label>
        <input
          type="text"
          value={question.questionImage || ""}
          onChange={(e) => handleTextChange("questionImage", e.target.value)}
          placeholder="https://example.com/physics-circuit.png"
          className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
        />
        {question.questionImage && (
          <div className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50 dark:bg-slate-800 flex justify-center">
            <img
              src={question.questionImage}
              alt="Preview"
              className="max-h-40 object-contain rounded-lg"
            />
          </div>
        )}
      </div>

      {/* 4 Options Selection */}
      <div className="space-y-2.5">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          MCQ Options (Click Radio Button on the Left to Select Correct Answer)
        </label>

        <div className="space-y-2">
          {question.options.map((opt) => {
            const isCorrect = question.correctOption === opt.id;
            return (
              <div
                key={opt.id}
                className={`flex items-center gap-2.5 p-2 rounded-xl border transition-colors ${
                  isCorrect
                    ? "bg-emerald-50/70 dark:bg-emerald-950/30 border-emerald-300 dark:border-emerald-700"
                    : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/40"
                }`}
              >
                {/* Radio Button for Correct Answer Selection */}
                <button
                  type="button"
                  onClick={() => handleSelectCorrectOption(opt.id)}
                  className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                    isCorrect
                      ? "bg-emerald-500 border-emerald-500 text-white"
                      : "border-slate-300 dark:border-slate-600 hover:border-emerald-400"
                  }`}
                >
                  {isCorrect && <CheckCircle2 className="w-4 h-4" />}
                </button>

                <span className="font-bold text-xs text-slate-600 dark:text-slate-300 w-5">
                  {opt.id})
                </span>

                <input
                  type="text"
                  value={opt.text}
                  onChange={(e) => handleOptionTextChange(opt.id, e.target.value)}
                  placeholder={`Option ${opt.id} text...`}
                  className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                />

                {isCorrect && (
                  <span className="text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100/80 dark:bg-emerald-950 px-2 py-0.5 rounded-md shrink-0">
                    Correct Answer
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Explanation Box */}
      <div className="space-y-1.5">
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
          Teacher's Note / Explanation (Shown after exam completion)
        </label>
        <textarea
          rows={2}
          value={question.explanation || ""}
          onChange={(e) => handleTextChange("explanation", e.target.value)}
          placeholder="Step-by-step mathematical derivation or concept explanation..."
          className="w-full p-3 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
        />
      </div>

      {/* Bottom Navigation Controls */}
      <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-slate-800">
        <button
          type="button"
          onClick={onPrev}
          disabled={!hasPrev}
          className="px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
        >
          Previous Question
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onNext}
            disabled={!hasNext}
            className="px-3.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 cursor-pointer"
          >
            Next Question
          </button>

          <button
            type="button"
            onClick={onSaveAndAddNext}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-xs transition-colors cursor-pointer"
          >
            Save & Add Next Question
          </button>
        </div>
      </div>
    </div>
  );
}