import { baseApi } from "@/redux/baseApi";
import type {
  IBlog,
  IGetAllBlogsParams,
  ICreateBlogPayload,
  IUpdateBlogPayload,
  IAddCommentPayload,
  IDeleteCommentPayload,
  IPinBlogPayload,
  IApiResponse,
  IToggleLikeResponse,
  IBlogComment,
} from "./blog.type";

export const blogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Get All Blogs
    getAllBlogs: builder.query<IApiResponse<IBlog[]>, IGetAllBlogsParams | void>({
      query: (params) => ({
        url: "/blogs",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: (result) =>
        result?.data
          ? [
              ...result.data.map(({ id }) => ({ type: "BLOG" as const, id })),
              { type: "BLOG" as const, id: "LIST" },
            ]
          : [{ type: "BLOG" as const, id: "LIST" }],
    }),

    // 2. Get Single Blog
    getSingleBlog: builder.query<IApiResponse<IBlog>, string>({
      query: (id) => ({
        url: `/blogs/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "BLOG", id }],
    }),

    // 3. Create Blog
    createBlog: builder.mutation<IApiResponse<IBlog>, ICreateBlogPayload>({
      query: (blogData) => ({
        url: "/blogs",
        method: "POST",
        data: blogData,
      }),
      invalidatesTags: [{ type: "BLOG", id: "LIST" }],
    }),

    // 4. Update Blog
    updateBlog: builder.mutation<IApiResponse<IBlog>, IUpdateBlogPayload>({
      query: ({ id, data }) => ({
        url: `/blogs/${id}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "BLOG", id },
        { type: "BLOG", id: "LIST" },
      ],
    }),

    // 5. Delete Blog
    deleteBlog: builder.mutation<IApiResponse<null>, string>({
      query: (id) => ({
        url: `/blogs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "BLOG", id },
        { type: "BLOG", id: "LIST" },
      ],
    }),

    // 6. Like / Unlike (Toggle)
    toggleLike: builder.mutation<IApiResponse<IToggleLikeResponse>, string>({
      query: (id) => ({
        url: `/blogs/${id}/like`,
        method: "POST",
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: "BLOG", id },
        { type: "BLOG", id: "LIST" },
      ],
    }),

    // 7. Add Comment
    addComment: builder.mutation<IApiResponse<IBlogComment>, IAddCommentPayload>({
      query: ({ blogId, content }) => ({
        url: `/blogs/${blogId}/comment`,
        method: "POST",
        data: { content },
      }),
      invalidatesTags: (_result, _error, { blogId }) => [
        { type: "BLOG", id: blogId },
        { type: "BLOG", id: "LIST" },
      ],
    }),

    // 8. Delete Comment
    deleteComment: builder.mutation<IApiResponse<null>, IDeleteCommentPayload>({
      query: ({ commentId }) => ({
        url: `/blogs/comment/${commentId}`,
        method: "DELETE",
      }),
      invalidatesTags: (_result, _error, { blogId }) =>
        blogId
          ? [
              { type: "BLOG", id: blogId },
              { type: "BLOG", id: "LIST" },
            ]
          : [{ type: "BLOG", id: "LIST" }],
    }),

    // 9. Pin / Unpin Blog (Admin Only)
    togglePinBlog: builder.mutation<IApiResponse<IBlog>, IPinBlogPayload>({
      query: ({ id, ...body }) => ({
        url: `/blogs/${id}/pin`,
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: "BLOG", id },
        { type: "BLOG", id: "LIST" },
      ],
    }),
  }),
});

export const {
  useGetAllBlogsQuery,
  useGetSingleBlogQuery,
  useCreateBlogMutation,
  useUpdateBlogMutation,
  useDeleteBlogMutation,
  useToggleLikeMutation,
  useAddCommentMutation,
  useDeleteCommentMutation,
  useTogglePinBlogMutation,
} = blogApi;