import { motion, AnimatePresence } from "motion/react";
import {
  X,
  Calendar,
  Clock,
  Link as LinkIcon,
  Users,
  ExternalLink,
  BookOpen,
  Check,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export interface ICalendarExamEvent {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  date: string;
  formattedDate: string;
  startTime: string;
  endTime: string;
  isLive?: boolean;
  meetingUrl?: string;
  totalQuestions: number;
  durationMinutes: number;
  registeredStudentsCount: number;
  syllabus: string;
  colorScheme: {
    bg: string;
    border: string;
    text: string;
    badge: string;
  };
}

interface ExamEventModalProps {
  isOpen: boolean;
  event: ICalendarExamEvent | null;
  onClose: () => void;
  onEnterExam: (event: ICalendarExamEvent) => void;
}

export default function ExamEventModal({
  isOpen,
  event,
  onClose,
  onEnterExam,
}: ExamEventModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !event) return null;

  const handleCopyLink = () => {
    const url = event.meetingUrl || window.location.href;
    navigator.clipboard.writeText(url);
    setCopied(true);
    toast.success("Exam link copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 8 }}
          transition={{ duration: 0.18 }}
          className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl p-6 space-y-5 overflow-hidden"
        >
          {/* Top Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                {event.isLive ? "Live Exam Session" : "Scheduled Exam"}
              </h2>
              {event.isLive && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-500 text-white animate-pulse">
                  <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                  Live
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Exam Title & Subject */}
          <div className="space-y-1">
            <span className="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border border-sky-100 dark:border-sky-900/50">
              {event.classLevel} • {event.subject}
            </span>
            <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug pt-1">
              {event.title}
            </h3>
          </div>

          {/* Details List (Date, Time, Link, Participants) */}
          <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
              <span>{event.formattedDate}</span>
            </div>

            <div className="flex items-center gap-2.5">
              <Clock className="w-4 h-4 text-slate-400 shrink-0" />
              <span>
                {event.startTime} - {event.endTime} ({event.durationMinutes} mins • {event.totalQuestions} MCQs)
              </span>
            </div>

            {event.meetingUrl && (
              <div className="flex items-center gap-2.5">
                <LinkIcon className="w-4 h-4 text-slate-400 shrink-0" />
                <a
                  href={event.meetingUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-sky-600 dark:text-sky-400 hover:underline truncate max-w-[280px]"
                >
                  {event.meetingUrl}
                </a>
              </div>
            )}

            <div className="flex items-center gap-2.5 pt-1">
              <Users className="w-4 h-4 text-slate-400 shrink-0" />
              <div className="flex items-center -space-x-1.5 overflow-hidden">
                <span className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-900 bg-sky-400 text-white text-[10px] font-bold flex items-center justify-center">
                  A
                </span>
                <span className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-900 bg-emerald-400 text-white text-[10px] font-bold flex items-center justify-center">
                  R
                </span>
                <span className="inline-block h-6 w-6 rounded-full ring-2 ring-white dark:ring-slate-900 bg-violet-400 text-white text-[10px] font-bold flex items-center justify-center">
                  S
                </span>
                <span className="inline-block h-6 px-1.5 rounded-full ring-2 ring-white dark:ring-slate-900 bg-slate-100 dark:bg-slate-800 text-[10px] font-bold text-slate-600 dark:text-slate-300 flex items-center justify-center">
                  +{event.registeredStudentsCount}
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Enrolled Students</span>
            </div>

            {/* Syllabus summary */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-100 dark:border-slate-800 text-[11px] space-y-1">
              <span className="font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1">
                <BookOpen className="w-3 h-3 text-sky-500" />
                <span>Syllabus Topics:</span>
              </span>
              <p className="text-slate-500 dark:text-slate-400 leading-relaxed">
                {event.syllabus}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Copied!</span>
                </>
              ) : (
                <span>Copy Link</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => onEnterExam(event)}
              className="inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-md transition-colors cursor-pointer"
            >
              <span>{event.isLive ? "Join Live Session" : "Enter Exam Hall"}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

