import { baseApi } from "@/redux/baseApi";
import type {
  IGenerateAiMcqPayload,
  IGenerateAiMcqResponse,
  ISubmitExamAttemptPayload,
  ISubmitExamAttemptResponse,
  IExamHistoryQueryArgs,
  IExamHistoryResponse,
  IExamResultResponse,
  IGetScheduledExamsArgs,
  IGetScheduledExamsResponse,
  IGetScheduledExamByIdResponse,
  ICreateScheduledExamPayload,
  ICreateScheduledExamResponse,
  IRegisterScheduledExamResponse,
  IGetScheduledExamLeaderboardResponse,
  IGetScheduledExamLeaderboardArgs,
  IUpdateScheduledExamPayload,
  IUpdateScheduledExamResponse,
  IDeleteScheduledExamResponse,
  IGetGlobalLeaderboardResponse,
  IGetGlobalLeaderboardArgs,
  IGetAiProvidersResponse,
} from "./exam.types";

export const examApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Load providers and models configured by the backend allowlist.
    getAiProviders: builder.query<IGetAiProvidersResponse, void>({
      query: () => ({
        url: "/ai-mcq/providers",
        method: "GET",
      }),
    }),

    // 1. Generate AI MCQ Set (PART 2 - #7)
    // POST /api/ai-mcq/generate
    generateAiMcq: builder.mutation<IGenerateAiMcqResponse, IGenerateAiMcqPayload>({
      query: (data) => ({
        url: "/ai-mcq/generate",
        method: "POST",
        data,
      }),
      invalidatesTags: ["EXAM", "CREDIT"],
    }),

    // 2. Submit Exam Attempt (PART 4 - #11)
    // POST /api/exam-attempts/:setId/submit
    submitExamAttempt: builder.mutation<
      ISubmitExamAttemptResponse,
      ISubmitExamAttemptPayload
    >({
      query: ({ setId, answers }) => ({
        url: `/exam-attempts/${setId}/submit`,
        method: "POST",
        data: { answers },
      }),
      invalidatesTags: ["EXAM"],
    }),

    // 3. Get Exam History (ALL / SCHEDULED / AI_GENERATED)
    // GET /api/exam-attempts/history?type=...
    getExamHistory: builder.query<IExamHistoryResponse, IExamHistoryQueryArgs | void>({
      query: (args) => {
        const type = args?.type && args.type !== "ALL" ? args.type : undefined;
        return {
          url: "/exam-attempts/history",
          method: "GET",
          params: type ? { type } : undefined,
        };
      },
      providesTags: ["EXAM"],
    }),

    // 4. Get Saved Exam Result / Revision
    // GET /api/exam-attempts/:setId/result
    getExamResult: builder.query<IExamResultResponse, string>({
      query: (setId) => ({
        url: `/exam-attempts/${setId}/result`,
        method: "GET",
      }),
      providesTags: (_result, _error, setId) => [{ type: "EXAM", id: setId }],
    }),

    // 5. Get Scheduled Exams List (PART 3 - #8)
    // GET /api/scheduled-exams?subject=...&classLevel=...&status=...&sortBy=...&sortOrder=...&page=1&limit=10
    getScheduledExams: builder.query<
      IGetScheduledExamsResponse,
      IGetScheduledExamsArgs | void
    >({
      query: (args) => {
        const params: Record<string, any> = {};
        if (args?.searchTerm) params.searchTerm = args.searchTerm;
        if (args?.subject) params.subject = args.subject;
        if (args?.classLevel) params.classLevel = args.classLevel;
        if (args?.status && args.status !== "all") params.status = args.status;
        if (args?.sortBy) params.sortBy = args.sortBy;
        if (args?.sortOrder) params.sortOrder = args.sortOrder;
        if (args?.page) params.page = args.page;
        if (args?.limit) params.limit = args.limit;

        return {
          url: "/scheduled-exams",
          method: "GET",
          params: Object.keys(params).length > 0 ? params : undefined,
        };
      },
      providesTags: ["EXAM"],
    }),

    // 6. Get Scheduled Exam Questions & Details (PART 3 - #9)
    // Anti-cheating masked: GET /api/scheduled-exams/:id
    getScheduledExamById: builder.query<IGetScheduledExamByIdResponse, string>({
      query: (id) => ({
        url: `/scheduled-exams/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "EXAM", id }],
    }),

    // 7. Create New Scheduled Exam (PART 3 - #10, Admin Only)
    // POST /api/scheduled-exams
    createScheduledExam: builder.mutation<
      ICreateScheduledExamResponse,
      ICreateScheduledExamPayload
    >({
      query: (data) => ({
        url: "/scheduled-exams",
        method: "POST",
        data,
      }),
      invalidatesTags: ["EXAM"],
    }),

    // 8. Student Exam Registration (#4)
    // POST /api/scheduled-exams/:id/register
    registerScheduledExam: builder.mutation<IRegisterScheduledExamResponse, string>({
      query: (id) => ({
        url: `/scheduled-exams/${id}/register`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "EXAM", id },
        "EXAM",
      ],
    }),

    // 9. Exam Leaderboard & Student Rank (#5)
    // GET /api/scheduled-exams/:id/leaderboard?page=1&limit=20
    getScheduledExamLeaderboard: builder.query<
      IGetScheduledExamLeaderboardResponse,
      string | IGetScheduledExamLeaderboardArgs
    >({
      query: (arg) => {
        const id = typeof arg === "string" ? arg : arg.id;
        const params: Record<string, any> = {};
        if (typeof arg !== "string") {
          if (arg.page) params.page = arg.page;
          if (arg.limit) params.limit = arg.limit;
        }
        return {
          url: `/scheduled-exams/${id}/leaderboard`,
          method: "GET",
          params: Object.keys(params).length > 0 ? params : undefined,
        };
      },
      providesTags: (_result, _error, arg) => {
        const id = typeof arg === "string" ? arg : arg.id;
        return [{ type: "EXAM", id: `${id}-leaderboard` }];
      },
    }),

    // 10. Admin Update Scheduled Exam (#6)
    // PATCH /api/scheduled-exams/:id
    updateScheduledExam: builder.mutation<
      IUpdateScheduledExamResponse,
      IUpdateScheduledExamPayload
    >({
      query: ({ id, data }) => ({
        url: `/scheduled-exams/${id}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "EXAM", id },
        "EXAM",
      ],
    }),

    // 11. Admin Delete Scheduled Exam (#7)
    // DELETE /api/scheduled-exams/:id
    deleteScheduledExam: builder.mutation<IDeleteScheduledExamResponse, string>({
      query: (id) => ({
        url: `/scheduled-exams/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["EXAM"],
    }),

    // 12. Global Nationwide Leaderboard
    // GET /api/scheduled-exams/leaderboard/global
    getGlobalLeaderboard: builder.query<
      IGetGlobalLeaderboardResponse,
      IGetGlobalLeaderboardArgs | void
    >({
      query: (args) => {
        const params: Record<string, any> = {};
        if (args?.classLevel && args.classLevel !== "all") params.classLevel = args.classLevel;
        if (args?.subject && args.subject !== "all") params.subject = args.subject;
        if (args?.page) params.page = args.page;
        if (args?.limit) params.limit = args.limit;

        return {
          url: "/scheduled-exams/leaderboard/global",
          method: "GET",
          params: Object.keys(params).length > 0 ? params : undefined,
        };
      },
      providesTags: [{ type: "EXAM", id: "GLOBAL_LEADERBOARD" }],
    }),
  }),
});

export const {
  useGetAiProvidersQuery,
  useGenerateAiMcqMutation,
  useSubmitExamAttemptMutation,
  useGetExamHistoryQuery,
  useGetExamResultQuery,
  useLazyGetExamResultQuery,
  useGetScheduledExamsQuery,
  useLazyGetScheduledExamsQuery,
  useGetScheduledExamByIdQuery,
  useLazyGetScheduledExamByIdQuery,
  useCreateScheduledExamMutation,
  useRegisterScheduledExamMutation,
  useGetScheduledExamLeaderboardQuery,
  useLazyGetScheduledExamLeaderboardQuery,
  useUpdateScheduledExamMutation,
  useDeleteScheduledExamMutation,
  useGetGlobalLeaderboardQuery,
  useLazyGetGlobalLeaderboardQuery,
} = examApi;
