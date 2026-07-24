import { motion, AnimatePresence } from "motion/react";
import { CheckCircle2, Lightbulb, X } from "lucide-react";

interface SmartSolutionModalProps {
  isOpen: boolean;
  title: string;
  score: number;
  total: number;
  accuracy: string;
  onClose: () => void;
}

export default function SmartSolutionModal({
  isOpen,
  title,
  score,
  total,
  accuracy,
  onClose,
}: SmartSolutionModalProps) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-3xl max-h-[90vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
        >
          {/* Header */}
          <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-white sticky top-0 z-10">
            <div>
              <span className="text-xs bg-emerald-50 text-emerald-700 border border-emerald-100 px-2.5 py-0.5 rounded-lg font-bold">
                Exam Completed
              </span>
              <h2 className="text-xl font-bold text-gray-900 mt-1">{title}</h2>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-700 flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-4 rounded-xl bg-sky-50/70 border border-sky-100 text-center">
                <span className="text-[11px] text-sky-600 block font-semibold uppercase">Total Score</span>
                <span className="text-2xl font-extrabold text-sky-700">{score} / {total}</span>
              </div>
              <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-100 text-center">
                <span className="text-[11px] text-emerald-600 block font-semibold uppercase">Correct Answers</span>
                <span className="text-2xl font-extrabold text-emerald-700">{score}</span>
              </div>
              <div className="p-4 rounded-xl bg-red-50/70 border border-red-100 text-center">
                <span className="text-[11px] text-red-600 block font-semibold uppercase">Wrong Answers</span>
                <span className="text-2xl font-extrabold text-red-700">{total - score}</span>
              </div>
              <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-100 text-center">
                <span className="text-[11px] text-amber-700 block font-semibold uppercase">Accuracy</span>
                <span className="text-2xl font-extrabold text-amber-700">{accuracy}</span>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-gray-900 text-base flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Detailed Answer & Smart Solution Review</span>
              </h4>

              {/* Sample Wrong Review Item */}
              <div className="p-4 rounded-2xl border border-red-100 bg-red-50/20 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-gray-700">Question 1: বল ও ত্বরণের সম্পর্ক কোনটি?</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-red-700">ভুল উত্তর</span>
                </div>
                <div className="space-y-1.5 text-xs">
                  <div className="p-2.5 rounded-lg border border-red-300 bg-red-50 text-red-900 flex items-center justify-between font-semibold">
                    <span>✕ আপনার উত্তর: F = m / a</span>
                    <span className="text-[10px] text-red-700">(Incorrect)</span>
                  </div>
                  <div className="p-2.5 rounded-lg border border-emerald-300 bg-emerald-50 text-emerald-900 flex items-center justify-between font-semibold">
                    <span>✓ সঠিক উত্তর: F = ma</span>
                    <span className="text-[10px] text-emerald-700">(Correct Answer)</span>
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-100 text-xs text-sky-950 space-y-1">
                  <strong className="font-bold text-sky-900 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-sky-600" />
                    স্মার্ট ব্যাখ্যা (Smart Solution):
                  </strong>
                  <p className="leading-relaxed text-sky-900">
                    নিউটনের গতির দ্বিতীয় সূত্রানুসারে, বস্তুর ভরবেগের পরিবর্তনের হার তার উপর প্রযুক্ত বলের সমানুপাতিক। অতএব, বল \( F = ma \) (যেখানে m = ভর এবং a = ত্বরণ)।
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-gray-100 bg-gray-50 flex items-center justify-between">
            <span className="text-xs text-gray-500">Result saved to your Exam History</span>
            <button
              onClick={onClose}
              className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-5 py-2 rounded-xl text-xs transition-colors cursor-pointer"
            >
              Close Result
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

