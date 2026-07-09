import { Button } from "@/components/ui/button";
import { CourseProgressBar } from "./components/CourseProgressBar";
import { Link } from "react-router";
import { useGetMyCoursesQuery } from "@/redux/features/payment/payment.api";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";
import { BookOpen, Loader2 } from "lucide-react";

export default function EnrolledCourse() {
  // 1. Fetch logged-in user profile information
  const { data: userData } = useUserInfoQuery(undefined);
  const userName = userData?.data?.name || "Learner";

  // 2. Fetch enrolled courses for the logged-in student
  const { data: myCoursesData, isLoading, isError } = useGetMyCoursesQuery();

  // 3. Format and flatten courses list from response
  const rawData = myCoursesData?.data || [];
  const enrolledCourses = Array.isArray(rawData)
    ? rawData.flatMap((item: any) => {
        if (item.courses && Array.isArray(item.courses)) {
          return item.courses.map((c: any) => ({
            ...c.course,
            courseId: c.courseId || c.course?._id || c.course?.id || c._id,
            instructorName: c.course?.instructor?.name || c.course?.instructor || "EduTech BD",
          }));
        }
        if (item.course) {
          return [{
            ...item.course,
            courseId: item.courseId || item.course?._id || item.course?.id || item._id,
            instructorName: item.course?.instructor?.name || item.course?.instructor || "EduTech BD",
          }];
        }
        return [{
          ...item,
          courseId: item._id || item.id,
          instructorName: item.instructor?.name || item.instructor || "EduTech BD",
        }];
      })
    : [];

  return (
    <div className="max-w-7xl mx-auto my-12 px-4 md:px-6">
      {/* Header and student welcome greeting */}
      <div>
        <h1 className="text-2xl font-semibold">
          Welcome back <span className="font-bold text-sky-500">{userName}</span>, Ready for your next lesson?
        </h1>
        <div className="h-[2px] bg-sky-500 mt-6"></div>
      </div>

      {/* Loading state indicator */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20 gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500" />
          <p className="text-sm text-gray-500">Loading your enrolled courses...</p>
        </div>
      )}

      {/* Error state */}
      {!isLoading && isError && (
        <div className="my-8 p-6 bg-red-50 border border-red-200 rounded-2xl text-center text-red-600">
          Failed to load enrolled courses. Please ensure you are logged in.
        </div>
      )}

      {/* Empty state (when student has no enrolled courses) */}
      {!isLoading && !isError && enrolledCourses.length === 0 && (
        <div className="border border-dashed border-gray-200 bg-white rounded-2xl p-12 text-center my-8 shadow-xs">
          <div className="w-14 h-14 bg-sky-50 text-sky-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <BookOpen className="w-7 h-7" />
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">No Enrolled Courses Found</h2>
          <p className="text-sm text-gray-500 max-w-md mx-auto mb-6">
            You haven't enrolled in any courses yet. Explore our top-rated courses and start learning today!
          </p>
          <Link to="/courses">
            <Button className="bg-sky-600 hover:bg-sky-700 text-white rounded-xl px-6 py-2.5">
              Browse Courses
            </Button>
          </Link>
        </div>
      )}

      {/* Enrolled course cards list */}
      {!isLoading && !isError && enrolledCourses.length > 0 && (
        <div className="space-y-6 mt-8">
          {enrolledCourses.map((course: any, index: number) => {
            const courseId = course.courseId || course._id;
            const thumbnail = course.thumbnail || "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600";
            const title = course.title || "Course Title";
            const instructor = course.instructorName || "EduTech BD";

            return (
              <div
                key={courseId || index}
                className="border border-gray-100 bg-white p-6 md:p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row items-center md:items-start gap-8"
              >
                {/* Course thumbnail */}
                <div className="w-full md:w-[368px] h-[210px] flex-shrink-0 overflow-hidden rounded-2xl bg-gray-100">
                  <img
                    className="w-full h-full object-cover rounded-2xl"
                    src={thumbnail}
                    alt={title}
                  />
                </div>

                {/* Course information and action buttons */}
                <div className="space-y-4 w-full">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 line-clamp-2">
                      {title}
                    </h2>
                    <p className="text-base font-medium text-gray-500 mt-1">
                      {instructor}
                    </p>
                  </div>

                  {/* Course Progress Bar */}
                  <div className="max-w-md">
                    <CourseProgressBar />
                  </div>

                  {/* Action buttons */}
                  <div className="flex flex-wrap gap-4 pt-2">
                    <Link to={`/courses/enrolled/${courseId}`}>
                      <Button className="rounded-full text-base px-6 py-5 bg-sky-600 hover:bg-sky-700 text-white font-medium cursor-pointer">
                        Continue Course
                      </Button>
                    </Link>

                    <Link to={`/courses/${courseId}`}>
                      <Button
                        variant="secondary"
                        className="rounded-full text-base px-6 py-5 bg-slate-100 hover:bg-slate-200 text-gray-800 font-medium cursor-pointer"
                      >
                        Course Outline
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
