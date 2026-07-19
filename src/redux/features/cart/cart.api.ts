import { baseApi } from "@/redux/baseApi";

export const cartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // ----------- COURSE -------------
    addCourseCart: builder.mutation({
      query: (courseId) => ({
        url: "/cart/course/add",
        method: "POST",
        data: courseId,
      }),
      invalidatesTags: ["CART"],
    }),

    getCourseCart: builder.query({
      query: () => ({
        url: "/cart/course/me",
        method: "GET",
      }),
      providesTags: ["CART"],
    }),

    deleteCourseCart: builder.mutation({
      query: (courseId) => ({
        url: `/cart/course/remove/${courseId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["CART"],
    }),

    // ----------- BOOK -------------
    addBookCart: builder.mutation({
      query: (bookCartInfo) => ({
        url: "/cart/book/add",
        method: "POST",
        data: bookCartInfo,
      }),
      invalidatesTags: ["BOOKCART"],
    }),

    removeBookFromCart: builder.mutation<void, string>({
      query: (bookId) => ({
        url: `/cart/book/remove/${bookId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["BOOKCART"],
    }),

    updateBookCart: builder.mutation({
      query: (payload: { bookId: string; quantity: number }) => ({
        url: "/cart/book/update",
        method: "PATCH",
        data: payload,
      }),
      invalidatesTags: ["BOOKCART"],
    }),

    getBookCart: builder.query({
      query: () => ({
        url: "/cart/book/me",
        method: "GET",
      }),
      providesTags: ["BOOKCART"],
    }),
  }),
});

export const {
  useGetCourseCartQuery,
  useAddCourseCartMutation,
  useDeleteCourseCartMutation,

  useGetBookCartQuery,
  useAddBookCartMutation,
  useRemoveBookFromCartMutation,
  useUpdateBookCartMutation,
} = cartApi;