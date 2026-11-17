import { popularCourses } from "@/data/Course";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router";
import CourseCard from "../course/CourseCard";

export default function PopularCourses() {
  const categories = ["All Courses", ...new Set(popularCourses.map((course) => course.category))];
  const [selectedCategory, setSelectedCategory] = useState("All Courses");
  const visibleCourses = selectedCategory === "All Courses"
    ? popularCourses
    : popularCourses.filter((course) => course.category === selectedCategory);

  return (
    <section className="mt-24 px-4 sm:px-6">
      <h2 className="text-3xl font-bold tracking-[-0.04em] sm:text-4xl lg:text-[42px]">
        Popular <span className="text-sky-500">Courses</span>
      </h2>

      <div className="mt-6 flex items-center gap-3">
        <div className="flex min-w-0 flex-1 gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`shrink-0 rounded-[9px] border px-[13px] py-2 text-xs font-bold transition-colors ${
                selectedCategory === category
                  ? "border-sky-500 bg-sky-500 text-white"
                  : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-700 dark:hover:text-sky-400"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <Link
          to="/courses"
          className="flex shrink-0 items-center gap-2 rounded-[11px] bg-sky-500 px-4 py-[11px] text-[13px] font-extrabold text-white transition-colors hover:bg-sky-600"
        >
          <span className="hidden sm:inline">More Courses</span>
          <span className="sm:hidden">More</span>
          <ArrowRight className="size-4" />
        </Link>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleCourses.length > 0 ? (
          visibleCourses.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))
        ) : (
          <p className="col-span-full py-10 text-center text-slate-500">
            No courses found.
          </p>
        )}
      </div>
    </section>
  );
}
