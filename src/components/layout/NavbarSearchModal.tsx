import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Search,
  BookOpen,
  GraduationCap,
  FileCheck,
  FolderArchive,
  ArrowRight,
  CornerDownLeft,
} from "lucide-react";

interface SearchResultItem {
  id: string;
  title: string;
  category: "Course" | "Book" | "Exam" | "Resource";
  href: string;
  subtitle: string;
}

const SEARCH_CATALOG: SearchResultItem[] = [
  { id: "c-1", title: "Complete Web Development with React & Node", category: "Course", href: "/courses", subtitle: "Full Stack Masterclass" },
  { id: "c-2", title: "HSC Higher Mathematics Complete Preparation", category: "Course", href: "/courses", subtitle: "Calculus, Algebra & Coordinate Geometry" },
  { id: "c-3", title: "Physics 1st & 2nd Paper Masterclass", category: "Course", href: "/courses", subtitle: "Mechanics, Waves & Modern Physics" },
  { id: "b-1", title: "Concept of Modern Physics (Concepts & Solved Problems)", category: "Book", href: "/books", subtitle: "Academic reference guide" },
  { id: "b-2", title: "Organic Chemistry Reaction Mechanism & Synthesis", category: "Book", href: "/books", subtitle: "Board and Admission guide" },
  { id: "e-1", title: "Class 10 SSC Model Exam 2026", category: "Exam", href: "/exams", subtitle: "Board Standard Live Test" },
  { id: "e-2", title: "AI Practice Exam Generator", category: "Exam", href: "/exams/ai-practice", subtitle: "Instant AI Mock Test Generator" },
  { id: "r-1", title: "Higher Secondary Physics Formula Sheet & Notes", category: "Resource", href: "/resources", subtitle: "Quick revision PDF guide" },
];

interface NavbarSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function NavbarSearchModal({ isOpen, onClose }: NavbarSearchModalProps) {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  // Handle ESC key and scroll lock
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const filteredResults = query.trim()
    ? SEARCH_CATALOG.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase()) ||
          item.subtitle.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const handleSelect = (href: string) => {
    navigate(href);
    onClose();
    setQuery("");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 p-4">
        {/* Backdrop click to close */}
        <div className="fixed inset-0" onClick={onClose} />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.2 }}
          className="relative z-10 w-full max-w-[620px] bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col"
        >
          {/* Top Search Input Bar */}
          <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-200 dark:border-slate-800">
            <Search className="w-5 h-5 text-slate-400 shrink-0" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search courses and books..."
              className="w-full bg-transparent text-sm font-medium text-slate-900 dark:text-white placeholder:text-slate-400 outline-none"
            />
            <button
              type="button"
              onClick={onClose}
              className="px-2 py-0.5 rounded-md text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors cursor-pointer"
            >
              ESC
            </button>
          </div>

          {/* Modal Content Body */}
          <div className="min-h-[260px] max-h-[380px] overflow-y-auto p-4 flex flex-col">
            {query.trim().length === 0 ? (
              // Empty State matching Image 2
              <div className="my-auto py-12 flex flex-col items-center justify-center text-center space-y-3">
                <Search className="w-12 h-12 text-slate-300 dark:text-slate-700 stroke-[1.5]" />
                <p className="text-sm text-slate-400 dark:text-slate-500 font-medium">
                  Start typing to search for courses and books
                </p>
              </div>
            ) : filteredResults.length > 0 ? (
              // Live Results List
              <div className="space-y-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block px-2 mb-1">
                  Results ({filteredResults.length})
                </span>
                {filteredResults.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.href)}
                    className="w-full flex items-center justify-between gap-3 p-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-colors text-left cursor-pointer group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0">
                        {item.category === "Course" && <GraduationCap className="w-4 h-4" />}
                        {item.category === "Book" && <BookOpen className="w-4 h-4" />}
                        {item.category === "Exam" && <FileCheck className="w-4 h-4" />}
                        {item.category === "Resource" && <FolderArchive className="w-4 h-4" />}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-semibold text-slate-900 dark:text-white truncate group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-slate-400 truncate">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-sky-500 group-hover:translate-x-0.5 transition-all shrink-0" />
                  </button>
                ))}
              </div>
            ) : (
              // No Results Found
              <div className="my-auto py-12 text-center text-xs text-slate-400">
                No results found for "{query}". Try searching for another topic.
              </div>
            )}
          </div>

          {/* Footer Shortcuts matching Image 2 */}
          <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-950/70 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 shrink-0">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-mono text-[10px] inline-flex items-center">
                  <CornerDownLeft className="w-2.5 h-2.5" />
                </kbd>
                <span>to select</span>
              </span>
              <span className="flex items-center gap-1.5">
                <kbd className="px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-mono text-[10px]">
                  esc
                </kbd>
                <span>to close</span>
              </span>
            </div>
            <span className="font-mono text-[10px]">Ctrl+K to open</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

