import { baseApi } from "@/redux/baseApi";
import type { ICourseApiResponse, ICourseQueryParams } from "./course.type";

export const courseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    singleCourse: builder.query({
      query: (id: string) => ({
        url: `/courses/${id}`,
        method: "GET",
      }),
    }),

    // all courses with query filtering & pagination
    allCourses: builder.query<ICourseApiResponse, ICourseQueryParams | void>({
      query: (params) => ({
        url: "/courses",
        method: "GET",
        params,
      }),
      providesTags: ["COURSE"],
    }),

    // Get full course with sections and lessons
    getFullCourse: builder.query({
      query: (id: string) => ({
        url: `/courses/${id}/full`,
        method: "GET",
      }),
      providesTags: ["COURSE"],
    }),

    // Create a new course (Admin)
    createCourse: builder.mutation<any, any>({
      query: (data) => ({
        url: "/courses/create",
        method: "POST",
        data,
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Delete a course (Admin)
    deleteCourse: builder.mutation<any, string>({
      query: (id) => ({
        url: `/courses/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Create a new module / section
    createSection: builder.mutation<any, { course: string; title: string; order: number }>({
      query: (data) => ({
        url: "/sections/create",
        method: "POST",
        data,
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Create a new video lesson
    createLesson: builder.mutation<any, { section: string; title: string; videoUrl: string; order: number; isPreview?: boolean }>({
      query: (data) => ({
        url: "/lessons/create",
        method: "POST",
        data,
      }),
      invalidatesTags: ["COURSE"],
    }),
  }),
});

export const {
  useAllCoursesQuery,
  useSingleCourseQuery,
  useGetFullCourseQuery,
  useCreateCourseMutation,
  useDeleteCourseMutation,
  useCreateSectionMutation,
  useCreateLessonMutation,
} = courseApi;