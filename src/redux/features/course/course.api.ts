import { baseApi } from "@/redux/baseApi";
import type { ITranscriptItem } from "@/pages/CoursePlayer/coursePlayer.types";
import type {
  ICourseApiResponse,
  ICourseQueryParams,
  ICourseLearnApiResponse,
} from "./course.type";

export const courseApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Student course learning portal data (modules, current lesson, progress)
    getCourseLearn: builder.query<
      ICourseLearnApiResponse,
      { courseId: string; lessonId?: string }
    >({
      query: ({ courseId, lessonId }) => ({
        url: `/courses/${courseId}/learn`,
        method: "GET",
        params: lessonId ? { lessonId } : undefined,
      }),
      providesTags: ["COURSE"],
    }),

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

    // Update existing course (Admin)
    updateCourse: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/courses/${id}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Upload video file directly to Cloudinary via server
    uploadVideo: builder.mutation<any, FormData>({
      query: (formData) => ({
        url: "/upload/video",
        method: "POST",
        data: formData,
      }),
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
    createLesson: builder.mutation<any, { section: string; title: string; videoUrl: string; duration?: string; durationSeconds?: number; order: number; isPreview?: boolean }>({
      query: (data) => ({
        url: "/lessons/create",
        method: "POST",
        data,
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Update existing video lesson
    updateLesson: builder.mutation<any, { id: string; data: any }>({
      query: ({ id, data }) => ({
        url: `/lessons/${id}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Delete a video lesson
    deleteLesson: builder.mutation<any, string>({
      query: (id) => ({
        url: `/lessons/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Get lesson transcript
    getLessonTranscript: builder.query<{ success: boolean; data: ITranscriptItem[] }, string>({
      query: (lessonId) => ({
        url: `/lessons/${lessonId}/transcript`,
        method: "GET",
      }),
      providesTags: ["COURSE"],
    }),

    // Update lesson transcript
    updateLessonTranscript: builder.mutation<any, { lessonId: string; transcript: any }>({
      query: ({ lessonId, transcript }) => ({
        url: `/lessons/${lessonId}/transcript`,
        method: "PATCH",
        data: { transcript },
      }),
      invalidatesTags: ["COURSE"],
    }),

    // Ask AI course tutor about lesson
    askLessonAI: builder.mutation<
      { success: boolean; data: { reply: string; timestamp: string } },
      {
        lessonId: string;
        message: string;
        conversationHistory?: Array<{ role: string; content: string }>;
      }
    >({
      query: ({ lessonId, ...body }) => ({
        url: `/lessons/${lessonId}/chat`,
        method: "POST",
        data: body,
      }),
    }),
  }),
});

export const {
  useGetCourseLearnQuery,
  useAllCoursesQuery,
  useSingleCourseQuery,
  useGetFullCourseQuery,
  useCreateCourseMutation,
  useUpdateCourseMutation,
  useDeleteCourseMutation,
  useUploadVideoMutation,
  useCreateSectionMutation,
  useCreateLessonMutation,
  useUpdateLessonMutation,
  useDeleteLessonMutation,
  useGetLessonTranscriptQuery,
  useUpdateLessonTranscriptMutation,
  useAskLessonAIMutation,
} = courseApi;