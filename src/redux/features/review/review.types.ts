export interface IReviewUser {
  id?: string;
  _id?: string;
  name?: string;
  email?: string;
  photo?: string | null;
  profilePhoto?: string | null;
  picture?: string | null;
}

export interface ICourseReview {
  id?: string;
  _id?: string;
  courseId?: string;
  userId?: string;
  rating: number;
  message: string;
  createdAt?: string;
  updatedAt?: string;
  user?: IReviewUser;
  student?: IReviewUser;
  author?: IReviewUser;
}

export interface IReviewCollection {
  reviews?: ICourseReview[];
  items?: ICourseReview[];
  averageRating?: number;
  totalReviews?: number;
  total?: number;
}

export interface IReviewApiResponse<T> {
  success?: boolean;
  message?: string;
  data: T;
}

export interface ICreateReviewPayload {
  courseId: string;
  rating: number;
  message: string;
}

export interface IUpdateReviewPayload {
  reviewId: string;
  courseId: string;
  rating: number;
  message: string;
}

export interface IDeleteReviewPayload {
  reviewId: string;
  courseId: string;
}
