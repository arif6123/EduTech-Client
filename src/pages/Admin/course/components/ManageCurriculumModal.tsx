import { useState } from "react";
import {
  Layers,
  X,
  Plus,
  FolderPlus,
  ChevronDown,
  PlayCircle,
  ExternalLink,
  Loader2,
  Pencil,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGetFullCourseQuery,
  useCreateSectionMutation,
  useDeleteLessonMutation,
} from "@/redux/features/course/course.api";
import AddLessonModal from "./AddLessonModal";

interface ManageCurriculumModalProps {
  courseId: string | null;
  courseTitle: string;
  onClose: () => void;
}

export default function ManageCurriculumModal({
  courseId,
  courseTitle,
  onClose,
}: ManageCurriculumModalProps) {
  // 1. Fetch live full course details with sections & lessons
  const { data, isLoading } = useGetFullCourseQuery(courseId!, {
    skip: !courseId,
  });

  const sections = data?.data?.sections || [];

  // 2. Local states
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});
  const [newSectionTitle, setNewSectionTitle] = useState("");
  const [newSectionOrder, setNewSectionOrder] = useState<number>(sections.length + 1);

  // Add / Edit Lesson sub-modal state
  const [activeSectionForLesson, setActiveSectionForLesson] = useState<{
    id: string;
    title: string;
    nextOrder: number;
  } | null>(null);
  const [lessonToEdit, setLessonToEdit] = useState<any | null>(null);

  // 3. Section and Lesson mutations
  const [createSection, { isLoading: isCreatingSection }] = useCreateSectionMutation();
  const [deleteLesson] = useDeleteLessonMutation();

  const handleDeleteLesson = async (lessonId: string, lessonTitle: string) => {
    if (confirm(`Are you sure you want to delete "${lessonTitle}"?`)) {
      try {
        const res = await deleteLesson(lessonId).unwrap();
        if (res?.success) {
          toast.success("Lecture deleted successfully");
        }
      } catch (err: any) {
        toast.error(err?.data?.message || err?.message || "Failed to delete lesson");
      }
    }
  };

  if (!courseId) return null;

  // Toggle single accordion
  const toggleSection = (secId: string) => {
    setCollapsedSections((prev) => ({
      ...prev,
      [secId]: !prev[secId],
    }));
  };

  // Toggle all accordions
  const toggleAll = (expand: boolean) => {
    const newState: Record<string, boolean> = {};
    sections.forEach((sec: any) => {
      newState[sec.id] = !expand;
    });
    setCollapsedSections(newState);
  };

  // Handle Add Section
  const handleAddSection = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSectionTitle.trim() || isCreatingSection) return;

    try {
      const res = await createSection({
        course: courseId,
        title: newSectionTitle.trim(),
        order: Number(newSectionOrder) || sections.length + 1,
      }).unwrap();

      if (res?.success) {
        toast.success("Module created successfully!");
        setNewSectionTitle("");
        setNewSectionOrder(sections.length + 2);
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to create module");
    }
  };

  // Total lessons count
  const totalLessons = sections.reduce(
    (acc: number, sec: any) => acc + (sec.lessons?.length || 0),
    0
  );

  return (
    <>
      <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-3xl max-h-[88vh] flex flex-col overflow-hidden">
          
          {/* 1. STICKY MODAL HEADER */}
          <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-white dark:bg-slate-900 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-[#0ea5e9] flex items-center justify-center shrink-0 border border-sky-100 dark:border-sky-900/60">
                <Layers className="w-4.5 h-4.5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-slate-900 dark:text-white truncate">
                  {courseTitle}
                </h3>
                <p className="text-xs text-slate-400">
                  {sections.length} Modules • {totalLessons} Lessons
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {/* Quick Expand / Collapse controller */}
              <div className="flex items-center gap-2 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => toggleAll(true)}
                  className="text-[#0ea5e9] hover:underline cursor-pointer"
                >
                  Expand All
                </button>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <button
                  type="button"
                  onClick={() => toggleAll(false)}
                  className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                >
                  Collapse All
                </button>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 2. MAIN SCROLLABLE CONTAINER */}
          <div className="p-6 overflow-y-auto space-y-5 flex-1 bg-slate-50/40 dark:bg-slate-950/40">
            
            {/* Clean Add Section Form Bar */}
            <form
              onSubmit={handleAddSection}
              className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-xl border border-slate-200 dark:border-slate-800 shadow-2xs"
            >
              <FolderPlus className="w-4 h-4 text-[#0ea5e9] ml-2 shrink-0" />
              <input
                type="text"
                required
                value={newSectionTitle}
                onChange={(e) => setNewSectionTitle(e.target.value)}
                placeholder="New module title (e.g. Module 1: Introduction & Fundamentals)..."
                className="flex-1 px-2 py-1.5 text-xs outline-none bg-transparent text-slate-800 dark:text-white placeholder:text-slate-400"
              />
              <input
                type="number"
                value={newSectionOrder}
                min={1}
                title="Order"
                onChange={(e) => setNewSectionOrder(Number(e.target.value))}
                className="w-14 px-2 py-1.5 text-xs text-center border border-slate-200 dark:border-slate-700 rounded-lg outline-none font-bold text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800"
              />
              <button
                type="submit"
                disabled={isCreatingSection}
                className="px-3.5 py-1.5 bg-[#0ea5e9] hover:bg-sky-600 disabled:opacity-50 text-white text-xs font-bold rounded-lg cursor-pointer transition-all shadow-xs shrink-0 flex items-center gap-1"
              >
                {isCreatingSection ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <span>Add Module</span>
                )}
              </button>
            </form>

            {/* SECTIONS & LESSONS ACCORDION */}
            {isLoading ? (
              <div className="py-12 flex flex-col items-center justify-center text-slate-400">
                <Loader2 className="w-6 h-6 animate-spin mb-2 text-[#0ea5e9]" />
                <p className="text-xs">Loading curriculum modules...</p>
              </div>
            ) : sections.length === 0 ? (
              <div className="py-12 text-center text-slate-400 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6">
                <Layers className="w-8 h-8 mx-auto mb-2 opacity-50 stroke-1" />
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  No modules created yet.
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Type a title in the input box above to create your first module.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {sections.map((section: any, idx: number) => {
                  const isCollapsed = collapsedSections[section.id];
                  const lessons = section.lessons || [];

                  return (
                    <div
                      key={section.id || idx}
                      className="border border-slate-200/90 dark:border-slate-800 rounded-2xl overflow-hidden bg-white dark:bg-slate-900 shadow-2xs"
                    >
                      {/* Section Header Bar */}
                      <div
                        onClick={() => toggleSection(section.id)}
                        className="p-3.5 bg-slate-50/90 dark:bg-slate-800/60 hover:bg-slate-100/70 dark:hover:bg-slate-800 flex items-center justify-between border-b border-slate-200 dark:border-slate-800 cursor-pointer transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <ChevronDown
                            className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                              isCollapsed ? "-rotate-90" : "rotate-0"
                            }`}
                          />
                          <span className="w-6 h-6 rounded-lg bg-sky-100 dark:bg-sky-950/60 text-[#0ea5e9] font-bold text-xs flex items-center justify-center shrink-0">
                            {section.order || idx + 1}
                          </span>
                          <h5 className="font-bold text-slate-900 dark:text-white text-sm truncate">
                            {section.title}
                          </h5>
                          <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 bg-white dark:bg-slate-800 px-2 py-0.5 rounded-md border border-slate-200/70 dark:border-slate-700 shrink-0">
                            {lessons.length} {lessons.length === 1 ? "lesson" : "lessons"}
                          </span>
                        </div>

                        <div
                          className="flex items-center gap-1.5 shrink-0 ml-3"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSectionForLesson({
                                id: section.id,
                                title: section.title,
                                nextOrder: lessons.length + 1,
                              })
                            }
                            className="flex items-center gap-1 px-2.5 py-1 text-xs font-bold text-[#0ea5e9] hover:bg-sky-50 dark:hover:bg-sky-950/40 rounded-lg transition-all cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add Lesson</span>
                          </button>
                        </div>
                      </div>

                      {/* Single-line Lessons List */}
                      {!isCollapsed && (
                        <div className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                          {lessons.length === 0 ? (
                            <div className="p-4 text-center text-xs text-slate-400">
                              No lessons in this module yet. Click "+ Add Lesson" to add one.
                            </div>
                          ) : (
                            lessons.map((lesson: any, lIdx: number) => {
                              const displayOrder = String(lesson.order || lIdx + 1).padStart(
                                2,
                                "0"
                              );

                              return (
                                <div
                                  key={lesson.id || lIdx}
                                  className="px-4 py-2.5 flex items-center justify-between hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors group/les"
                                >
                                  <div className="flex items-center gap-3 min-w-0">
                                    <span className="text-xs font-mono font-semibold text-slate-400 w-5">
                                      {displayOrder}
                                    </span>
                                    <PlayCircle className="w-4 h-4 text-[#0ea5e9] shrink-0" />
                                    <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                                      {lesson.title}
                                    </span>
                                    {lesson.isPreview && (
                                      <span className="text-[10px] font-bold px-2 py-0.2 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-900/60 shrink-0">
                                        Preview
                                      </span>
                                    )}
                                  </div>

                                  <div className="flex items-center gap-2 shrink-0 text-xs">
                                    <span className="text-slate-400 font-medium font-mono">
                                      {lesson.duration || "10:00"}
                                    </span>
                                    {lesson.videoUrl && (
                                      <a
                                        href={lesson.videoUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        title="Preview video URL in new tab"
                                        className="p-1 text-slate-400 hover:text-[#0ea5e9] transition-colors"
                                      >
                                        <ExternalLink className="w-3.5 h-3.5" />
                                      </a>
                                    )}
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setLessonToEdit(lesson);
                                        setActiveSectionForLesson({
                                          id: section.id,
                                          title: section.title,
                                          nextOrder: lesson.order,
                                        });
                                      }}
                                      title="Edit lecture"
                                      className="p-1 text-slate-400 hover:text-[#0ea5e9] transition-colors cursor-pointer"
                                    >
                                      <Pencil className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleDeleteLesson(lesson.id, lesson.title)}
                                      title="Delete lecture"
                                      className="p-1 text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* 3. STICKY MODAL FOOTER */}
          <div className="px-6 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 flex items-center justify-between shrink-0">
            <span className="text-xs text-slate-400">
              Total {totalLessons} lessons configured
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold rounded-xl cursor-pointer transition-colors"
            >
              Close Window
            </button>
          </div>
        </div>
      </div>

      {/* Sub-Modal: Add / Edit Lesson */}
      {activeSectionForLesson && (
        <AddLessonModal
          isOpen={Boolean(activeSectionForLesson)}
          sectionId={activeSectionForLesson.id}
          sectionTitle={activeSectionForLesson.title}
          nextOrder={activeSectionForLesson.nextOrder}
          lessonToEdit={lessonToEdit}
          onClose={() => {
            setActiveSectionForLesson(null);
            setLessonToEdit(null);
          }}
        />
      )}
    </>
  );
}
