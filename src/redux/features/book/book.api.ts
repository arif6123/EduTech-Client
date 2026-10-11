import { baseApi } from "@/redux/baseApi";
import type { IBookApiResponse, IBookQueryParams } from "./book.type";

export const bookApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    singleBook: builder.query({
      query: (id: string) => ({
        url: `/book/${id}`,
        method: "GET",
      }),
      providesTags: ["BOOK"],
    }),

    allBooks: builder.query<IBookApiResponse, IBookQueryParams | void>({
      query: (params) => ({
        url: "/book",
        method: "GET",
        params,
      }),
      providesTags: ["BOOK"],
    }),
  }),
});

export const {
  useAllBooksQuery,
  useSingleBookQuery,
} = bookApi;