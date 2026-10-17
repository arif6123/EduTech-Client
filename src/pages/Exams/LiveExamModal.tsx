import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Timer } from "lucide-react";

interface LiveExamModalProps {
  isOpen: boolean;
  title: string;
  subtitle: string;
  totalQuestions: number;
  durationMinutes: number;
  onSubmitExam: () => void;
}

export default function LiveExamModal({
  isOpen,
  title,
  subtitle,
  totalQuestions,
  durationMinutes,
  onSubmitExam,
}: LiveExamModalProps) {
  const [currentQIndex, setCurrentQIndex] = useState(2);
  const [selectedOption, setSelectedOption] = useState<string | null>("A");
  const [timeLeft, setTimeLeft] = useState(durationMinutes * 60);

  useEffect(() => {
    if (!isOpen) return;
    setTimeLeft(durationMinutes * 60);
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isOpen, durationMinutes, onSubmitExam]);

  if (!isOpen) return null;

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, "0");
  const seconds = (timeLeft % 60).toString().padStart(2, "0");

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="bg-white w-full max-w-4xl h-[92vh] max-h-[820px] rounded-2xl shadow-2xl flex flex-col overflow-hidden border border-gray-100"
        >
          {/* Top Exam Bar */}
          <div className="px-6 py-3.5 bg-gray-50 border-b border-gray-200 flex items-center justify-between">
            <div>
              <span className="text-[11px] text-gray-500 block uppercase font-bold">{subtitle}</span>
              <h2 className="text-sm font-bold text-gray-900">{title}</h2>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
                <Timer className="w-4 h-4 text-red-600" />
                <span className="font-mono text-sm">{minutes}:{seconds}</span>
              </div>

              <button
                onClick={onSubmitExam}
                className="bg-sky-500 hover:bg-sky-600 text-white font-semibold px-4 py-1.5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                Submit Exam
              </button>
            </div>
          </div>

          {/* Main Question + Palette Grid */}
          <div className="grow-1 grid grid-cols-1 md:grid-cols-12 overflow-hidden">
            {/* Question Pane (8 cols) */}
            <div className="md:col-span-8 p-6 overflow-y-auto space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="font-bold text-sky-600 bg-sky-50 px-2.5 py-1 rounded-lg border border-sky-100">
                    Question {currentQIndex + 1} of {totalQuestions}
                  </span>
                  <span className="text-amber-700 font-semibold">Mark: 1.0 • Negative: -0.25</span>
                </div>

                <div className="text-sm font-semibold text-gray-900 leading-relaxed">
                  যদি \( \tan\theta = \frac{3}{4} \) এবং \( \theta \) সূক্ষ্মকোণ হয়, তবে \( \sec^2\theta - 1 \) এর মান কত?
                </div>

                {/* Options */}
                <div className="space-y-2.5 pt-2">
                  {[
                    { id: "A", text: "9 / 16" },
                    { id: "B", text: "16 / 9" },
                    { id: "C", text: "25 / 16" },
                    { id: "D", text: "7 / 16" },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      onClick={() => setSelectedOption(opt.id)}
                      className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition-all ${
                        selectedOption === opt.id
                          ? "border-sky-500 bg-sky-50/40"
                          : "border-gray-200 hover:border-gray-300 bg-white"
                      }`}
                    >
                      <input
                        type="radio"
                        checked={selectedOption === opt.id}
                        onChange={() => setSelectedOption(opt.id)}
                        className="text-sky-500 cursor-pointer"
                      />
                      <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-700 font-bold text-xs flex items-center justify-center">
                        {opt.id}
                      </span>
                      <span className="text-xs font-medium text-gray-800">{opt.text}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Bottom Nav Buttons */}
              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <button
                  onClick={() => setCurrentQIndex((prev) => Math.max(0, prev - 1))}
                  className="px-4 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-600 hover:bg-gray-50 cursor-pointer"
                >
                  ← Previous
                </button>
                <div className="flex gap-2">
                  <button className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 text-xs font-semibold border border-amber-200 cursor-pointer">
                    Mark for Review
                  </button>
                  <button
                    onClick={() => setCurrentQIndex((prev) => Math.min(totalQuestions - 1, prev + 1))}
                    className="px-5 py-2 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Save & Next →
                  </button>
                </div>
              </div>
            </div>

            {/* Palette Pane (4 cols) */}
            <div className="md:col-span-4 p-5 bg-gray-50 border-l border-gray-200 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-bold text-xs text-gray-800">Question Palette</span>
                <span className="text-[11px] text-gray-500">Answered: 2 / {totalQuestions}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-600">
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-500" /> Answered</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-gray-200" /> Not Visited</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-sky-500" /> Current</div>
                <div className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-amber-400" /> Review</div>
              </div>

              <div className="grid grid-cols-5 gap-2 pt-2">
                {Array.from({ length: totalQuestions }).map((_, i) => {
                  let colorClass = "bg-gray-200 text-gray-700";
                  if (i === currentQIndex) colorClass = "bg-sky-500 text-white ring-2 ring-sky-300";
                  else if (i < 2) colorClass = "bg-emerald-500 text-white";
                  else if (i === 3) colorClass = "bg-amber-400 text-gray-900";

                  return (
                    <button
                      key={i}
                      onClick={() => setCurrentQIndex(i)}
                      className={`w-8 h-8 rounded-lg text-xs font-bold flex items-center justify-center cursor-pointer ${colorClass}`}
                    >
                      {i + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

