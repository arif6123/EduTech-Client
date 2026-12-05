import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Sparkles,
  History,
  Loader2,
  FileQuestion,
  Coins,
  BookOpen,
  ArrowRight,
  Plus,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGenerateAiMcqMutation,
  useGetAiProvidersQuery,
  useGetExamHistoryQuery,
} from "@/redux/features/exam/exam.api";
import type {
  AiModelStatus,
  AiProvider,
  IGeneratedMcqSet,
} from "@/redux/features/exam/exam.types";
import {
  useGetCurriculumChaptersQuery,
  useGetCurriculumClassesQuery,
  useGetCurriculumSubjectsQuery,
  useValidateCurriculumTopicMutation,
} from "@/redux/features/curriculum/curriculum.api";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";

const MODEL_STATUS_STYLES: Record<AiModelStatus, string> = {
  RECOMMENDED: "text-emerald-600 dark:text-emerald-400",
  FAST: "text-sky-600 dark:text-sky-400",
  BALANCED: "text-indigo-600 dark:text-indigo-400",
  ADVANCED: "text-violet-600 dark:text-violet-400",
  FALLBACK: "text-slate-500 dark:text-slate-400",
  AUTO: "text-amber-600 dark:text-amber-400",
};

const formatModelStatus = (status: AiModelStatus) =>
  status.charAt(0) + status.slice(1).toLowerCase();

// Standard approved 3-layer decorative corner wave ornament
function CardCornerWave({ accentClass }: { accentClass: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 132 72"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -right-px -bottom-px z-0 h-[72px] w-[132px] fill-current ${accentClass}`}
    >
      <path
        className="opacity-[0.06]"
        d="M132 0V72H0C20 60 29 39 54 32C78 25 94 13 132 0Z"
      />
      <path
        className="opacity-10"
        d="M132 24V72H18C38 63 48 48 70 44C94 40 107 31 132 24Z"
      />
      <path
        className="opacity-[0.16]"
        d="M132 44V72H43C63 66 74 57 94 55C111 53 121 48 132 44Z"
      />
    </svg>
  );
}

interface AIPracticeGeneratorProps {
  currentCredits: number;
  onDeductCredits: (amount: number) => void;
  onOpenCreditModal: () => void;
  onStartExam: (mcqSet: IGeneratedMcqSet) => void;
  onOpenResultModal: (setId: string) => void;
}

