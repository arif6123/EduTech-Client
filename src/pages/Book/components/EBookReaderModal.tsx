import { X, BookOpen, Download, ExternalLink } from "lucide-react";
import type { IBookItem } from "@/redux/features/book/book.type";

interface EBookReaderModalProps {
  book: IBookItem | null;
  onClose: () => void;
  onDownload: (book: IBookItem) => void;
}

export default function EBookReaderModal({
  book,
  onClose,
  onDownload,
}: EBookReaderModalProps) {
  if (!book) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white line-clamp-1">
                {book.title}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                By {book.author} • {book.category} E-Book
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onDownload(book)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Reader Document Viewport */}
        <div className="flex-1 overflow-y-auto p-6 bg-slate-50 dark:bg-slate-950/50 flex flex-col items-center justify-center min-h-[420px] text-center space-y-4">
          <div className="max-w-md space-y-3 bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <img
              src={book.image}
              alt={book.title}
              className="w-32 h-44 object-cover mx-auto rounded-lg shadow-md"
            />
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {book.title}
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Interactive E-Book viewer ready. You can read online with EduTech reader or download the offline copy.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
              <a
                href={book.image}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 text-white hover:bg-sky-600 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Open in Fullscreen Viewer</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

