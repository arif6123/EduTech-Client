import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Save, CheckSquare, Square, ShieldCheck, Globe } from "lucide-react";
import { toast } from "sonner";
import type { IResource, TResourceType } from "@/pages/Resources/resource.types";
import { SUBJECTS } from "@/pages/Resources/resource.constants";

interface ResourceFormModalProps {
  isOpen: boolean;
  editingResource: IResource | null;
  onClose: () => void;
  onSave: (data: Omit<IResource, "id" | "downloadCount" | "updatedAt">) => void;
}

const AVAILABLE_COURSES = [
  { id: "course-1", title: "HSC Physics 1st & 2nd Paper Target A+" },
  { id: "course-2", title: "HSC Organic Chemistry Masterclass" },
  { id: "course-3", title: "HSC Higher Math Calculus Crash Course" },
  { id: "ssc-physics", title: "SSC Physics Full Syllabus Revision" },
];

export default function ResourceFormModal({
  isOpen,
  editingResource,
  onClose,
  onSave,
}: ResourceFormModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [fileUrl, setFileUrl] = useState("");
  const [classLevel, setClassLevel] = useState<"Class 8" | "Class 9-10" | "Class 11-12">("Class 11-12");
  const [subject, setSubject] = useState("Physics");
  const [paper, setPaper] = useState<"" | "1st Paper" | "2nd Paper">("1st Paper");
  const [chapter, setChapter] = useState("");
  const [syllabusYear, setSyllabusYear] = useState<number>(2026);
  const [type, setType] = useState<TResourceType>("HANDNOTE");
  const [authorName, setAuthorName] = useState("");
  const [pageCount, setPageCount] = useState<number>(10);
  const [isVerified, setIsVerified] = useState(true);
  const [isPublished, setIsPublished] = useState(true);
  const [linkedCourseIds, setLinkedCourseIds] = useState<string[]>([]);

  useEffect(() => {
    if (editingResource) {
      setTitle(editingResource.title);
      setDescription(editingResource.description || "");
      setFileUrl(editingResource.fileUrl);
      setClassLevel(editingResource.classLevel);
      setSubject(editingResource.subject);
      setPaper(editingResource.paper || "");
      setChapter(editingResource.chapter || "");
      setSyllabusYear(editingResource.syllabusYear || 2026);
      setType(editingResource.type);
      setAuthorName(editingResource.authorName || "");
      setPageCount(editingResource.pageCount || 10);
      setIsVerified(editingResource.isVerified);
      setIsPublished(editingResource.isPublished);
      setLinkedCourseIds(editingResource.linkedCourseIds || []);
    } else {
      setTitle("");
      setDescription("");
      setFileUrl("https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf");
      setClassLevel("Class 11-12");
      setSubject("Physics");
      setPaper("1st Paper");
      setChapter("");
      setSyllabusYear(2026);
      setType("HANDNOTE");
      setAuthorName("");
      setPageCount(12);
      setIsVerified(true);
      setIsPublished(true);
      setLinkedCourseIds([]);
    }
  }, [editingResource, isOpen]);

  if (!isOpen) return null;

  const toggleCourseLink = (courseId: string) => {
    setLinkedCourseIds((prev) =>
      prev.includes(courseId)
        ? prev.filter((id) => id !== courseId)
        : [...prev, courseId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !fileUrl.trim()) {
      toast.error("Resource title and PDF URL are required");
      return;
    }

    onSave({
      title: title.trim(),
      description: description.trim() || undefined,
      fileUrl: fileUrl.trim(),
      classLevel,
      subject,
      paper: paper || undefined,
      chapter: chapter.trim() || undefined,
      syllabusYear,
      type,
      authorName: authorName.trim() || undefined,
      pageCount,
      isVerified,
      isPublished,
      linkedCourseIds,
    });
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          transition={{ duration: 0.2 }}
          className="bg-white dark:bg-slate-900 w-full max-w-2xl rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {editingResource ? "Edit Academic Resource" : "Add New Academic Resource"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Upload verified handnotes, formula sheets, or solved board questions.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Body */}
          <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Resource Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. ভেক্টর পূর্ণাঙ্গ হ্যান্ডনোট ও শর্টকাট ট্রিকস"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Resource Type *
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as TResourceType)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="HANDNOTE">Handnote (HANDNOTE)</option>
                  <option value="FORMULA_SHEET">Formula Sheet (FORMULA_SHEET)</option>
                  <option value="QUESTION_BANK">Question Bank (QUESTION_BANK)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Class Level *
                </label>
                <select
                  value={classLevel}
                  onChange={(e) =>
                    setClassLevel(e.target.value as "Class 8" | "Class 9-10" | "Class 11-12")
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="Class 8">Class 8</option>
                  <option value="Class 9-10">Class 9-10 (SSC)</option>
                  <option value="Class 11-12">Class 11-12 (HSC)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Subject *
                </label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                >
                  {SUBJECTS.filter((s) => s !== "All").map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Paper (Optional)
                </label>
                <select
                  value={paper}
                  onChange={(e) => setPaper(e.target.value as "" | "1st Paper" | "2nd Paper")}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="">None / Single Paper</option>
                  <option value="1st Paper">1st Paper</option>
                  <option value="2nd Paper">2nd Paper</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Chapter Name
                </label>
                <input
                  type="text"
                  value={chapter}
                  onChange={(e) => setChapter(e.target.value)}
                  placeholder="e.g. অধ্যায় ২: ভেক্টর"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Syllabus Year
                </label>
                <input
                  type="number"
                  value={syllabusYear}
                  onChange={(e) => setSyllabusYear(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Author / Teacher Name
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Dr. Mahmud Hasan"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Page Count
                </label>
                <input
                  type="number"
                  min={1}
                  value={pageCount}
                  onChange={(e) => setPageCount(Number(e.target.value))}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  PDF File URL *
                </label>
                <input
                  type="url"
                  value={fileUrl}
                  onChange={(e) => setFileUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                  Short Description
                </label>
                <textarea
                  rows={2}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Brief overview of topics covered in this PDF..."
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500"
                />
              </div>

              {/* Multi-Select to Link with Existing Courses */}
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block font-semibold text-slate-700 dark:text-slate-300">
                  Link with Existing Courses (Optional Multi-Select)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/40">
                  {AVAILABLE_COURSES.map((course) => {
                    const selected = linkedCourseIds.includes(course.id);
                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => toggleCourseLink(course.id)}
                        className={`flex items-center gap-2 p-2 rounded-lg text-left transition-colors cursor-pointer ${
                          selected
                            ? "bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 font-semibold"
                            : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                        }`}
                      >
                        {selected ? (
                          <CheckSquare className="w-4 h-4 text-sky-500 shrink-0" />
                        ) : (
                          <Square className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                        <span className="truncate">{course.title}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Checkboxes */}
              <div className="sm:col-span-2 flex flex-wrap items-center gap-6 pt-1">
                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isVerified}
                    onChange={(e) => setIsVerified(e.target.checked)}
                    className="w-4 h-4 rounded text-sky-500 focus:ring-sky-500 cursor-pointer"
                  />
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Verified by Subject Teacher
                  </span>
                </label>

                <label className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded text-sky-500 focus:ring-sky-500 cursor-pointer"
                  />
                  <Globe className="w-4 h-4 text-sky-500" />
                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                    Publish Immediately
                  </span>
                </label>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl font-semibold border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-xs transition-colors cursor-pointer"
              >
                <Save className="w-3.5 h-3.5" />
                <span>{editingResource ? "Update Resource" : "Save Resource"}</span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

