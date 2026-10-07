import { ScrollArea } from "@/components/ui/scroll-area";
import { Bookmark, Notebook } from "lucide-react";
import { useState } from "react";
import CoursePlayerTabs from "./components/CoursePlayerTabs";

export default function CoursePlayer() {
  const lessons = [
    { title: "Introduction", duration: "2 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "What is Figma?", duration: "5 min", src: "https://www.w3schools.com/html/movie.mp4" },
    { title: "Understanding Figma", duration: "12 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "UI Tour", duration: "3 min", src: "https://www.w3schools.com/html/movie.mp4" },
    { title: "Introduction2", duration: "2 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "What is Figma?", duration: "5 min", src: "https://www.w3schools.com/html/movie.mp4" },
    { title: "Understanding Figma", duration: "12 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "UI Tour", duration: "3 min", src: "https://www.w3schools.com/html/movie.mp4" },
    { title: "Introduction3", duration: "2 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "What is Figma?", duration: "5 min", src: "https://www.w3schools.com/html/movie.mp4" },
    { title: "Understanding Figma", duration: "12 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "UI Tour", duration: "3 min", src: "https://www.w3schools.com/html/movie.mp4" },
    { title: "Introduction4", duration: "2 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "What is Figma?", duration: "5 min", src: "https://www.w3schools.com/html/movie.mp4" },
    { title: "Understanding Figma", duration: "12 min", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
    { title: "UI Tour", duration: "3 min", src: "https://www.w3schools.com/html/movie.mp4" },
  ];

  const [currentLesson, setCurrentLesson] = useState(lessons[0]);

  return (
    <div className="mt-6 bg-white">
      {/* title section  */}
      <div className="flex justify-between items-center p-4">
        <h1 className="text-2xl text-sky-500 font-bold">12.5 {currentLesson.title}</h1>
        <div className="flex gap-6">
          <Bookmark/>
          <Notebook/>
        </div>
      </div>

      {/* main content  */}
      <div className="flex flex-col lg:flex-row  bg-gray-50 mt-6 gap-6 pl-4">
        {/* Left: Video Player */}
        <div className="w-full lg:w-[70%] max-h-[474px] bg-black flex items-center justify-center">
          <video
            key={currentLesson.src} // force re-render when lesson changes
            controls
            className="w-full h-full object-cover shadow"
            src={currentLesson.src}
          />
        </div>

        {/* Right: Lesson List */}
        <div className="w-full lg:w-[30%] bg-white shadow-lg p-4">
          <h2 className="text-lg font-semibold mb-4">Course Content</h2>

          <ScrollArea className="h-[500px] pr-2"> 
            {/* Adjust height as needed */}
            <ul className="space-y-3">
              {lessons.map((lesson, i) => (
                <li
                  key={i}
                  onClick={() => setCurrentLesson(lesson)}
                  className={`flex justify-between items-center p-2 rounded cursor-pointer 
                    ${
                      currentLesson.title === lesson.title
                        ? "bg-blue-100 text-blue-700 font-semibold"
                        : "hover:bg-gray-100"
                    }`}
                >
                  <span>{lesson.title}</span>
                  <span className="text-sm text-gray-500">{lesson.duration}</span>
                </li>
              ))}
            </ul>
          </ScrollArea>
        </div>
      </div>
      <CoursePlayerTabs/>
    </div>
  );
}
