import { useState } from "react";
import { Sparkles, Info, History } from "lucide-react";
import { toast } from "sonner";

interface AIPracticeGeneratorProps {
  currentCredits: number;
  onDeductCredits: (amount: number) => void;
  onOpenCreditModal: () => void;
  onStartExam: (title: string, subtitle: string, questions: number, minutes: number) => void;
  onOpenResultModal: (title: string, score: number, total: number, accuracy: string) => void;
}

export default function AIPracticeGenerator({
  currentCredits,
  onDeductCredits,
  onOpenCreditModal,
  onStartExam,
  onOpenResultModal,
}: AIPracticeGeneratorProps) {
  const [selectedClass, setSelectedClass] = useState("10");
  const [subject, setSubject] = useState("পদার্থবিজ্ঞান");
  const [chapter, setChapter] = useState("কাজ, ক্ষমতা ও শক্তি");
  const [qCount, setQCount] = useState("15");
  const [difficulty, setDifficulty] = useState("Board Standard");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentCredits < 5) {
      toast.error("Not enough credits! Please top-up to continue.");
      onOpenCreditModal();
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      onDeductCredits(5);
      setIsGenerating(false);
      onStartExam(
        `${subject}: ${chapter}`,
        `Class ${selectedClass} • AI Generated Test (${difficulty})`,
        parseInt(qCount),
        parseInt(qCount)
      );
    }, 1200);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Column: Generator Form (8 cols) */}
      <div className="lg:col-span-8 bg-white rounded-2xl border border-gray-100 p-6 shadow-sm space-y-5">
        <div className="flex items-center justify-between pb-3 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-sky-500" />
            <h3 className="font-bold text-gray-900 text-lg">AI Custom Test Generator</h3>
          </div>
          <div className="flex items-center gap-1.5 bg-amber-50 text-amber-900 px-3 py-1 rounded-full text-xs font-bold border border-amber-200">
            <span>🪙 Cost: 5 Credits / Test</span>
          </div>
        </div>

        <p className="text-xs text-gray-500 leading-relaxed">
          আপনার নির্দিষ্ট ক্লাস, বিষয় এবং অধ্যায় নির্বাচন করুন। আমাদের এডভান্সড AI সেকেন্ডের মধ্যে বোর্ড স্ট্যান্ডার্ড নতুন প্রশ্ন তৈরি করে পরীক্ষা শুরু করবে।
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1.5">১. শ্রেণি (Class) *</label>
              <select
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-sky-500 focus:bg-white cursor-pointer transition-colors"
                required
              >
                <option value="8">Class 8 (অষ্টম শ্রেণি)</option>
                <option value="9">Class 9 (নবম শ্রেণি)</option>
                <option value="10">Class 10 (দশম শ্রেণি / SSC)</option>
                <option value="11">Class 11 (একাদশ শ্রেণি / HSC 1st)</option>
                <option value="12">Class 12 (দ্বাদশ শ্রেণি / HSC 2nd)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1.5">২. বিষয় (Subject) *</label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-sky-500 focus:bg-white cursor-pointer transition-colors"
                required
              >
                <option value="পদার্থবিজ্ঞান">পদার্থবিজ্ঞান (Physics)</option>
                <option value="রসায়ন">রসায়ন (Chemistry)</option>
                <option value="সাধারণ গণিত">সাধারণ গণিত (General Math)</option>
                <option value="উচ্চতর গণিত">উচ্চতর গণিত (Higher Math)</option>
                <option value="জীববিজ্ঞান">জীববিজ্ঞান (Biology)</option>
                <option value="ইংরেজি">ইংরেজি (English Grammar)</option>
                <option value="আইসিটি">তথ্য ও যোগাযোগ প্রযুক্তি (ICT)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-gray-700 mb-1.5">৩. অধ্যায় বা টপিক (Chapter / Topic) *</label>
            <input
              type="text"
              value={chapter}
              onChange={(e) => setChapter(e.target.value)}
              placeholder="যেমন: কাজ, শক্তি ও ক্ষমতা অথবা বহুপদী ও বহুপদী সমীকরণ"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-sky-500 focus:bg-white transition-colors"
              required
            />
            <span className="text-[11px] text-gray-400 mt-1 block">বাংলা বা ইংরেজিতে অধ্যায়ের নাম লিখুন।</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-gray-700 mb-1.5">৪. প্রশ্নের সংখ্যা ও সময় *</label>
              <select
                value={qCount}
                onChange={(e) => setQCount(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-sky-500 focus:bg-white cursor-pointer transition-colors"
              >
                <option value="10">১০টি প্রশ্ন • ১০ মিনিট</option>
                <option value="15">১৫টি প্রশ্ন • ১৫ মিনিট (স্ট্যান্ডার্ড)</option>
                <option value="20">২০টি প্রশ্ন • ২০ মিনিট</option>
                <option value="25">২৫টি প্রশ্ন • ২৫ মিনিট</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-gray-700 mb-1.5">৫. প্রশ্নপত্রের মান (Difficulty) *</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-sky-500 focus:bg-white cursor-pointer transition-colors"
              >
                <option value="Board Standard">বোর্ড স্ট্যান্ডার্ড (Board Exam Level)</option>
                <option value="Easy">সহজ (মৌলিক ধারণা ঝালাই)</option>
                <option value="Hard">অ্যাডভান্সড (মেধা যাচাই ও এডমিশন)</option>
              </select>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-sky-50/80 border border-sky-200/70 text-sky-900 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Info className="w-4 h-4 text-sky-600 shrink-0" />
              <span>
                Your Current Wallet: <strong className="font-bold text-sky-950">{currentCredits} Credits</strong>
              </span>
            </div>
            <span className="text-xs font-bold text-sky-700">-5 🪙 Deducted</span>
          </div>

          <button
            type="submit"
            disabled={isGenerating}
            className="w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold py-3.5 rounded-xl shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 text-sm cursor-pointer transition-all"
          >
            <Sparkles className="w-4 h-4" />
            <span>{isGenerating ? "Generating with AI..." : "Generate AI Practice Exam (5 🪙)"}</span>
          </button>
        </form>
      </div>

      {/* Right Column: Wallet & Recent AI Practice Tests (4 cols) */}
      <div className="lg:col-span-4 space-y-6">
        <div className="bg-gradient-to-br from-amber-500 to-amber-600 text-white rounded-2xl p-6 shadow-sm relative overflow-hidden">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs uppercase font-bold tracking-wider text-amber-100">AI Exam Credits</span>
            <span className="text-2xl">🪙</span>
          </div>
          <div className="mb-4">
            <span className="text-3xl font-extrabold">{currentCredits}</span>
            <span className="text-sm text-amber-100 ml-1">Credits Remaining</span>
          </div>
          <p className="text-xs text-amber-100 mb-4 leading-relaxed">
            প্রতিটি AI টেস্টের জন্য ৫ ক্রেডিট প্রয়োজন। আরও ক্রেডিট নিয়ে যেকোনো সময় আনলিমিটেড প্র্যাকটিস করুন।
          </p>
          <button
            onClick={onOpenCreditModal}
            className="w-full bg-white hover:bg-gray-50 text-amber-900 font-bold py-2.5 rounded-xl text-xs transition-colors shadow-sm cursor-pointer"
          >
            Top-up Credits (বিকাশ / নগদ)
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
          <h4 className="font-bold text-gray-900 text-base mb-3 flex items-center gap-2">
            <History className="w-4 h-4 text-gray-600" />
            <span>Recent AI Practice Sets</span>
          </h4>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex justify-between font-bold text-gray-900 mb-1">
                <span>পদার্থবিজ্ঞান • বলবিদ্যা</span>
                <span className="text-emerald-600 font-extrabold">13 / 15</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-500">
                <span>Class 10 • 15 Mins</span>
                <button
                  onClick={() => onOpenResultModal("পদার্থবিজ্ঞান • বলবিদ্যা", 13, 15, "86.6%")}
                  className="text-sky-600 font-semibold hover:underline cursor-pointer"
                >
                  View Solutions →
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
              <div className="flex justify-between font-bold text-gray-900 mb-1">
                <span>রসায়ন • পর্যায় সারণি</span>
                <span className="text-emerald-600 font-extrabold">9 / 10</span>
              </div>
              <div className="flex justify-between text-[11px] text-gray-500">
                <span>Class 10 • 10 Mins</span>
                <button
                  onClick={() => onOpenResultModal("রসায়ন • পর্যায় সারণি", 9, 10, "90.0%")}
                  className="text-sky-600 font-semibold hover:underline cursor-pointer"
                >
                  View Solutions →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

