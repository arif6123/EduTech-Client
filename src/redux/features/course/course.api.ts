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
  }),
});

export const {
  useAllCoursesQuery,
  useSingleCourseQuery,
  useGetFullCourseQuery,
} = courseApi;