import { useState, useMemo } from "react";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useAllCoursesQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
} from "@/redux/features/course/course.api";
import type { ICourseItem } from "@/redux/features/course/course.type";

import CourseStatsCards from "./course/components/CourseStatsCards";
import CourseFilters from "./course/components/CourseFilters";
import CourseTable from "./course/components/CourseTable";
import CreateCourseModal from "./course/components/CreateCourseModal";
import EditCourseModal from "./course/components/EditCourseModal";
import ManageCurriculumModal from "./course/components/ManageCurriculumModal";
import AdminDataPanel from "@/components/ui/admin-data-panel";

export default function AdminCourses() {
  // 1. Search, Filtering, and Pagination States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedLevel, setSelectedLevel] = useState<string>("All");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;

  // 2. RTK Query: Live Fetch with server-side pagination & filtering
  const { data: coursesResponse, isLoading, isError, refetch } = useAllCoursesQuery({
    page: currentPage,
    limit: pageSize,
    searchTerm: searchQuery.trim() || undefined,
    category: selectedCategory === "All" ? undefined : selectedCategory,
    level: selectedLevel === "All" ? undefined : selectedLevel,
  });
  const [createCourse, { isLoading: isCreating }] = useCreateCourseMutation();
  const [updateCourse, { isLoading: isUpdating }] = useUpdateCourseMutation();
  const [deleteCourse] = useDeleteCourseMutation();

  const courses: ICourseItem[] = coursesResponse?.data || [];
  const meta = coursesResponse?.meta;

  // 3. Modals State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeEditCourse, setActiveEditCourse] = useState<ICourseItem | null>(null);
  const [activeCurriculumCourse, setActiveCurriculumCourse] = useState<ICourseItem | null>(null);

  // 4. Handlers for filter changes (resets to page 1)
  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const handleLevelChange = (level: string) => {
    setSelectedLevel(level);
    setCurrentPage(1);
  };

  // 5. Statistics computed from live courses data & total count
  const stats = useMemo(() => {
    const totalCourses = meta?.total ?? courses.length;
    const totalStudents = courses.reduce(
      (acc, curr) => acc + (curr.studentsEnrolled || 0),
      0
    );
    const totalModules = courses.reduce(
      (acc, curr) => acc + (curr.sections?.length || 3),
      0
    );
    const totalLessons = totalModules * 4;

    return { totalCourses, totalStudents, totalModules, totalLessons };
  }, [courses, meta?.total]);

  // 6. Action Handlers (Create & Delete)
  const handleCreateCourse = async (courseData: any) => {
    try {
      const res = await createCourse(courseData).unwrap();
      if (res?.success) {
        setIsCreateModalOpen(false);
        toast.success(res.message || "Course published successfully!");
      }
    } catch (err: any) {
      toast.error(
        err?.data?.message || err?.message || "[Backend Error]: Failed to create course"
      );
    }
  };

  const handleUpdateCourse = async (courseId: string, courseData: any) => {
    try {
      const res = await updateCourse({ id: courseId, data: courseData }).unwrap();
      if (res?.success) {
        setActiveEditCourse(null);
        toast.success(res.message || "Course updated successfully!");
      }
    } catch (err: any) {
      toast.error(
        err?.data?.message || err?.message || "[Backend Error]: Failed to update course"
      );
    }
  };

  const handleDeleteCourse = async (courseId: string, courseTitle: string) => {
    if (confirm(`Are you sure you want to delete "${courseTitle}"?`)) {
      try {
        const res = await deleteCourse(courseId).unwrap();
        if (res?.success) {
          toast.success(res.message || "Course deleted successfully");
        }
      } catch (err: any) {
        toast.error(
          err?.data?.message || err?.message || "[Backend Error]: Failed to delete course"
        );
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header (Matching AdminBlog.tsx) */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Course Management
            </h1>
            <span className="bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {meta?.total ?? courses.length} Courses
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Create courses, configure sections & video lectures, and monitor student enrollments.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-xl text-sm font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-2" />
          <span>Create New Course</span>
        </button>
      </div>

      {/* 4 Stat Metric Cards */}
      <CourseStatsCards
        totalCourses={stats.totalCourses}
        totalModules={stats.totalModules}
        totalLessons={stats.totalLessons}
        totalStudents={stats.totalStudents}
      />

      {/* Filters and Courses Panel */}
      <AdminDataPanel>
        <CourseFilters
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
          selectedLevel={selectedLevel}
          onLevelChange={handleLevelChange}
        />

        {/* Courses Table / Loading / Error State */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 text-slate-400">
            <Loader2 className="mb-3 h-8 w-8 animate-spin text-[#0ea5e9]" />
            <p className="text-sm font-medium">Fetching courses from server...</p>
          </div>
        ) : isError ? (
          <div className="p-8 text-center">
            <p className="mb-2 font-semibold text-rose-500">
              [Backend/Network Error]: Failed to load courses from the server.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="cursor-pointer rounded-lg bg-rose-50 px-4 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
            >
              Retry Fetching
            </button>
          </div>
        ) : (
          <CourseTable
            courses={courses}
            meta={meta}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onManageCurriculum={(course) => setActiveCurriculumCourse(course)}
            onEditCourse={(course) => setActiveEditCourse(course)}
            onDeleteCourse={handleDeleteCourse}
          />
        )}
      </AdminDataPanel>

      {/* Modals */}
      <CreateCourseModal
        isOpen={isCreateModalOpen}
        isLoading={isCreating}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateCourse={handleCreateCourse}
      />

      <EditCourseModal
        isOpen={Boolean(activeEditCourse)}
        isLoading={isUpdating}
        course={activeEditCourse}
        onClose={() => setActiveEditCourse(null)}
        onUpdateCourse={handleUpdateCourse}
      />

      <ManageCurriculumModal
        courseId={activeCurriculumCourse?.id || activeCurriculumCourse?._id || null}
        courseTitle={activeCurriculumCourse?.title || "Curriculum"}
        onClose={() => setActiveCurriculumCourse(null)}
      />
    </div>
  );
}
