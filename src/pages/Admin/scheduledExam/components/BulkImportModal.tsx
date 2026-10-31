import { useState } from "react";
import { X, Upload, FileCode } from "lucide-react";
import { toast } from "sonner";
import type { IExamQuestion } from "../scheduledExam.types";

interface BulkImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (questions: IExamQuestion[]) => void;
}

const SAMPLE_TEMPLATE = [
  {
    questionText: "সমমানের দুটি ভেক্টরের লব্ধির মান এদের যেকোনো একটির সমান হলে মধ্যবর্তী কোণ কত?",
    options: [
      { id: "A", text: "60 deg" },
      { id: "B", text: "90 deg" },
      { id: "C", text: "120 deg" },
      { id: "D", text: "180 deg" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "R = P = Q হলে cos θ = -1/2 => θ = 120 deg।",
  },
  {
    questionText: "10 kg ভরের একটি স্থির বস্তুর উপর 20 N বল 5 সেকেন্ড প্রয়োগ করলে গতিশক্তি কত হবে?",
    options: [
      { id: "A", text: "200 J" },
      { id: "B", text: "400 J" },
      { id: "C", text: "500 J" },
      { id: "D", text: "1000 J" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "ত্বরণ a = 20/10 = 2 m/s^2, v = 10 m/s, Ek = 1/2*m*v^2 = 500 J।",
  },
];

export default function BulkImportModal({
  isOpen,
  onClose,
  onImport,
}: BulkImportModalProps) {
  const [jsonInput, setJsonInput] = useState("");

  if (!isOpen) return null;

  const handleLoadSample = () => {
    setJsonInput(JSON.stringify(SAMPLE_TEMPLATE, null, 2));
    toast.info("Sample question template loaded");
  };

  const handleParseAndImport = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed)) {
        toast.error("Invalid format: Must be a JSON array of questions");
        return;
      }
      const formatted: IExamQuestion[] = parsed.map((item, index) => ({
        id: `q-bulk-${Date.now()}-${index}`,
        questionText: item.questionText || "Question text",
        questionImage: item.questionImage || "",
        options: item.options || [
          { id: "A", text: "" },
          { id: "B", text: "" },
          { id: "C", text: "" },
          { id: "D", text: "" },
        ],
        correctOption: item.correctOption || "A",
        marks: Number(item.marks) || 1,
        explanation: item.explanation || "",
      }));

      onImport(formatted);
      toast.success(`Successfully imported ${formatted.length} questions`);
      onClose();
    } catch {
      toast.error("JSON syntax error: Please check your JSON format");
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl p-6 space-y-4"
      >
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileCode className="w-5 h-5 text-sky-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Bulk Import Questions (JSON Format)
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

        <p className="text-xs text-slate-500 dark:text-slate-400">
          Paste an array of questions in JSON format to populate questions in one click, or load the template below.
        </p>

        <div className="flex justify-between items-center">
          <button
            type="button"
            onClick={handleLoadSample}
            className="text-xs font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 cursor-pointer"
          >
            Load Sample Template
          </button>
          <span className="text-[11px] text-slate-400">Supported: A, B, C, D MCQ</span>
        </div>

        <textarea
          rows={10}
          value={jsonInput}
          onChange={(e) => setJsonInput(e.target.value)}
          placeholder="Paste JSON array here..."
          className="w-full p-3 font-mono text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
        />

        <div className="flex justify-end gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleParseAndImport}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-xs cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Parse & Populate Questions</span>
          </button>
        </div>
      </div>
    </div>
  );
}