export default function AIPracticeGenerator({
  currentCredits,
  onOpenCreditModal,
  onStartExam,
  onOpenResultModal,
}: AIPracticeGeneratorProps) {
  const [selectedClass, setSelectedClass] = useState("");
  const [subject, setSubject] = useState("");
  const [chapterCode, setChapterCode] = useState("");
  const [topic, setTopic] = useState("");
  const [provider, setProvider] = useState<AiProvider>("AUTO");
  const [selectedModel, setSelectedModel] = useState("");

  const { data: classesResponse, isLoading: isLoadingClasses } =
    useGetCurriculumClassesQuery();
  const { data: subjectsResponse, isLoading: isLoadingSubjects } =
    useGetCurriculumSubjectsQuery(Number(selectedClass), {
      skip: !selectedClass,
    });
  const { data: chaptersResponse, isLoading: isLoadingChapters } =
    useGetCurriculumChaptersQuery(
      { classLevel: Number(selectedClass), subject },
      { skip: !selectedClass || !subject }
    );
  const [validateTopic, { isLoading: isValidatingTopic }] =
    useValidateCurriculumTopicMutation();
  const { data: providersResponse, isLoading: isLoadingProviders } =
    useGetAiProvidersQuery();

  const classes = classesResponse?.data ?? [];
  const subjects = subjectsResponse?.data ?? [];
  const chapters = chaptersResponse?.data ?? [];
  const providers = providersResponse?.data ?? [];
  const selectedProvider = providers.find((item) => item.id === provider);
  const providerModels = selectedProvider?.models ?? [];
  const selectedModelData = providerModels.find(
    (model) => model.id === selectedModel
  );
  const selectedChapter = chapters.find(
    (chapterItem) => chapterItem.chapterCode === chapterCode
  );

  const [generateAiMcq, { isLoading: isGenerating }] = useGenerateAiMcqMutation();
  const { data: recentHistoryResponse } = useGetExamHistoryQuery({
    type: "AI_GENERATED",
  });

  const recentAiExams = recentHistoryResponse?.data?.slice(0, 4) ?? [];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!selectedClass || !subject || !chapterCode || !selectedChapter) {
      toast.error("Please select a curriculum class, subject and chapter");
      return;
    }

    const requestedTopic = topic.trim() || selectedChapter.chapterTitleBn || selectedChapter.chapterTitle;

    // Fixed 10 credits check
    if (currentCredits < 10) {
      toast.error("Not enough credits! Generating AI MCQ exam requires 10 credits. Please top-up to continue.");
      onOpenCreditModal();
      return;
    }

    try {
      const validationResponse = await validateTopic({
        classLevel: Number(selectedClass),
        subject,
        chapterCode,
        topic: requestedTopic,
      }).unwrap();

      if (!validationResponse.data.isValid) {
        toast.error("This topic is outside the selected curriculum chapter.");
        return;
      }

      const response = await generateAiMcq({
        title: `${subject}: ${selectedChapter.chapterTitle}`,
        classLevel: parseInt(selectedClass, 10),
        subject,
        chapterCode,
        topic: requestedTopic,
        count: 20, // Permanently fixed to 20 questions
        modelMode: "AUTO",
        provider,
        ...(selectedModel ? { model: selectedModel } : {}),
      }).unwrap();

      toast.success(
        response.data.fallbackUsed
          ? `Generated with ${response.data.actualProvider} · ${response.data.actualModel} using automatic fallback.`
          : `Generated with ${response.data.actualProvider || "AI"} · ${response.data.actualModel || "automatic model"}.`
      );
      onStartExam(response.data);
    } catch (err: any) {
      if (err?.status === 402 || err?.data?.message?.includes("credit") || currentCredits < 10) {
        toast.error("Insufficient credits! Please top-up to generate this exam.");
        onOpenCreditModal();
      } else {
        toast.error(err?.data?.message || "Failed to generate AI MCQ set. Please try again.");
      }
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* ============================================================ */}
      {/* LEFT COLUMN: MODERN GENERATOR FORM (8 cols) */}
      {/* ============================================================ */}
      <div className="lg:col-span-8 relative overflow-hidden bg-white dark:bg-[#121c38] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 sm:p-7 shadow-xs dark:shadow-xl space-y-6 transition-colors">
        {/* Header with Icon & Badge */}
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200/80 dark:border-sky-800/80 flex items-center justify-center text-sky-500 dark:text-sky-400 shrink-0 shadow-2xs">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 dark:text-white text-base sm:text-lg tracking-tight">
                AI Custom Test Generator
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Instant 20-question practice test tailored to your syllabus
              </p>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300 border border-sky-200/80 dark:border-sky-800/60 shadow-2xs">
            <Coins className="w-3.5 h-3.5 text-sky-500" />
            <span>10 Credits / Exam</span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-5 text-xs">
          {/* Class Level & Subject Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Class Level <span className="text-sky-500">*</span>
              </label>
              <select
                value={selectedClass}
                onChange={(e) => {
                  setSelectedClass(e.target.value);
                  setSubject("");
                  setChapterCode("");
                  setTopic("");
                }}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#182649] text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 cursor-pointer transition-all"
                required
              >
                <option value="">{isLoadingClasses ? "Loading classes..." : "Select class"}</option>
                {classes.map((classLevel) => (
                  <option key={classLevel} value={classLevel}>
                    Class {classLevel}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                Subject <span className="text-sky-500">*</span>
              </label>
              <select
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  setChapterCode("");
                  setTopic("");
                }}
                disabled={!selectedClass || isLoadingSubjects}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#182649] text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 cursor-pointer transition-all"
                required
              >
                <option value="">
                  {isLoadingSubjects ? "Loading subjects..." : "Select subject"}
                </option>
                {subjects.map((subjectName) => (
                  <option key={subjectName} value={subjectName}>
                    {subjectName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Curriculum Chapter */}
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Curriculum Chapter <span className="text-sky-500">*</span>
            </label>
            <select
              value={chapterCode}
              onChange={(e) => {
                setChapterCode(e.target.value);
                setTopic("");
              }}
              disabled={!subject || isLoadingChapters}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#182649] text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 cursor-pointer transition-all disabled:cursor-not-allowed disabled:opacity-60"
              required
            >
              <option value="">
                {isLoadingChapters ? "Loading chapters..." : "Select chapter"}
              </option>
              {chapters.map((chapterItem) => (
                <option key={chapterItem.chapterCode} value={chapterItem.chapterCode}>
                  {chapterItem.chapterTitleBn
                    ? `${chapterItem.chapterTitleBn} — ${chapterItem.chapterTitle}`
                    : chapterItem.chapterTitle}
                </option>
              ))}
            </select>
          </div>

          {/* Optional Topic */}
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Topic inside this chapter <span className="text-slate-400">(Optional)</span>
             </label>
            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              disabled={!chapterCode}
              placeholder="e.g. বেগ ও ত্বরণ"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50/70 dark:bg-[#182649] text-slate-900 dark:text-white text-xs outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all placeholder:text-slate-400"
            />
            <span className="text-[11px] text-slate-400 mt-1 block">
              Leave empty to generate questions from the selected chapter.
            </span>
          </div>

          {/* Dependent AI provider and model selectors */}
          <div>
            <div className="mb-1.5 flex flex-wrap items-end justify-between gap-1.5">
              <label className="block font-semibold text-slate-700 dark:text-slate-300">
                AI Provider & Model
              </label>
              <span className="text-[10px] text-slate-400">
                Only server-configured free or free-quota options appear.
              </span>
            </div>

            <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-700/80 dark:bg-[#182649]">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Provider
                  </label>
                  <select
                    value={provider}
                    onChange={(event) => {
                      const nextProvider = event.target.value as AiProvider;
                      const nextProviderData = providers.find(
                        (item) => item.id === nextProvider
                      );

                      setProvider(nextProvider);
                      setSelectedModel(
                        nextProvider === "AUTO"
                          ? ""
                          : nextProviderData?.models[0]?.id ?? ""
                      );
                    }}
                    disabled={isLoadingProviders}
                    className="w-full cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900 outline-none transition-all focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                  >
                    <option value="AUTO">
                      {isLoadingProviders
                        ? "Loading providers..."
                        : "Auto · Recommended fallback"}
                    </option>
                    {providers.map((providerItem) => (
                      <option key={providerItem.id} value={providerItem.id}>
                        {providerItem.label}
                      </option>
                    ))}
                  </select>
                </div>

                <motion.div
                  key={provider}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.18 }}
                >
                  <label className="mb-1.5 block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Model
                  </label>
                  {provider === "AUTO" || providerModels.length === 0 ? (
                    <div className="flex min-h-10 w-full items-center rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-xs font-semibold text-slate-500 opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
                      Automatic free model
                    </div>
                  ) : (
                    <Select value={selectedModel} onValueChange={setSelectedModel}>
                      <SelectTrigger className="h-10 cursor-pointer rounded-lg border-slate-200 bg-white px-3 text-xs font-semibold text-slate-900 focus-visible:border-sky-500 focus-visible:ring-sky-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white">
                        {selectedModelData ? (
                          <span className="flex min-w-0 items-center gap-2">
                            <span className="truncate">{selectedModelData.label}</span>
                            <span className={`ml-2 shrink-0 text-[10px] font-bold ${MODEL_STATUS_STYLES[selectedModelData.status]}`}>
                              {formatModelStatus(selectedModelData.status)}
                            </span>
                          </span>
                        ) : (
                          <span className="text-slate-400">Select model</span>
                        )}
                      </SelectTrigger>
                      <SelectContent>
                        {providerModels.map((model) => (
                          <SelectItem key={model.id} value={model.id}>
                            <span className="flex items-center gap-2">
                              <span>{model.label}</span>
                              <span className={`ml-2 text-[10px] font-bold ${MODEL_STATUS_STYLES[model.status]}`}>
                                {formatModelStatus(model.status)}
                              </span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                </motion.div>
              </div>

              <div className="mt-2 min-h-5">
                <p className="text-[10px] leading-relaxed text-slate-400 dark:text-slate-500">
                  {provider === "AUTO"
                    ? "The backend selects an available provider and safely falls back during temporary outages."
                    : selectedModelData?.description ||
                      selectedProvider?.description ||
                      "Select a configured provider to view its available models."}
                </p>
              </div>
            </div>
          </div>

          {/* Clean Inline Exam Spec Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-[#15203d]/80 border border-slate-200/80 dark:border-slate-800 text-xs">
            <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
              <BookOpen className="w-4 h-4 text-sky-500" />
              <span>
                Standard Exam: <strong>20 Questions (Fixed)</strong>
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-slate-500 dark:text-slate-400">
              <Coins className="w-3.5 h-3.5 text-amber-500" />
              <span>
                Cost: <strong className="text-slate-900 dark:text-white">10 Credits</strong>
              </span>
            </div>
          </div>

          {/* Action Button */}
          <button
            type="submit"
            disabled={
              isGenerating ||
              isValidatingTopic ||
              !selectedClass ||
              !subject ||
              !chapterCode
            }
            className="w-full py-3.5 rounded-xl font-bold text-sm bg-sky-500 active:scale-[0.99] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {isGenerating || isValidatingTopic ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>
                  {isValidatingTopic
                    ? "Checking curriculum topic..."
                    : "Synthesizing 20 Questions with AI..."}
                </span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate AI Practice Exam</span>
              </>
            )}
          </button>
        </form>

        {/* Decorative corner wave */}
        <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
      </div>

      {/* ============================================================ */}
      {/* RIGHT COLUMN: WALLET & RECENT AI TESTS (4 cols) */}
      {/* ============================================================ */}
      <div className="lg:col-span-4 space-y-5">
        {/* Modern Live Wallet Card */}
        <div className="relative overflow-hidden bg-white dark:bg-[#121c38] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 shadow-xs dark:shadow-xl transition-colors">
          <div className="relative z-10 flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
              AI Exam Wallet
            </span>
            <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/60 border border-amber-200/70 dark:border-amber-800/60 flex items-center justify-center text-amber-500">
              <Coins className="w-4 h-4" />
            </div>
          </div>

          <div className="relative z-10 my-4">
            <div className="flex items-baseline gap-1.5">
              <span className="text-4xl font-black text-slate-900 dark:text-white tracking-tight">
                {currentCredits}
              </span>
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">
                Credits Remaining
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mt-2">
              Each AI test deducts 10 credits. Incomplete or interrupted sessions are automatically refunded.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCreditModal}
            className="relative z-10 w-full py-2.5 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white dark:bg-white dark:hover:bg-slate-100 dark:text-slate-900 shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Top-up Credits</span>
          </button>

          {/* Decorative corner wave */}
          <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
        </div>

        {/* Recent AI Practice Tests Card */}
        <div className="bg-white dark:bg-[#121c38] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs dark:shadow-xl space-y-3 transition-colors">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800/80">
            <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm flex items-center gap-2">
              <History className="w-4 h-4 text-sky-500" />
              <span>Recent AI Practice Sets</span>
            </h4>
            <Link
              to="/exams/perticipated"
              className="text-[11px] font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              View All
            </Link>
          </div>

          {recentAiExams.length > 0 ? (
            <div className="space-y-2.5 text-xs">
              {recentAiExams.map((item) => (
                <div
                  key={item.attemptId || item.setId}
                  onClick={() => onOpenResultModal(item.setId)}
                  className="p-3 rounded-xl bg-slate-50/70 hover:bg-slate-100 dark:bg-[#182649] dark:hover:bg-[#1f315c] border border-slate-200/60 dark:border-slate-700/60 transition-all flex items-center justify-between group cursor-pointer"
                >
                  <div className="space-y-0.5 truncate pr-2">
                    <p className="font-bold text-slate-900 dark:text-white truncate group-hover:text-sky-500 transition-colors">
                      {item.title}
                    </p>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">
                      Class {item.classLevel} • {item.subject}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-md font-bold text-xs bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/70 dark:border-emerald-800/60">
                      {item.score} / {item.totalScore}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-500 group-hover:translate-x-0.5 transition-all" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-6 text-center text-slate-400 text-xs space-y-1">
              <FileQuestion className="w-7 h-7 mx-auto text-slate-300 dark:text-slate-700 mb-1" />
              <p>No recent AI practice tests yet.</p>
              <p className="text-[11px] text-slate-400">Synthesize your first test on the left!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
