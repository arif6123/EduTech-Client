import { Button } from "@/components/ui/button";
import CourseTab from "@/components/ui/courseTab";
import { useAddCourseCartMutation } from "@/redux/features/cart/cart.api";
import { useSingleCourseQuery } from "@/redux/features/course/course.api";
import {
  CheckCircle,
  Clock,
  Network,
  Play,
  Timer,
  User,
  Video,
} from "lucide-react";
import { useState } from "react";
import { Link, useParams } from "react-router";
import { toast } from "sonner";

export default function CourseDetails() {
  const { id } = useParams();
  const [showModal, setShowModal] = useState(false);

  const [addCourseCart, { isLoading: isAddingToCart }] =
    useAddCourseCartMutation();

  // Validate ID: skip if falsy or literally "undefined"
  const isInvalidId = !id || id === "undefined";

  // data fetch
  const { data, isLoading, error } = useSingleCourseQuery(id as string, {
    skip: isInvalidId,
  });

  const course = data?.data;
  const thumbnail = course?.thumbnail;

  const handleEnroll = async () => {
    if (!id || id === "undefined") {
      toast.error("Invalid course ID");
      return;
    }
    try {
      await addCourseCart({ courseId: id }).unwrap();
      toast.success("Successfully enrolled, check your cart");
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong! Duplicate enroll or server error");
    }
  };

  if (isInvalidId) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
        <p className="text-gray-500 mb-6">
          The requested course URL is invalid or the course does not exist.
        </p>
        <Link
          to="/courses"
          className="px-6 py-2 bg-sky-500 text-white rounded-[4px] hover:bg-sky-600 transition"
        >
          Back to Courses
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-6">
      {isLoading ? (
        <div className="flex justify-center items-center py-20">
          <p className="text-lg text-gray-500">Loading course details...</p>
        </div>
      ) : error || !course ? (
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold mb-4">Course Not Found</h2>
          <p className="text-gray-500 mb-6">
            Unable to retrieve the course information.
          </p>
          <Link
            to="/courses"
            className="px-6 py-2 bg-sky-500 text-white rounded-[4px] hover:bg-sky-600 transition"
          >
            Back to Courses
          </Link>
        </div>
      ) : (
        <div className="">
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              {course.title}
            </h1>
            <div className="flex flex-wrap gap-6 mb-6 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-gray-500" />
                <h3>{course.studentsEnrolled ?? 0} students enrolled</h3>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-gray-500" />
                <h3>
                  Last update{" "}
                  {course.updatedAt
                    ? new Date(course.updatedAt).toLocaleDateString()
                    : "Recently"}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <Network className="w-5 h-5 text-purple-500" />
                <h3 className="text-purple-500 font-bold capitalize">
                  {course.level || "Beginner"}
                </h3>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img
                  className="w-full h-full object-cover"
                  src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
                  alt="Instructor"
                />
              </div>
              <div>
                <h1 className="text-[16px] font-bold">
                  {course.instructor?.name || "Arif"}
                </h1>
                <p className="text-[14px] text-gray-500 font-normal">
                  Lead Instructor
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row items-start gap-8 py-10">
            {/* left content  */}
            <div className="w-full lg:w-2/3">
              {/* Tab menu  */}
              <CourseTab
                courseId={id as string}
                overview={course?.overview}
                curriculum={course?.curriculum}
                instructors={course?.instructors}
              />
            </div>
            {/* end left content */}

            {/* right enroll content */}
            <div className="w-full lg:w-1/3 sticky top-6 shadow-md overflow-hidden bg-white dark:bg-black rounded-xl p-6 border border-sky-500">
              <div
                className="relative h-48 flex items-center justify-center cursor-pointer border-2 dark:border-white/25 rounded-md overflow-hidden bg-slate-900 group"
                onClick={() => setShowModal(true)}
              >
                {thumbnail && (
                  <img
                    src={thumbnail}
                    alt={course.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-300"
                  />
                )}
                <div className="absolute inset-0 bg-black/40" />
                <div className="z-10 bg-sky-500 text-white p-3 rounded-full shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-6 h-6 fill-white" />
                </div>
              </div>
              <div className="mt-6">
                <div className="text-3xl font-bold mb-6 text-sky-500">
                  {course?.price ? `${course.price} TK` : "Free"}
                </div>
                <div>
                  <Button
                    onClick={handleEnroll}
                    disabled={isAddingToCart}
                    className="btn bg-sky-500 w-full mb-4 hover:bg-sky-600 text-white font-semibold py-3"
                  >
                    {isAddingToCart ? "Adding..." : "Enroll Now"}
                  </Button>
                </div>
                <div className="space-y-3 text-sm sm:text-base font-semibold text-gray-700 dark:text-white/90">
                  <div className="flex items-center gap-2">
                    <Timer className="w-4 h-4 text-sky-500" />
                    <span>
                      {course.duration ? `${course.duration} hours` : "30 hours"}{" "}
                      on-demand video
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Video className="w-4 h-4 text-sky-500" />
                    <span>46 lectures</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-4 h-4 text-sky-500" />
                    <span>Certificate of completion</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal */}
            {showModal && (
              <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
                <div className="bg-white dark:bg-neutral-900 p-4 rounded-lg max-w-3xl w-full relative">
                  <button
                    onClick={() => setShowModal(false)}
                    className="absolute top-2 right-2 text-2xl font-bold text-gray-600 hover:text-black dark:hover:text-white"
                  >
                    &times;
                  </button>
                  <div className="aspect-video w-full mt-6">
                    <iframe
                      className="w-full h-full rounded-lg"
                      src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                      title="Course Preview Video"
                      frameBorder="0"
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              </div>
            )}
            {/* end right content */}
          </div>
        </div>
      )}
    </div>
  );
}
