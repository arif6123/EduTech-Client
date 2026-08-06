import { ArrowDown, ArrowUp, Eye, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import { motion } from "motion/react";
import type { ForumQuestion } from "../forum.types";

interface ForumQuestionCardProps {
  question: ForumQuestion;
  index: number;
  onVote: (questionId: string, delta: number) => void;
}

const avatarColors = [
  "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300",
  "bg-indigo-100 text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300",
  "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300",
  "bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300",
];

export default function ForumQuestionCard({
  question,
  index,
  onVote,
}: ForumQuestionCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.22, delay: Math.min(index * 0.035, 0.14) }}
      className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-[border-color,box-shadow] hover:border-sky-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-900 sm:p-6"
    >
      {/* Question title and tags */}
      <div className="flex items-start justify-between gap-4">
        <h2 className="min-w-0 text-lg font-bold leading-snug text-sky-600 dark:text-sky-400 sm:text-xl">
          <Link
            to={`/forum/${question.id}`}
            className="hover:underline hover:text-sky-700 dark:hover:text-sky-300 transition-colors"
          >
            {question.title}
          </Link>
        </h2>
        <div className="hidden shrink-0 flex-wrap justify-end gap-1.5 sm:flex">
          {question.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-lg bg-violet-50 px-2 py-1 text-[10px] font-bold text-violet-600 dark:bg-violet-950/60 dark:text-violet-300"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Author details */}
      <div className="mt-4 flex items-center gap-3">
        <span
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-extrabold ${avatarColors[index % avatarColors.length]}`}
          aria-hidden="true"
        >
          {question.authorInitial}
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            {question.authorName}
          </p>
          <p className="text-xs text-slate-400">{question.createdAt}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5 sm:hidden">
        {question.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-lg bg-violet-50 px-2 py-1 text-[10px] font-bold text-violet-600 dark:bg-violet-950/60 dark:text-violet-300"
          >
            {tag}
          </span>
        ))}
      </div>

      <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
        {question.description}
      </p>

      {/* Voting and engagement */}
      <footer className="mt-5 flex items-center justify-between gap-4 border-t border-slate-100 pt-4 dark:border-slate-800">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onVote(question.id, 1)}
            aria-label={`Upvote ${question.title}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30 dark:text-slate-400 dark:hover:bg-sky-950/60 dark:hover:text-sky-400"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
          <span className="min-w-7 text-center text-xs font-bold text-slate-700 dark:text-slate-200">
            {question.score}
          </span>
          <button
            type="button"
            onClick={() => onVote(question.id, -1)}
            aria-label={`Downvote ${question.title}`}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-rose-50 hover:text-rose-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500/30 dark:text-slate-400 dark:hover:bg-rose-950/60 dark:hover:text-rose-400"
          >
            <ArrowDown className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1.5" title="Replies">
            <MessageCircle className="h-4 w-4" />
            {question.repliesCount}
          </span>
          <span className="flex items-center gap-1.5" title="Views">
            <Eye className="h-4 w-4" />
            {question.viewsCount}
          </span>
        </div>
      </footer>
    </motion.article>
  );
}
