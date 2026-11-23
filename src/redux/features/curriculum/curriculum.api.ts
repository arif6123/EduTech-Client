import { baseApi } from "@/redux/baseApi";
import type {
  ICurriculumChaptersResponse,
  ICurriculumClassesResponse,
  ICurriculumSubjectsResponse,
  IValidateCurriculumTopicPayload,
  IValidateCurriculumTopicResponse,
} from "./curriculum.types";

export const curriculumApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Load only class levels backed by ingested curriculum documents.
    getCurriculumClasses: builder.query<ICurriculumClassesResponse, void>({
      query: () => ({ url: "/curriculum/classes", method: "GET" }),
      providesTags: ["CURRICULUM"],
    }),

    // Load subjects after the student chooses a class.
    getCurriculumSubjects: builder.query<ICurriculumSubjectsResponse, number>({
      query: (classLevel) => ({
        url: `/curriculum/classes/${classLevel}/subjects`,
        method: "GET",
      }),
      providesTags: ["CURRICULUM"],
    }),

    // Load stable chapter codes after class and subject are known.
    getCurriculumChapters: builder.query<
      ICurriculumChaptersResponse,
      { classLevel: number; subject: string }
    >({
      query: ({ classLevel, subject }) => ({
        url: `/curriculum/classes/${classLevel}/subjects/${encodeURIComponent(subject)}/chapters`,
        method: "GET",
      }),
      providesTags: ["CURRICULUM"],
    }),

    // Check free-text topic evidence before requesting a paid AI exam.
    validateCurriculumTopic: builder.mutation<
      IValidateCurriculumTopicResponse,
      IValidateCurriculumTopicPayload
    >({
      query: (data) => ({
        url: "/curriculum/validate-topic",
        method: "POST",
        data,
      }),
    }),
  }),
});

export const {
  useGetCurriculumClassesQuery,
  useGetCurriculumSubjectsQuery,
  useGetCurriculumChaptersQuery,
  useValidateCurriculumTopicMutation,
} = curriculumApi;
