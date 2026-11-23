import { createApi } from "@reduxjs/toolkit/query/react";
import axiosBaseQuery from "./axiosBaseQuery";

export const baseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: axiosBaseQuery(),
  tagTypes: [
    "USER",
    "CART",
    "BOOKCART",
    "BLOG",
    "COURSE",
    "BOOK",
    "ENROLLMENT",
    "ORDERS",
    "ADDRESS",
    "ADMIN_DASHBOARD",
    "CREDIT",
    "EXAM",
    "REVIEW",
    "CURRICULUM",
  ],
  endpoints: () => ({}),
});
