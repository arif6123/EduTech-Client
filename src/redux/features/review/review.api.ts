import { baseApi } from "@/redux/baseApi";
import type {
  ICourseReview,
  ICreateReviewPayload,
  IDeleteReviewPayload,
  IReviewApiResponse,
  IReviewCollection,
  IUpdateReviewPayload,
} from "./review.types";

type ReviewListData = ICourseReview[] | IReviewCollection;
type MyReviewData = ICourseReview | { review?: ICourseReview | null } | null;

export const reviewApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCourseReviews: builder.query<IReviewApiResponse<ReviewListData>, string>({
      query: (courseId) => ({
        url: `/reviews/course/${courseId}`,
        method: "GET",
      }),
      providesTags: (_result, _error, courseId) => [
        { type: "REVIEW", id: courseId },
      ],
    }),

    getMyCourseReview: builder.query<IReviewApiResponse<MyReviewData>, string>({
      query: (courseId) => ({
        url: `/reviews/course/${courseId}/my-review`,
        method: "GET",
      }),
      providesTags: (_result, _error, courseId) => [
        { type: "REVIEW", id: `MY-${courseId}` },
      ],
    }),

    createReview: builder.mutation<
      IReviewApiResponse<ICourseReview>,
      ICreateReviewPayload
    >({
      query: (data) => ({
        url: "/reviews",
        method: "POST",
        data,
      }),
      invalidatesTags: (_result, _error, { courseId }) => [
        { type: "REVIEW", id: courseId },
        { type: "REVIEW", id: `MY-${courseId}` },
        "COURSE",
      ],
    }),

    updateReview: builder.mutation<
      IReviewApiResponse<ICourseReview>,
      IUpdateReviewPayload
    >({
      query: ({ reviewId, courseId: _courseId, ...data }) => ({
        url: `/reviews/${reviewId}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: (_result, _error, { courseId }) => [
        { type: "REVIEW", id: courseId },
        { type: "REVIEW", id: `MY-${courseId}` },
        "COURSE",
      ],
    }),

    deleteReview: builder.mutation<IReviewApiResponse<null>, IDeleteReviewPayload>({
      query: ({ reviewId }) => ({
        url: `/reviews/${reviewId}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { courseId }) => [
        { type: "REVIEW", id: courseId },
        { type: "REVIEW", id: `MY-${courseId}` },
        "COURSE",
      ],
    }),
  }),
});

export const {
  useGetCourseReviewsQuery,
  useGetMyCourseReviewQuery,
  useCreateReviewMutation,
  useUpdateReviewMutation,
  useDeleteReviewMutation,
} = reviewApi;
