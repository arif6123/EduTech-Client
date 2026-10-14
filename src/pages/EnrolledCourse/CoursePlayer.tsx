import { ScrollArea } from "@/components/ui/scroll-area";
import { Bookmark, Notebook, Loader2, PlayCircle, AlertCircle } from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { useParams } from "react-router";
import { useGetFullCourseQuery } from "@/redux/features/course/course.api";
import CoursePlayerTabs from "./components/CoursePlayerTabs";

// Lesson interface for type safety
interface ILesson {
  id: string;
  title: string;
  videoUrl: string;
  order: number;
  duration?: string;
  sectionTitle?: string;
}

export default function CoursePlayer() {
  // 1. Get dynamic course ID from route params (/courses/enrolled/:id)
  const { id } = useParams<{ id: string }>();

  // 2. Fetch course details along with sections & lessons from backend API
  const { data, isLoading, isError } = useGetFullCourseQuery(id as string, {
    skip: !id,
  });

  const course = data?.data?.course;
  const sections = data?.data?.sections || [];

  // 3. Flatten all lessons across sections for player navigation
  const allLessons: ILesson[] = useMemo(() => {
    if (!sections || !Array.isArray(sections)) return [];
    return sections.flatMap((sec: any) =>
      (sec.lessons || []).map((lesson: any) => ({
        ...lesson,
        sectionTitle: sec.title,
        duration: lesson.duration || "5 min",
      }))
    );
  }, [sections]);

  // 4. Current playing lesson state
  const [currentLesson, setCurrentLesson] = useState<ILesson | null>(null);

  // Set the first lesson as default once data is loaded
  useEffect(() => {
    if (allLessons.length > 0 && !currentLesson) {
      setCurrentLesson(allLessons[0]);
    }
  }, [allLessons, currentLesson]);

  // Helper: check if video URL is YouTube format
  const isYouTubeUrl = (url?: string) => {
    if (!url) return false;
    return url.includes("youtube.com") || url.includes("youtu.be");
  };

  // Helper: convert YouTube watch URL to embeddable player URL
  const getEmbedUrl = (url: string) => {
    if (url.includes("/embed/")) return url;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11
      ? `https://www.youtube.com/embed/${match[2]}`
      : url;
  };

  // 5. Loading State UI
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
        <p className="text-sm text-gray-500">Loading course player...</p>
      </div>
    );
  }

  // 6. Error State UI (Frontend/Backend error message)
  if (isError || !course) {
    return (
      <div className="max-w-4xl mx-auto my-12 p-6 bg-red-50 border border-red-200 rounded-2xl text-center text-red-600">
        <AlertCircle className="w-8 h-8 mx-auto mb-2 text-red-500" />
        <h2 className="text-lg font-bold">Failed to Load Course</h2>
        <p className="text-sm text-gray-600 mt-1">
          [Backend/Network Error]: Could not retrieve course content for course ID: {id}
        </p>
      </div>
    );
  }

  return (
    <div className="mt-6 bg-white">
      {/* Title section - Shows dynamic lesson or course title */}
      <div className="flex justify-between items-center p-4">
        <h1 className="text-2xl text-sky-500 font-bold">
          {currentLesson ? currentLesson.title : course?.title || "Course Lessons"}
        </h1>
        <div className="flex gap-6 text-gray-600">
          <Bookmark className="cursor-pointer hover:text-sky-500 transition-colors" />
          <Notebook className="cursor-pointer hover:text-sky-500 transition-colors" />
        </div>
      </div>

      {/* Main content - Player & Course content list */}
      <div className="flex flex-col lg:flex-row bg-gray-50 mt-6 gap-6 pl-4">
        {/* Left: Video Player container */}
        <div className="w-full lg:w-[70%] h-[474px] bg-black flex items-center justify-center overflow-hidden rounded-lg">
          {currentLesson?.videoUrl ? (
            isYouTubeUrl(currentLesson.videoUrl) ? (
              <iframe
                key={currentLesson.videoUrl}
                src={getEmbedUrl(currentLesson.videoUrl)}
                title={currentLesson.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <video
                key={currentLesson.videoUrl}
                controls
                className="w-full h-full object-cover shadow"
                src={currentLesson.videoUrl}
              />
            )
          ) : (
            <div className="text-gray-400 text-center p-8">
              <PlayCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No video available for this lesson yet.</p>
            </div>
          )}
        </div>

        {/* Right: Course Content & Lessons List */}
        <div className="w-full lg:w-[30%] bg-white shadow-lg p-4 rounded-lg">
          <h2 className="text-lg font-semibold mb-4">Course Content</h2>

          <ScrollArea className="h-[500px] pr-2">
            {allLessons.length === 0 ? (
              <div className="text-center py-10 text-gray-500 text-sm">
                No lessons uploaded for this course yet.
              </div>
            ) : (
              <ul className="space-y-3">
                {allLessons.map((lesson) => (
                  <li
                    key={lesson.id}
                    onClick={() => setCurrentLesson(lesson)}
                    className={`flex justify-between items-center p-2 rounded cursor-pointer transition-colors
                      ${
                        currentLesson?.id === lesson.id
                          ? "bg-blue-100 text-blue-700 font-semibold"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                  >
                    <span className="line-clamp-1">{lesson.title}</span>
                    <span className="text-xs text-gray-500 flex-shrink-0 ml-2">
                      {lesson.duration}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </ScrollArea>
        </div>
      </div>

      {/* Tabs Section */}
      <CoursePlayerTabs />
    </div>
  );
}
