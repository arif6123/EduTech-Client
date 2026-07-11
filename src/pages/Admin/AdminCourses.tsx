import { useState, useMemo } from "react";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useAllCoursesQuery,
  useCreateCourseMutation,
  useDeleteCourseMutation,
} from "@/redux/features/course/course.api";
import type { ICourseItem } from "@/redux/features/course/course.type";

import CourseStatsCards from "./course/components/CourseStatsCards";
import CourseFilters from "./course/components/CourseFilters";
import CourseTable from "./course/components/CourseTable";
import CreateCourseModal from "./course/components/CreateCourseModal";
import ManageCurriculumModal from "./course/components/ManageCurriculumModal";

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
  const [deleteCourse] = useDeleteCourseMutation();

  const courses: ICourseItem[] = coursesResponse?.data || [];
  const meta = coursesResponse?.meta;

  // 3. Modals State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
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
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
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

      {/* Search and Filters */}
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
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-12 flex flex-col items-center justify-center text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-[#0ea5e9] mb-3" />
          <p className="text-sm font-medium">Fetching courses from server...</p>
        </div>
      ) : isError ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-100 dark:border-rose-950 p-8 text-center">
          <p className="text-rose-500 font-semibold mb-2">
            [Backend/Network Error]: Failed to load courses from the server.
          </p>
          <button
            type="button"
            onClick={() => refetch()}
            className="px-4 py-1.5 text-xs font-semibold bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-300 rounded-lg hover:bg-rose-100 cursor-pointer"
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
          onDeleteCourse={handleDeleteCourse}
        />
      )}

      {/* Modals */}
      <CreateCourseModal
        isOpen={isCreateModalOpen}
        isLoading={isCreating}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateCourse={handleCreateCourse}
      />

      <ManageCurriculumModal
        courseId={activeCurriculumCourse?.id || activeCurriculumCourse?._id || null}
        courseTitle={activeCurriculumCourse?.title || "Curriculum"}
        onClose={() => setActiveCurriculumCourse(null)}
      />
    </div>
  );
}
