import React, { useState, useMemo, useCallback } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router";
import { Loader2, AlertCircle, ArrowLeft } from "lucide-react";
import type { ILesson, IModule, TPlayerTab } from "./coursePlayer.types";
import { MOCK_COURSE_MODULES } from "./coursePlayer.constants";
import PlayerTopBar from "./components/PlayerTopBar";
import VideoPlayer from "./components/VideoPlayer";
import PlayerControlsNav from "./components/PlayerControlsNav";
import PlayerTabsSection from "./components/PlayerTabsSection";
import MarkdownNoteEditor from "./components/MarkdownNoteEditor";
import CourseCurriculumSidebar from "./components/CourseCurriculumSidebar";
import { useGetCourseLearnQuery } from "@/redux/features/course/course.api";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";

export const CoursePlayer: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const requestedLessonId = searchParams.get("lessonId") || undefined;

  const [activeTab, setActiveTab] = useState<TPlayerTab>("NOTES");
  const [seekTarget, setSeekTarget] = useState<{ time: number; id: number } | null>(null);
  const [currentSeconds, setCurrentSeconds] = useState<number>(0);

  // Fetch student info for real email watermark
  const { data: userInfoRes } = useUserInfoQuery(undefined);
  const userEmail = userInfoRes?.data?.email || "arifurrahmanarif223@gmail.com";

  // Fetch dynamic course learning data from GET /api/courses/:id/learn
  const {
    data: learnRes,
    isLoading,
    isError,
  } = useGetCourseLearnQuery(
    { courseId: id ?? "", lessonId: requestedLessonId },
    { skip: !id }
  );

  const learnData = learnRes?.data;

  // Format backend sections into IModule list
  const modules: IModule[] = useMemo(() => {
    if (learnData?.sections && learnData.sections.length > 0) {
      return learnData.sections.map((sec) => ({
        id: sec.id,
        moduleNumber: sec.moduleNo,
        title: sec.title,
        totalDuration: sec.totalDuration || "1h 30m",
        completedCount: sec.completedLessons ?? 0,
        totalCount: sec.totalLessons ?? sec.lessons.length,
        isCompleted: sec.isCompleted,
        lessons: (sec.lessons || []).map((l) => ({
          id: l.id,
          title: l.title,
          duration: l.duration || "10:00",
          videoUrl: l.videoUrl,
          isCompleted: l.isCompleted,
          order: l.order,
          isPreview: l.isPreview,
          durationSeconds: l.durationSeconds,
          sectionId: sec.id,
        })),
      }));
    }

    // Fallback to mock data for development or non-id preview
    return MOCK_COURSE_MODULES;
  }, [learnData]);

  const allLessons = useMemo(() => {
    return modules.flatMap((mod) => mod.lessons);
  }, [modules]);

  // Determine current active lesson from API or selection
  const activeLesson: ILesson = useMemo(() => {
    if (learnData?.currentLesson) {
      const cur = learnData.currentLesson;
      return {
        id: cur.id,
        title: cur.title,
        duration: cur.duration || "10:00",
        videoUrl: cur.videoUrl,
        isCompleted: cur.isCompleted,
        durationSeconds: cur.durationSeconds,
        sectionId: cur.sectionId,
      };
    }

    if (requestedLessonId) {
      const found = allLessons.find((l) => l.id === requestedLessonId);
      if (found) return found;
    }

    return (
      allLessons[allLessons.length - 1] ??
      allLessons[0] ?? {
        id: "les-default",
        title: "Loading Lesson...",
        duration: "00:00",
      }
    );
  }, [learnData?.currentLesson, requestedLessonId, allLessons]);

  const currentIndex = useMemo(() => {
    return allLessons.findIndex((l) => l.id === activeLesson.id);
  }, [allLessons, activeLesson.id]);

  const hasPrevious =
    currentIndex > 0 || Boolean(learnData?.currentLesson?.previousLessonId);
  const hasNext =
    currentIndex < allLessons.length - 1 ||
    Boolean(learnData?.currentLesson?.nextLessonId);

  const handleSelectLesson = useCallback(
    (lesson: ILesson) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set("lessonId", lesson.id);
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const handlePreviousLesson = useCallback(() => {
    if (learnData?.currentLesson?.previousLessonId) {
      const prevLesson = allLessons.find(
        (l) => l.id === learnData.currentLesson?.previousLessonId
      );
      if (prevLesson) {
        handleSelectLesson(prevLesson);
        return;
      }
    }
    if (currentIndex > 0) {
      handleSelectLesson(allLessons[currentIndex - 1]);
    }
  }, [
    learnData?.currentLesson?.previousLessonId,
    currentIndex,
    allLessons,
    handleSelectLesson,
  ]);

  const handleNextLesson = useCallback(() => {
    if (learnData?.currentLesson?.nextLessonId) {
      const nextLesson = allLessons.find(
        (l) => l.id === learnData.currentLesson?.nextLessonId
      );
      if (nextLesson) {
        handleSelectLesson(nextLesson);
        return;
      }
    }
    if (currentIndex < allLessons.length - 1) {
      handleSelectLesson(allLessons[currentIndex + 1]);
    }
  }, [
    learnData?.currentLesson?.nextLessonId,
    currentIndex,
    allLessons,
    handleSelectLesson,
  ]);

  const handleSeekVideo = useCallback((seconds: number) => {
    setSeekTarget({ time: seconds, id: Date.now() });
  }, []);

  // Loading View
  if (isLoading && !learnData) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center p-4">
        <div className="text-center space-y-3">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500 mx-auto" />
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
            Loading your course player...
          </p>
        </div>
      </div>
    );
  }

  // Error View
  if (isError && !learnData && id) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 p-8 max-w-md w-full text-center space-y-4 shadow-xl">
          <AlertCircle className="w-12 h-12 text-rose-500 mx-auto" />
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Course Content Unavailable
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
            We could not retrieve the learning content for this course. Please verify
            your enrollment or try again later.
          </p>
          <button
            type="button"
            onClick={() => navigate("/dashboard/enrolled-courses")}
            className="w-full py-2.5 rounded-xl text-xs font-bold bg-sky-500 hover:bg-sky-600 text-white transition-all cursor-pointer flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to My Courses</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-background text-slate-900 dark:text-slate-100 flex flex-col font-sans">
      {/* 1. Top Bar */}
      <PlayerTopBar
        lessonTitle={activeLesson.title}
        onBack={() => navigate(-1)}
        onToggleNotes={() => setActiveTab("NOTES")}
      />

      {/* 2. Main Studio View */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-x-hidden overflow-y-hidden">
        {/* Left Video Area */}
        <main className="flex-1 p-4 sm:p-5 lg:p-6 overflow-y-auto overflow-x-hidden">
          <div className="w-full">
            <VideoPlayer
              duration={activeLesson.duration}
              videoUrl={activeLesson.videoUrl}
              title={activeLesson.title}
              watermarkText={userEmail}
              seekTarget={seekTarget}
              onTimeUpdate={setCurrentSeconds}
              onPrevious={hasPrevious ? handlePreviousLesson : undefined}
              onNext={hasNext ? handleNextLesson : undefined}
              onEnded={hasNext ? handleNextLesson : undefined}
            />

            <PlayerControlsNav
              onPrevious={handlePreviousLesson}
              onNext={handleNextLesson}
              hasPrevious={hasPrevious}
              hasNext={hasNext}
            />

            <PlayerTabsSection
              activeTab={activeTab}
              onTabChange={setActiveTab}
            />

            {activeTab === "NOTES" && <MarkdownNoteEditor />}

            {activeTab === "BOOKMARKS" && (
              <div className="mt-4 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-center text-slate-500 text-xs shadow-xs">
                No bookmarks added for this lesson yet.
              </div>
            )}

            {activeTab === "COPYRIGHT" && (
              <div className="mt-4 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 text-xs leading-relaxed shadow-xs">
                All video materials and intellectual property belong to EduTech Platform.
                Unauthorized distribution or screen recording is strictly prohibited.
              </div>
            )}
          </div>
        </main>

        {/* Right Sidebar with 3 Tabs: Course List | AI Chatting | Transcripting */}
        <CourseCurriculumSidebar
          modules={modules}
          activeLessonId={activeLesson.id}
          activeLessonTitle={activeLesson.title}
          runningModuleNumber={learnData?.course.runningModuleNo ?? 75}
          completedLessons={learnData?.course.completedLessons ?? 15}
          totalLessons={learnData?.course.totalLessons ?? 15}
          progressPercentage={learnData?.course.progressPercentage}
          currentPlaybackSeconds={currentSeconds}
          onSelectLesson={handleSelectLesson}
          onSeekVideo={handleSeekVideo}
        />
      </div>
    </div>
  );
};

export default CoursePlayer;
