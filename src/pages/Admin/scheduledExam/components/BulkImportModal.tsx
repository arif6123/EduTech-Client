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
  {
    questionText: "বলের SI একক কোনটি?",
    options: [
      { id: "A", text: "Joule" },
      { id: "B", text: "Watt" },
      { id: "C", text: "Newton" },
      { id: "D", text: "Pascal" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "বলের SI একক Newton (N)।",
  },
  {
    questionText: "একটি বস্তু 5 সেকেন্ডে 100 মিটার দূরত্ব অতিক্রম করলে এর গড় বেগ কত?",
    options: [
      { id: "A", text: "10 m/s" },
      { id: "B", text: "20 m/s" },
      { id: "C", text: "25 m/s" },
      { id: "D", text: "50 m/s" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "গড় বেগ = দূরত্ব/সময় = 100/5 = 20 m/s।",
  },
  {
    questionText: "5 ohm রোধের মধ্য দিয়ে 2 A তড়িৎ প্রবাহিত হলে বিভব পার্থক্য কত?",
    options: [
      { id: "A", text: "2.5 V" },
      { id: "B", text: "5 V" },
      { id: "C", text: "10 V" },
      { id: "D", text: "20 V" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "Ohm-এর সূত্র অনুযায়ী V = IR = 2 × 5 = 10 V।",
  },
  {
    questionText: "50 Hz কম্পাঙ্ক ও 2 m তরঙ্গদৈর্ঘ্যের একটি তরঙ্গের বেগ কত?",
    options: [
      { id: "A", text: "25 m/s" },
      { id: "B", text: "50 m/s" },
      { id: "C", text: "100 m/s" },
      { id: "D", text: "200 m/s" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "তরঙ্গের বেগ v = fλ = 50 × 2 = 100 m/s।",
  },
  {
    questionText: "2 kg ভরের একটি বস্তু 3 m/s বেগে চললে এর ভরবেগ কত?",
    options: [
      { id: "A", text: "3 kg·m/s" },
      { id: "B", text: "6 kg·m/s" },
      { id: "C", text: "9 kg·m/s" },
      { id: "D", text: "12 kg·m/s" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "ভরবেগ p = mv = 2 × 3 = 6 kg·m/s।",
  },
  {
    questionText: "5 kg ভরের একটি বস্তুকে 4 m উচ্চতায় তুললে বিভব শক্তি কত হবে? (g = 10 m/s^2)",
    options: [
      { id: "A", text: "50 J" },
      { id: "B", text: "100 J" },
      { id: "C", text: "200 J" },
      { id: "D", text: "400 J" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "বিভব শক্তি Ep = mgh = 5 × 10 × 4 = 200 J।",
  },
  {
    questionText: "আলোর আপতন কোণ 30 deg হলে প্রতিফলন কোণ কত?",
    options: [
      { id: "A", text: "15 deg" },
      { id: "B", text: "30 deg" },
      { id: "C", text: "60 deg" },
      { id: "D", text: "90 deg" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "প্রতিফলনের সূত্র অনুযায়ী আপতন কোণ ও প্রতিফলন কোণ সমান।",
  },
  {
    questionText: "200 g ভরের একটি বস্তুর আয়তন 50 cm^3 হলে ঘনত্ব কত?",
    options: [
      { id: "A", text: "2 g/cm^3" },
      { id: "B", text: "3 g/cm^3" },
      { id: "C", text: "4 g/cm^3" },
      { id: "D", text: "5 g/cm^3" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "ঘনত্ব = ভর/আয়তন = 200/50 = 4 g/cm^3।",
  },
  {
    questionText: "10 N বল প্রয়োগ করে কোনো বস্তুকে বলের দিকে 5 m সরালে কাজের পরিমাণ কত?",
    options: [
      { id: "A", text: "25 J" },
      { id: "B", text: "50 J" },
      { id: "C", text: "75 J" },
      { id: "D", text: "100 J" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "কাজ W = Fs = 10 × 5 = 50 J।",
  },
  {
    questionText: "3 সেকেন্ডে 600 J কাজ সম্পন্ন হলে ক্ষমতা কত?",
    options: [
      { id: "A", text: "100 W" },
      { id: "B", text: "150 W" },
      { id: "C", text: "200 W" },
      { id: "D", text: "300 W" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "ক্ষমতা P = W/t = 600/3 = 200 W।",
  },
  {
    questionText: "একটি বস্তুর বেগ 4 সেকেন্ডে 5 m/s থেকে 25 m/s হলে ত্বরণ কত?",
    options: [
      { id: "A", text: "4 m/s^2" },
      { id: "B", text: "5 m/s^2" },
      { id: "C", text: "6 m/s^2" },
      { id: "D", text: "8 m/s^2" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "ত্বরণ a = (v-u)/t = (25-5)/4 = 5 m/s^2।",
  },
  {
    questionText: "0.5 m^2 ক্ষেত্রফলের উপর 200 N বল লম্বভাবে প্রয়োগ করলে চাপ কত?",
    options: [
      { id: "A", text: "100 Pa" },
      { id: "B", text: "200 Pa" },
      { id: "C", text: "400 Pa" },
      { id: "D", text: "800 Pa" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "চাপ P = F/A = 200/0.5 = 400 Pa।",
  },
  {
    questionText: "2 ohm, 3 ohm ও 5 ohm রোধ শ্রেণি সমবায়ে যুক্ত করলে তুল্য রোধ কত?",
    options: [
      { id: "A", text: "5 ohm" },
      { id: "B", text: "8 ohm" },
      { id: "C", text: "10 ohm" },
      { id: "D", text: "30 ohm" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "শ্রেণি সমবায়ে তুল্য রোধ R = 2 + 3 + 5 = 10 ohm।",
  },
  {
    questionText: "6 ohm ও 3 ohm রোধ সমান্তরাল সমবায়ে যুক্ত করলে তুল্য রোধ কত?",
    options: [
      { id: "A", text: "1 ohm" },
      { id: "B", text: "2 ohm" },
      { id: "C", text: "3 ohm" },
      { id: "D", text: "9 ohm" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "1/R = 1/6 + 1/3 = 1/2, তাই R = 2 ohm।",
  },
  {
    questionText: "কোন লেন্স সমান্তরাল আলোকরশ্মিকে একটি বিন্দুতে অভিসারিত করে?",
    options: [
      { id: "A", text: "অবতল লেন্স" },
      { id: "B", text: "উত্তল লেন্স" },
      { id: "C", text: "সমতল লেন্স" },
      { id: "D", text: "প্রিজম" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "উত্তল লেন্স সমান্তরাল আলোকরশ্মিকে প্রধান ফোকাসে অভিসারিত করে।",
  },
  {
    questionText: "একটি কম্পনের পর্যায়কাল 0.02 s হলে কম্পাঙ্ক কত?",
    options: [
      { id: "A", text: "20 Hz" },
      { id: "B", text: "25 Hz" },
      { id: "C", text: "50 Hz" },
      { id: "D", text: "100 Hz" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "কম্পাঙ্ক f = 1/T = 1/0.02 = 50 Hz।",
  },
  {
    questionText: "4 kg ভরের একটি বস্তু 5 m/s বেগে চললে এর গতিশক্তি কত?",
    options: [
      { id: "A", text: "25 J" },
      { id: "B", text: "50 J" },
      { id: "C", text: "75 J" },
      { id: "D", text: "100 J" },
    ],
    correctOption: "B",
    marks: 1,
    explanation: "গতিশক্তি Ek = 1/2 × 4 × 5^2 = 50 J।",
  },
  {
    questionText: "8 kg ভরের একটি বস্তুর পৃথিবীতে ওজন কত? (g = 9.8 m/s^2)",
    options: [
      { id: "A", text: "8 N" },
      { id: "B", text: "72.8 N" },
      { id: "C", text: "78.4 N" },
      { id: "D", text: "80 N" },
    ],
    correctOption: "C",
    marks: 1,
    explanation: "ওজন W = mg = 8 × 9.8 = 78.4 N।",
  },
].map((question) => ({
  ...question,
  chapter: "Physics Fundamentals",
}));

export default function BulkImportModal({
  isOpen,
  onClose,
  onImport,
}: BulkImportModalProps) {
  const [jsonInput, setJsonInput] = useState("");

  if (!isOpen) return null;

  const handleLoadSample = () => {
    setJsonInput(JSON.stringify(SAMPLE_TEMPLATE, null, 2));
    toast.info("20-question sample template loaded");
  };

  const handleParseAndImport = () => {
    try {
      const parsed = JSON.parse(jsonInput);
      if (!Array.isArray(parsed)) {
        toast.error("Invalid format: Must be a JSON array of questions");
        return;
      }

      const missingChapterIndex = parsed.findIndex(
        (item) => typeof item?.chapter !== "string" || !item.chapter.trim()
      );
      if (missingChapterIndex !== -1) {
        toast.error(`Question ${missingChapterIndex + 1}: Chapter is required`);
        return;
      }

      const formatted: IExamQuestion[] = parsed.map((item, index) => ({
        id: `q-bulk-${Date.now()}-${index}`,
        questionText: item.questionText || "Question text",
        chapter: item.chapter.trim(),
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
            Load 20-Question Sample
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
