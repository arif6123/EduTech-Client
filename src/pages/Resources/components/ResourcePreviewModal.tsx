import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Download,
  AlertTriangle,
  CheckCircle2,
  FileText,
  Calendar,
  User,
  Send,
} from "lucide-react";
import { toast } from "sonner";
import type { IResource } from "../resource.types";

interface ResourcePreviewModalProps {
  resource: IResource | null;
  onClose: () => void;
  onDownload: (resource: IResource) => void;
}

export default function ResourcePreviewModal({
  resource,
  onClose,
  onDownload,
}: ResourcePreviewModalProps) {
  const [showReportBox, setShowReportBox] = useState(false);
  const [reportIssueText, setReportIssueText] = useState("");

  if (!resource) return null;

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportIssueText.trim()) {
      toast.error("Please describe the mistake or issue briefly.");
      return;
    }
    toast.success("Thank you! Our academic team will review and update this note.");
    setReportIssueText("");
    setShowReportBox(false);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Modal Header */}
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-bold bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300">
                  {resource.classLevel} • {resource.subject}
                  {resource.paper ? ` (${resource.paper})` : ""}
                </span>
                {resource.chapter && (
                  <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {resource.chapter}
                  </span>
                )}
                {resource.isVerified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Verified by Teacher
                  </span>
                )}
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {resource.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-sky-500" />
                  {resource.authorName || "EduTech Academic Team"}
                </span>
                {resource.pageCount && (
                  <span className="inline-flex items-center gap-1">
                    <FileText className="w-3.5 h-3.5" />
                    {resource.pageCount} Pages
                  </span>
                )}
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  Updated {new Date(resource.updatedAt).toLocaleDateString("en-GB")}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Embedded PDF Preview Body */}
          <div className="flex-1 bg-slate-100 dark:bg-slate-950 p-4 overflow-y-auto min-h-[380px] flex flex-col">
            <iframe
              src={resource.fileUrl}
              title={resource.title}
              className="w-full flex-1 min-h-[360px] rounded-xl border border-slate-200 dark:border-slate-800 bg-white"
            />
          </div>

          {/* Error Report Collapsible Form */}
          {showReportBox && (
            <form
              onSubmit={handleReportSubmit}
              className="p-4 bg-amber-50/90 dark:bg-amber-950/40 border-t border-amber-200 dark:border-amber-800/60 space-y-2.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4 text-amber-600" />
                  Report a typo, formula mistake, or syllabus mismatch
                </span>
                <button
                  type="button"
                  onClick={() => setShowReportBox(false)}
                  className="text-xs text-amber-700 hover:underline cursor-pointer"
                >
                  Cancel
                </button>
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={reportIssueText}
                  onChange={(e) => setReportIssueText(e.target.value)}
                  placeholder="e.g., Page 4 formula #3 has a minus sign typo..."
                  className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-amber-300 dark:border-amber-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-amber-500"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-600 hover:bg-amber-700 text-white transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Report</span>
                </button>
              </div>
            </form>
          )}

          {/* Modal Footer */}
          <div className="p-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 bg-white dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setShowReportBox((prev) => !prev)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400 cursor-pointer"
            >
              <AlertTriangle className="w-4 h-4" />
              <span>Report an error in this solution/note</span>
            </button>

            <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => onDownload(resource)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download PDF ({resource.downloadCount})</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

