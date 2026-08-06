import { useState } from "react";
import { ThumbsUp, ThumbsDown } from "lucide-react";
import type { ForumAnswer } from "../forum.types";

interface ForumAnswerCardProps {
  answer: ForumAnswer;
}

export default function ForumAnswerCard({ answer }: ForumAnswerCardProps) {
  const [score, setScore] = useState(answer.score);
  const [userVote, setUserVote] = useState<1 | -1 | 0>(0);

  // Handle upvoting and downvoting with toggle capability
  const handleVote = (direction: 1 | -1) => {
    if (userVote === direction) {
      setScore((s) => s - direction);
      setUserVote(0);
    } else {
      setScore((s) => s - userVote + direction);
      setUserVote(direction);
    }
  };

  return (
    <article className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-2xs transition-colors dark:border-slate-800 dark:bg-slate-900 sm:p-6">
      {/* Author and meta info */}
      <div className="flex items-center gap-3">
        {answer.authorAvatar ? (
          <img
            src={answer.authorAvatar}
            alt={answer.authorName}
            className="h-9 w-9 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700"
          />
        ) : (
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-sky-100 text-xs font-bold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
            {answer.authorInitial}
          </div>
        )}
        <div>
          <h4 className="text-sm font-bold text-slate-800 dark:text-slate-100">
            {answer.authorName}
          </h4>
          <span className="text-xs text-slate-400">{answer.createdAt}</span>
        </div>
      </div>

      {/* Answer content supporting rich text HTML */}
      <div
        className="prose-editor mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 space-y-2"
        dangerouslySetInnerHTML={{ __html: answer.content }}
      />

      {/* Vote actions */}
      <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800">
        <button
          type="button"
          onClick={() => handleVote(1)}
          aria-label="Upvote answer"
          className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors cursor-pointer ${
            userVote === 1
              ? "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400"
              : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          }`}
        >
          <ThumbsUp className={`h-3.5 w-3.5 ${userVote === 1 ? "fill-sky-500 text-sky-500" : ""}`} />
          <span>{score}</span>
        </button>

        <button
          type="button"
          onClick={() => handleVote(-1)}
          aria-label="Downvote answer"
          className={`rounded-lg p-1 text-xs transition-colors cursor-pointer ${
            userVote === -1
              ? "bg-rose-50 text-rose-600 dark:bg-rose-950/60 dark:text-rose-400"
              : "text-slate-400 hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-800"
          }`}
        >
          <ThumbsDown className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
