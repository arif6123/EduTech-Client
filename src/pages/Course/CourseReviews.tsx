import { Button } from "@/components/ui/button";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";
import {
  useCreateReviewMutation,
  useDeleteReviewMutation,
  useGetCourseReviewsQuery,
  useGetMyCourseReviewQuery,
  useUpdateReviewMutation,
} from "@/redux/features/review/review.api";
import type { ICourseReview } from "@/redux/features/review/review.types";
import { LoaderCircle, MessageSquareText, Star, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { toast } from "sonner";

type CourseReviewsProps = {
  courseId: string;
};

type RequestError = {
  data?: { message?: string } | string;
  error?: string;
  message?: string;
};

const getErrorMessage = (error: unknown, fallback: string) => {
  const requestError = error as RequestError;
  if (typeof requestError?.data === "string") return requestError.data;
  return (
    requestError?.data?.message ||
    requestError?.error ||
    requestError?.message ||
    fallback
  );
};

const getReviewId = (review?: ICourseReview | null) =>
  review?.id || review?._id || "";

const getReviewUser = (review: ICourseReview) =>
  review.user || review.student || review.author;

const formatReviewDate = (value?: string) => {
  if (!value) return "Recently";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Recently";
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
};

function StarRating({
  value,
  onChange,
  readonly = false,
  size = "normal",
}: {
  value: number;
  onChange?: (rating: number) => void;
  readonly?: boolean;
  size?: "small" | "normal" | "large";
}) {
  const [hovered, setHovered] = useState(0);
  const iconClass =
    size === "large" ? "size-7" : size === "small" ? "size-3.5" : "size-5";

  return (
    <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => {
        const isActive = star <= (hovered || value);
        return (
          <button
            key={star}
            type="button"
            disabled={readonly}
            onClick={() => onChange?.(star)}
            onMouseEnter={() => !readonly && setHovered(star)}
            onMouseLeave={() => !readonly && setHovered(0)}
            className={`rounded-sm ${readonly ? "cursor-default" : "cursor-pointer transition-transform hover:scale-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"}`}
            aria-label={readonly ? undefined : `Rate ${star} out of 5`}
          >
            <Star
              className={`${iconClass} ${
                isActive
                  ? "fill-amber-400 text-amber-400"
                  : "fill-transparent text-slate-300 dark:text-slate-600"
              }`}
            />
          </button>
        );
      })}
    </div>
  );
}

