/* eslint-disable @typescript-eslint/no-explicit-any */

export interface ICourseQueryParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
  subject?: string;
  classLevel?: string;
  level?: string;
  language?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface ICourseMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface ICourseItem {
  id?: string;
  _id?: string;
  title: string;
  category: string;
  subject: string;
  language: string;
  classLevel: string;
  studentsEnrolled: number;
  level: string;
  duration: number;
  price: number;
  thumbnail: string;
  tags?: string[];
  averageRating?: number;
  overview?: {
    description?: string;
    requirements?: string[];
    whatYouWillLearn?: string[];
  };
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface ICourseApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta?: ICourseMeta;
  data: ICourseItem[];
}
