import { BookOpen, Download, User } from "lucide-react";
import type { IBookItem } from "@/redux/features/book/book.type";

interface EBookCardProps {
  book: IBookItem;
  onRead: (book: IBookItem) => void;
  onDownload: (book: IBookItem) => void;
}

export default function EBookCard({ book, onRead, onDownload }: EBookCardProps) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs hover:shadow-md hover:border-sky-200 dark:hover:border-sky-800/70 transition-[border-color,box-shadow] duration-200 flex flex-col justify-between group">
      <div className="space-y-3">
        {/* Book Cover Image - Standard compact height */}
        <div className="relative h-48 w-full overflow-hidden rounded-xl bg-slate-50 dark:bg-slate-800/60 flex items-center justify-center p-3 border border-slate-100 dark:border-slate-800">
          <img
            src={book.image}
            alt={book.title}
            className="h-full w-auto max-w-full object-contain drop-shadow-md group-hover:scale-105 transition-transform duration-300 rounded"
            loading="lazy"
          />
          {/* E-Book Badge */}
          <div className="absolute top-2.5 right-2.5">
            <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500 text-white shadow-2xs">
              E-Book
            </span>
          </div>
        </div>

        {/* Category & Title */}
        <div className="space-y-1">
          <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {book.category || "Academic"}
          </span>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
            {book.title}
          </h3>
        </div>

        {/* Author info */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <User className="w-3.5 h-3.5 text-sky-500 shrink-0" />
          <span className="truncate">{book.author}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="pt-4 mt-3 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={() => onRead(book)}
          className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-2xs transition-colors cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Read Now</span>
        </button>

        <button
          type="button"
          onClick={() => onDownload(book)}
          className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5 text-sky-500" />
          <span>Download</span>
        </button>
      </div>
    </div>
  );
}

