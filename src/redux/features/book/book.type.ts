/* eslint-disable @typescript-eslint/no-explicit-any */

export interface IBookQueryParams {
  page?: number;
  limit?: number;
  searchTerm?: string;
  category?: string;
  copyType?: string;
  language?: string;
  author?: string;
  minPrice?: number;
  maxPrice?: number;
  minRating?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface IBookMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface IBookItem {
  id: string;
  _id?: string;
  title: string;
  author: string;
  image: string;
  softPrice: number;
  hardPrice: number;
  details: string;
  copyType: "Softcopy" | "Hardcopy" | string;
  category: string;
  language: string;
  publishedDate?: string;
  stock: number;
  rating: number;
  createdAt?: string;
  updatedAt?: string;
  [key: string]: any;
}

export interface IBookApiResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta?: IBookMeta;
  data: IBookItem[];
}
