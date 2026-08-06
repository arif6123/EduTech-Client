import { useState, useRef } from "react";
import { useParams, Link } from "react-router";
import { Eye, ThumbsUp, ThumbsDown, MessageSquare, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";
import { INITIAL_FORUM_QUESTIONS } from "./forum.constants";
import TiptapEditor from "@/components/ui/tiptap-editor";
import ForumAnswerCard from "./components/ForumAnswerCard";
import type { ForumAnswer } from "./forum.types";

export default function ForumDetails() {
  const { id } = useParams<{ id: string }>();
  const editorRef = useRef<HTMLDivElement>(null);

  // Retrieve matching question or fallback to first question
  const question =
    INITIAL_FORUM_QUESTIONS.find((q) => q.id === id) || INITIAL_FORUM_QUESTIONS[0];

  const { data: userData } = useUserInfoQuery(undefined);
  const currentUserName = userData?.data?.user?.name || "Student";
  const currentUserInitial =
    currentUserName
      .split(/\s+/)
      .slice(0, 2)
      .map((p: string) => p.charAt(0).toUpperCase())
      .join("") || "S";

  // Question vote state
  const [questionScore, setQuestionScore] = useState(2);
  const [questionUserVote, setQuestionUserVote] = useState<1 | -1 | 0>(1);

  // New answer input state
  const [answerContent, setAnswerContent] = useState("");

  // Answers list state
  const [answers, setAnswers] = useState<ForumAnswer[]>([]);

  // Toggle question upvote/downvote
  const handleQuestionVote = (direction: 1 | -1) => {
    if (questionUserVote === direction) {
      setQuestionScore((s) => s - direction);
      setQuestionUserVote(0);
    } else {
      setQuestionScore((s) => s - questionUserVote + direction);
      setQuestionUserVote(direction);
    }
  };

  // Smooth scroll to the answer editor
  const handleScrollToEditor = () => {
    editorRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // Submit and append newly written answer
  const handlePostAnswer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!answerContent.trim()) return;

    const newAnswer: ForumAnswer = {
      id: `ans-${Date.now()}`,
      questionId: question.id,
      authorName: currentUserName,
      authorInitial: currentUserInitial,
      createdAt: "Just now",
      createdAtTimestamp: Date.now(),
      content: answerContent,
      score: 0,
    };

    setAnswers((prev) => [...prev, newAnswer]);
    setAnswerContent("");
  };

  return (
    <main className="min-h-screen py-8 md:py-10">
      <div className="mx-auto max-w-[1256px] px-4 md:px-6">
        {/* Back navigation */}
        <Link
          to="/forum"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-sky-600 dark:text-slate-400 dark:hover:text-sky-400 transition-colors mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Discussions</span>
        </Link>

        {/* Main Question Article */}
        <article className="space-y-4">
          {/* Question Title */}
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
            {question.title}
          </h1>

          {/* Views count */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Eye className="h-4 w-4 text-slate-400" />
            <span>Viewed 12 times</span>
          </div>

          {/* Author information */}
          <div className="flex items-center gap-3 pt-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-sm font-bold text-amber-700 ring-2 ring-white dark:bg-amber-950 dark:text-amber-300 dark:ring-slate-900 overflow-hidden">
              <span className="font-bold">M</span>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Mohsin
              </h3>
              <p className="text-xs text-slate-400">2 years ago</p>
            </div>
          </div>

          {/* Question Body */}
          <div className="pt-2 text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 space-y-3 font-normal">
            <p>
              I'm currently reviewing foundational math topics like algebra, geometry, and fractions. While textbooks are helpful, I'm looking for interactive websites or videos that explain these concepts clearly.
            </p>
            <p>
              What are some reliable platforms or tools you've used to strengthen your math understanding?
            </p>
          </div>

          {/* Interaction action buttons */}
          <div className="flex items-center gap-3 pt-3">
            {/* Thumbs up */}
            <button
              type="button"
              onClick={() => handleQuestionVote(1)}
              aria-label="Upvote question"
              className="flex items-center gap-1.5 rounded-lg border border-slate-200/80 bg-white px-3 py-1.5 text-xs font-bold text-sky-600 shadow-2xs hover:bg-sky-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-sky-950/60 transition-colors cursor-pointer"
            >
              <ThumbsUp
                className={`h-4 w-4 ${questionUserVote === 1 ? "fill-sky-500 text-sky-500" : "text-slate-400"}`}
              />
              <span>{questionScore}</span>
            </button>

            {/* Thumbs down */}
            <button
              type="button"
              onClick={() => handleQuestionVote(-1)}
              aria-label="Downvote question"
              className="flex items-center justify-center rounded-lg border border-slate-200/80 bg-white p-2 text-slate-400 hover:text-slate-600 shadow-2xs dark:border-slate-800 dark:bg-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <ThumbsDown className="h-4 w-4" />
            </button>

            {/* Add answer pill button */}
            <button
              type="button"
              onClick={handleScrollToEditor}
              className="flex items-center gap-1.5 rounded-lg bg-sky-100 hover:bg-sky-200 dark:bg-sky-950/60 dark:hover:bg-sky-900/60 text-sky-700 dark:text-sky-300 px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              <span>Add Answer</span>
            </button>
          </div>
        </article>

        {/* Section Divider */}
        <hr className="my-8 border-slate-200 dark:border-slate-800" />

        {/* Community Answers List */}
        {answers.length > 0 && (
          <section className="mb-10 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {answers.length} {answers.length === 1 ? "Answer" : "Answers"}
            </h2>
            <div className="space-y-4">
              <AnimatePresence mode="popLayout">
                {answers.map((ans) => (
                  <motion.div
                    key={ans.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ForumAnswerCard answer={ans} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* Write Your Answer Section */}
        <section ref={editorRef} className="space-y-4">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">
            Write Your Answer
          </h2>

          <form onSubmit={handlePostAnswer} className="space-y-4">
            {/* Reusable Tiptap Rich Editor with forum variant */}
            <TiptapEditor
              variant="forum"
              content={answerContent}
              onChange={setAnswerContent}
              placeholder="Write your answer..."
              minHeight="min-h-[160px]"
            />

            {/* Post button */}
            <button
              type="submit"
              disabled={!answerContent.trim()}
              className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-sky-500 px-6 py-2.5 text-sm font-semibold text-white shadow-sm shadow-sky-500/20 transition-all hover:bg-sky-600 disabled:cursor-not-allowed disabled:opacity-50 active:scale-95"
            >
              Post Your Answer
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