export default function CourseReviews({ courseId }: CourseReviewsProps) {
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState("");

  const { data: userResponse, isLoading: isUserLoading } = useUserInfoQuery(undefined);
  const currentUser = userResponse?.data?.user || userResponse?.data;
  const isAuthenticated = Boolean(currentUser?.id || currentUser?._id || currentUser?.email);

  const {
    data: reviewsResponse,
    isLoading: isReviewsLoading,
    isError: isReviewsError,
    refetch: refetchReviews,
  } = useGetCourseReviewsQuery(courseId);
  const { data: myReviewResponse } = useGetMyCourseReviewQuery(courseId, {
    skip: !isAuthenticated,
  });
  const [createReview, { isLoading: isCreating }] = useCreateReviewMutation();
  const [updateReview, { isLoading: isUpdating }] = useUpdateReviewMutation();
  const [deleteReview, { isLoading: isDeleting }] = useDeleteReviewMutation();

  const reviewPayload = reviewsResponse?.data;
  const reviews = useMemo(() => {
    if (Array.isArray(reviewPayload)) return reviewPayload;
    return reviewPayload?.reviews || reviewPayload?.items || [];
  }, [reviewPayload]);

  const myReviewPayload = myReviewResponse?.data;
  const myReview = useMemo<ICourseReview | null>(() => {
    if (!myReviewPayload) return null;
    if ("review" in myReviewPayload) return myReviewPayload.review || null;
    if ("rating" in myReviewPayload && "message" in myReviewPayload) {
      return myReviewPayload;
    }
    return null;
  }, [myReviewPayload]);

  useEffect(() => {
    if (myReview) {
      setRating(Number(myReview.rating) || 0);
      setMessage(myReview.message || "");
    } else {
      setRating(0);
      setMessage("");
    }
  }, [myReview]);

  const averageRating = useMemo(() => {
    if (!Array.isArray(reviewPayload) && reviewPayload?.averageRating != null) {
      return Number(reviewPayload.averageRating) || 0;
    }
    if (reviews.length === 0) return 0;
    return reviews.reduce((total, review) => total + Number(review.rating || 0), 0) /
      reviews.length;
  }, [reviewPayload, reviews]);

  const totalReviews =
    (!Array.isArray(reviewPayload) &&
      (reviewPayload?.totalReviews ?? reviewPayload?.total)) ||
    reviews.length;
  const isSaving = isCreating || isUpdating;
  const myReviewId = getReviewId(myReview);
  const ratingBreakdown = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter(
      (review) => Math.round(Number(review.rating) || 0) === star
    ).length;
    return {
      star,
      percentage: reviews.length > 0 ? Math.round((count / reviews.length) * 100) : 0,
    };
  });

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!isAuthenticated) {
      toast.error("Please sign in to review this course");
      return;
    }
    if (rating < 1) {
      toast.error("Please choose a rating");
      return;
    }
    if (!message.trim()) {
      toast.error("Please write a short review");
      return;
    }

    try {
      if (myReviewId) {
        await updateReview({
          reviewId: myReviewId,
          courseId,
          rating,
          message: message.trim(),
        }).unwrap();
        toast.success("Your review was updated");
      } else {
        await createReview({
          courseId,
          rating,
          message: message.trim(),
        }).unwrap();
        toast.success("Your review was published");
      }
    } catch (error) {
      toast.error(
        getErrorMessage(
          error,
          "Unable to save your review. Only enrolled students can submit reviews."
        )
      );
    }
  };

  const handleDelete = async () => {
    if (!myReviewId) return;
    if (!window.confirm("Delete your review? This action cannot be undone.")) return;

    try {
      await deleteReview({ reviewId: myReviewId, courseId }).unwrap();
      setRating(0);
      setMessage("");
      toast.success("Your review was deleted");
    } catch (error) {
      toast.error(getErrorMessage(error, "Unable to delete your review"));
    }
  };

  return (
    <div>
      <section className="grid gap-6 border-b border-slate-200 pb-6 dark:border-slate-800 sm:grid-cols-[150px_minmax(0,1fr)]">
        <div className="flex min-h-32 flex-col items-center justify-center rounded-2xl border border-sky-200 bg-sky-50 p-5 text-center dark:border-sky-900/70 dark:bg-sky-950/40">
          <strong className="text-[39px] font-bold leading-none tracking-[-0.04em] text-slate-900 dark:text-white">
            {averageRating.toFixed(1)}
          </strong>
          <div className="mt-2 flex justify-center">
            <StarRating value={Math.round(averageRating)} readonly />
          </div>
          <p className="mt-1.5 text-[10px] text-slate-500 dark:text-slate-400">
            {totalReviews} verified {totalReviews === 1 ? "review" : "reviews"}
          </p>
        </div>

        <div className="flex flex-col justify-center gap-2">
          {ratingBreakdown.map(({ star, percentage }) => (
            <div
              key={star}
              className="grid grid-cols-[34px_minmax(0,1fr)_32px] items-center gap-2 text-[10px] text-slate-500 dark:text-slate-400"
            >
              <span>{star} star</span>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-amber-400 transition-[width] duration-500"
                  style={{ width: `${percentage}%` }}
                />
              </div>
              <span className="text-right">{percentage}%</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-5 dark:border-slate-800 dark:bg-slate-950/40">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {myReview ? "Your Review" : "Rate This Course"}
            </h3>
            <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
              Help other students make an informed decision.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {isAuthenticated && !isUserLoading && (
              <StarRating value={rating} onChange={setRating} size="large" />
            )}
            {myReviewId && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={isDeleting}
                onClick={handleDelete}
                className="cursor-pointer rounded-lg text-red-600 hover:border-red-200 hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-950/40"
              >
                {isDeleting ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  <Trash2 className="size-4" />
                )}
                <span className="hidden sm:inline">Delete</span>
              </Button>
            )}
          </div>
        </div>

        {isUserLoading ? (
          <div className="mt-4 h-24 animate-pulse rounded-xl bg-slate-200/70 dark:bg-slate-800" />
        ) : isAuthenticated ? (
          <form className="mt-4" onSubmit={handleSubmit}>
            <textarea
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="What did you find most useful about this course?"
              rows={3}
              className="w-full resize-none rounded-xl border border-slate-300 bg-white px-3.5 py-3 text-sm leading-6 text-slate-800 outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/15 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
            />
            <div className="mt-3 flex items-center justify-between gap-3">
              <p className="text-[10px] text-slate-400">
                Only enrolled students can publish reviews.
              </p>
              <Button
                type="submit"
                disabled={isSaving}
                className="cursor-pointer rounded-lg bg-sky-500 text-white hover:bg-sky-600"
              >
                {isSaving && <LoaderCircle className="size-4 animate-spin" />}
                {myReview ? "Update Review" : "Submit Review"}
              </Button>
            </div>
          </form>
        ) : (
          <div className="mt-4 rounded-xl border border-dashed border-slate-300 bg-white p-5 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
            <Link to="/login" className="font-semibold text-sky-600 hover:text-sky-700">
              Sign in
            </Link>{" "}
            to review this course. Reviews can be submitted after enrollment.
          </div>
        )}
      </section>

      <section className="mt-7">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Student Reviews
          </h3>
          {isReviewsError ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => refetchReviews()}
              className="cursor-pointer rounded-lg"
            >
              Try Again
            </Button>
          ) : (
            <span className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-[10px] text-slate-500 dark:border-slate-800 dark:text-slate-400">
              Most recent ↓
            </span>
          )}
        </div>

        {isReviewsLoading ? (
          <div className="mt-4 space-y-3">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="h-32 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800"
              />
            ))}
          </div>
        ) : isReviewsError ? (
          <div className="mt-4 rounded-2xl border border-red-200 bg-red-50 p-6 text-center text-sm text-red-700 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-300">
            Reviews could not be loaded right now.
          </div>
        ) : reviews.length === 0 ? (
          <div className="mt-4 flex min-h-52 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 p-6 text-center dark:border-slate-700">
            <MessageSquareText className="size-10 text-slate-300 dark:text-slate-600" />
            <h4 className="mt-3 font-semibold text-slate-800 dark:text-slate-200">
              No reviews yet
            </h4>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Be the first enrolled student to share an experience.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {reviews.map((review, index) => {
              const user = getReviewUser(review);
              const name = user?.name || "Student";
              const photo = user?.photo || user?.profilePhoto || user?.picture;
              const initials = name
                .split(" ")
                .map((part) => part[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <article
                  key={getReviewId(review) || `${name}-${index}`}
                  className="rounded-xl border border-slate-200 p-4 dark:border-slate-800"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      {photo ? (
                        <img
                          src={photo}
                          alt={name}
                          className="size-9 rounded-full object-cover"
                        />
                      ) : (
                        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sky-100 text-[10px] font-bold text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                          {initials || "S"}
                        </span>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                          {name}
                        </p>
                        <p className="text-xs text-slate-400">
                          {formatReviewDate(review.createdAt)}
                        </p>
                      </div>
                    </div>
                    <StarRating value={Number(review.rating) || 0} readonly size="small" />
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600 dark:text-slate-300">
                    {review.message}
                  </p>
                </article>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
