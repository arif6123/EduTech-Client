import { baseApi } from "@/redux/baseApi";

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    singleCourse: builder.query({
      query: (id) => ({
        url: `/courses/${id}`,
        method: "GET",
      }),
    }),

    // user info 
    allCourses: builder.query({
      query: () => ({
        url: "/courses",
        method: "GET",
      }),
    }),
  }),
});

export const {
    useAllCoursesQuery,
    useSingleCourseQuery
} = authApi;