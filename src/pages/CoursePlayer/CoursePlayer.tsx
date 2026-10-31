import React, { useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router";
import type { ILesson, TPlayerTab } from "./coursePlayer.types";
import { MOCK_COURSE_MODULES } from "./coursePlayer.constants";
import PlayerTopBar from "./components/PlayerTopBar";
import VideoPlayer from "./components/VideoPlayer";
import PlayerControlsNav from "./components/PlayerControlsNav";
import PlayerTabsSection from "./components/PlayerTabsSection";
import MarkdownNoteEditor from "./components/MarkdownNoteEditor";
import CourseCurriculumSidebar from "./components/CourseCurriculumSidebar";

export const CoursePlayer: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TPlayerTab>("NOTES");

  const allLessons = useMemo(() => {
    return MOCK_COURSE_MODULES.flatMap((mod) => mod.lessons);
  }, []);

  const [activeLesson, setActiveLesson] = useState<ILesson>(() => {
    return allLessons[allLessons.length - 1] ?? MOCK_COURSE_MODULES[0].lessons[0];
  });

  const currentIndex = useMemo(() => {
    return allLessons.findIndex((l) => l.id === activeLesson.id);
  }, [allLessons, activeLesson.id]);

  const handlePreviousLesson = useCallback(() => {
    if (currentIndex > 0) {
      setActiveLesson(allLessons[currentIndex - 1]);
    }
  }, [currentIndex, allLessons]);

  const handleNextLesson = useCallback(() => {
    if (currentIndex < allLessons.length - 1) {
      setActiveLesson(allLessons[currentIndex + 1]);
    }
  }, [currentIndex, allLessons]);

  return (
    // EduTech Light / Slate-100 Container
    <div className="min-h-screen bg-slate-100 dark:bg-background text-slate-900 dark:text-slate-100 flex flex-col font-sans">
      {/* 1. Top Bar */}
      <PlayerTopBar
        lessonTitle={activeLesson.title}
        onBack={() => navigate(-1)}
        onToggleNotes={() => setActiveTab("NOTES")}
      />

      {/* 2. Main Studio View */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Video Area */}
        <main className="flex-1 p-4 sm:p-5 lg:p-6 overflow-y-auto">
          <div className="w-full">
            <VideoPlayer
              duration={activeLesson.duration}
              watermarkText="arifurrahmanarif223@gmail.com"
            />

            <PlayerControlsNav
              onPrevious={handlePreviousLesson}
              onNext={handleNextLesson}
              hasPrevious={currentIndex > 0}
              hasNext={currentIndex < allLessons.length - 1}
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

        {/* Right Sidebar with 3 Tabs: Course List | AI Chating | Transcripting */}
        <CourseCurriculumSidebar
          modules={MOCK_COURSE_MODULES}
          activeLessonId={activeLesson.id}
          activeLessonTitle={activeLesson.title}
          runningModuleNumber={75}
          onSelectLesson={setActiveLesson}
        />
      </div>
    </div>
  );
};

export default CoursePlayer;
