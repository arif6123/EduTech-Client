import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, Calendar } from "lucide-react";
import LiveScheduledExams from "./LiveScheduledExams";
import AIPracticeGenerator from "./AIPracticeGenerator";
import ExamLeaderboard from "./ExamLeaderboard";
import LiveExamModal from "./LiveExamModal";
import SmartSolutionModal from "./SmartSolutionModal";
import CreditTopupModal from "./CreditTopupModal";

const TABS = [
  { id: "live", label: "Live & Scheduled Exams", count: 3, icon: Calendar },
  { id: "ai", label: "AI Practice Generator", icon: Sparkles },
  { id: "leaderboard", label: "Leaderboard & History", icon: Trophy },
] as const;

export default function Exams() {
  const [activeTab, setActiveTab] = useState<"live" | "ai" | "leaderboard">("live");
  const [selectedClass, setSelectedClass] = useState("all");
  const [credits, setCredits] = useState(15);

  // Modal States
  const [isExamModalOpen, setIsExamModalOpen] = useState(false);
  const [isResultModalOpen, setIsResultModalOpen] = useState(false);
  const [isCreditModalOpen, setIsCreditModalOpen] = useState(false);

  // Active Exam Details
  const [activeExam, setActiveExam] = useState({
    title: "",
    subtitle: "",
    questions: 15,
    minutes: 15,
  });

  // Result details
  const [activeResult, setActiveResult] = useState({
    title: "",
    score: 14,
    total: 15,
    accuracy: "93.3%",
  });

  const handleStartExam = (title: string, subtitle: string, questions: number, minutes: number) => {
    setActiveExam({ title, subtitle, questions, minutes });
    setIsExamModalOpen(true);
  };

  const handleFinishExam = () => {
    setIsExamModalOpen(false);
    setActiveResult({
      title: activeExam.title,
      score: 14,
      total: activeExam.questions,
      accuracy: "93.3%",
    });
    setIsResultModalOpen(true);
  };

  const handleOpenResult = (title: string, score: number, total: number, accuracy: string) => {
    setActiveResult({ title, score, total, accuracy });
    setIsResultModalOpen(true);
  };

  return (
    <div className="py-6 space-y-6">
      {/* Clean Top Header with Integrated Class Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-1">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Exams & Model Tests</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            Class 8–12 Live Competitions, AI Practice Generator & National Leaderboard
          </p>
        </div>

        {/* Compact Segmented Class Switcher */}
        <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-gray-200/80 shadow-2xs self-start lg:self-auto overflow-x-auto">
          {[
            { id: "all", label: "All" },
            { id: "8", label: "Class 8" },
            { id: "9", label: "Class 9" },
            { id: "10", label: "Class 10" },
            { id: "11", label: "Class 11" },
            { id: "12", label: "Class 12" },
          ].map((cls) => {
            const isActive = selectedClass === cls.id;
            return (
              <button
                key={cls.id}
                onClick={() => setSelectedClass(cls.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  isActive
                    ? "bg-sky-500 text-white font-bold"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                {cls.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs Navigation with Motion Gliding Underline (1:1 with Cart.tsx) */}
      <div className="border-b border-gray-200">
        <div className="flex gap-8">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 text-sm font-medium transition-colors duration-200 cursor-pointer flex items-center gap-2 ${
                  isActive ? "text-sky-600 font-semibold" : "text-gray-500 hover:text-gray-800"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {"count" in tab && Boolean(tab.count) && (
                  <span className="text-xs bg-sky-50 text-sky-600 font-bold px-2 py-0.5 rounded-full border border-sky-100">
                    {tab.count}
                  </span>
                )}

                {/* Gliding Underline with Fluid Spring Physics */}
                {isActive && (
                  <motion.div
                    layoutId="activeExamTabUnderline"
                    className="absolute bottom-0 inset-x-0 h-0.5 bg-sky-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Contents with Fluid Motion Transition */}
      <AnimatePresence mode="wait">
        {activeTab === "live" && (
          <motion.div
            key="live-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <LiveScheduledExams
              selectedClass={selectedClass}
              onStartExam={handleStartExam}
            />
          </motion.div>
        )}

        {activeTab === "ai" && (
          <motion.div
            key="ai-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <AIPracticeGenerator
              currentCredits={credits}
              onDeductCredits={(amt) => setCredits((prev) => Math.max(0, prev - amt))}
              onOpenCreditModal={() => setIsCreditModalOpen(true)}
              onStartExam={handleStartExam}
              onOpenResultModal={handleOpenResult}
            />
          </motion.div>
        )}

        {activeTab === "leaderboard" && (
          <motion.div
            key="leaderboard-tab"
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.2 }}
          >
            <ExamLeaderboard />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modals */}
      <LiveExamModal
        isOpen={isExamModalOpen}
        title={activeExam.title}
        subtitle={activeExam.subtitle}
        totalQuestions={activeExam.questions}
        durationMinutes={activeExam.minutes}
        onSubmitExam={handleFinishExam}
      />

      <SmartSolutionModal
        isOpen={isResultModalOpen}
        title={activeResult.title}
        score={activeResult.score}
        total={activeResult.total}
        accuracy={activeResult.accuracy}
        onClose={() => setIsResultModalOpen(false)}
      />

      <CreditTopupModal
        isOpen={isCreditModalOpen}
        onClose={() => setIsCreditModalOpen(false)}
        onBuyCredits={(amt) => setCredits((prev) => prev + amt)}
      />
    </div>
  );
}
