import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { BookOpen, BookmarkCheck, FolderOpen } from "lucide-react";
import { toast } from "sonner";
import { useGetMyCoursesQuery } from "@/redux/features/payment/payment.api";
import type { IResource, TResourceType } from "./resource.types";
import { INITIAL_RESOURCES } from "./resource.constants";
import ResourceFilterBar from "./components/ResourceFilterBar";
import ResourceCard from "./components/ResourceCard";
import ResourcePreviewModal from "./components/ResourcePreviewModal";

export default function Resources() {
  const [resources, setResources] = useState<IResource[]>(INITIAL_RESOURCES);

  // Personalization Tab: "ALL" vs "MY_COURSE"
  const [scopeTab, setScopeTab] = useState<"ALL" | "MY_COURSE">("ALL");

  // Filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"ALL" | TResourceType>("ALL");
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedPaper, setSelectedPaper] = useState("All");
  const [selectedYear, setSelectedYear] = useState("All");

  // Active Preview Modal
  const [previewResource, setPreviewResource] = useState<IResource | null>(null);

  // Check enrolled courses for logged-in student personalization
  const { data: myCoursesRes } = useGetMyCoursesQuery(undefined);
  const enrolledCourseIds: string[] = useMemo(() => {
    const list = myCoursesRes?.data || [];
    return list.map((item: any) => item.courseId || item.course?.id || item.id).filter(Boolean);
  }, [myCoursesRes]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedType !== "ALL" ||
    selectedClass !== "All" ||
    selectedSubject !== "All" ||
    selectedPaper !== "All" ||
    selectedYear !== "All";

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedType("ALL");
    setSelectedClass("All");
    setSelectedSubject("All");
    setSelectedPaper("All");
    setSelectedYear("All");
  };

  const filteredResources = useMemo(() => {
    return resources.filter((res) => {
      if (!res.isPublished) return false;

      // Scope tab filter
      if (scopeTab === "MY_COURSE") {
        const hasLinkedCourse =
          res.linkedCourseIds &&
          res.linkedCourseIds.length > 0 &&
          (enrolledCourseIds.length > 0
            ? res.linkedCourseIds.some((id) => enrolledCourseIds.includes(id))
            : true);
        if (!hasLinkedCourse) return false;
      }

      // Type filter
      if (selectedType !== "ALL" && res.type !== selectedType) return false;

      // Class filter
      if (selectedClass !== "All" && res.classLevel !== selectedClass) return false;

      // Subject filter
      if (selectedSubject !== "All" && res.subject !== selectedSubject) return false;

      // Paper filter
      if (selectedPaper !== "All" && res.paper !== selectedPaper) return false;

      // Syllabus year filter
      if (selectedYear !== "All" && String(res.syllabusYear) !== selectedYear) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = res.title.toLowerCase().includes(q);
        const matchChapter = (res.chapter || "").toLowerCase().includes(q);
        const matchSubject = res.subject.toLowerCase().includes(q);
        const matchAuthor = (res.authorName || "").toLowerCase().includes(q);
        if (!matchTitle && !matchChapter && !matchSubject && !matchAuthor) return false;
      }

      return true;
    });
  }, [
    resources,
    scopeTab,
    enrolledCourseIds,
    selectedType,
    selectedClass,
    selectedSubject,
    selectedPaper,
    selectedYear,
    searchQuery,
  ]);

  const handleDownload = (target: IResource) => {
    setResources((prev) =>
      prev.map((item) =>
        item.id === target.id
          ? { ...item, downloadCount: item.downloadCount + 1 }
          : item
      )
    );
    window.open(target.fileUrl, "_blank", "noopener,noreferrer");
    toast.success(`Downloading "${target.title}"`);
  };

  return (
    <div className="py-6 space-y-6 px-4">
      {/* A. Hero & Quick Search Header + B. Personalization Segmented Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-1">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Academic Resource Library (Class 8–12)
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Verified Handnotes, One-Page Formula Sheets, and Solved Board Questions.
          </p>
        </div>

        {/* Personalization Tab Switcher */}
        <div className="flex items-center gap-1 p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-2xs self-start lg:self-auto">
          <button
            type="button"
            onClick={() => setScopeTab("ALL")}
            className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              scopeTab === "ALL"
                ? "bg-sky-500 text-white font-bold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>All Resources</span>
          </button>

          <button
            type="button"
            onClick={() => setScopeTab("MY_COURSE")}
            className={`relative px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 ${
              scopeTab === "MY_COURSE"
                ? "bg-sky-500 text-white font-bold"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            <span>My Course Resources</span>
          </button>
        </div>
      </div>

      {/* C. Deep Academic Filter Bar */}
      <ResourceFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedClass={selectedClass}
        onClassChange={setSelectedClass}
        selectedSubject={selectedSubject}
        onSubjectChange={setSelectedSubject}
        selectedPaper={selectedPaper}
        onPaperChange={setSelectedPaper}
        selectedYear={selectedYear}
        onYearChange={setSelectedYear}
        hasActiveFilters={hasActiveFilters}
        onReset={handleResetFilters}
        totalMatching={filteredResources.length}
      />

      {/* D. Resource Card Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${scopeTab}-${selectedType}-${selectedClass}-${selectedSubject}-${selectedPaper}-${selectedYear}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {filteredResources.length === 0 ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-12 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                <FolderOpen className="w-6 h-6" />
              </div>
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                No matching academic resources found
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                Try clearing some filters or switching back to "All Resources" to browse notes across all classes and subjects.
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onPreview={(res) => setPreviewResource(res)}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* 3. PDF Preview & Error Report Modal */}
      <ResourcePreviewModal
        resource={previewResource}
        onClose={() => setPreviewResource(null)}
        onDownload={handleDownload}
      />
    </div>
  );
}
