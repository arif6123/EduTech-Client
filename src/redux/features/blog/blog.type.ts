// ==========================================
// 1. Core Blog Models & Relationships
// ==========================================

export interface IBlogAuthor {
  id: string;
  name: string;
  picture?: string | null;
  email?: string;
}

export interface IBlogCommentUser {
  id: string;
  name: string;
  picture?: string | null;
}

export interface IBlogComment {
  id: string;
  userId: string;
  blogId: string;
  content: string;
  createdAt: string;
  updatedAt: string;
  user: IBlogCommentUser;
}

export interface IBlog {
  id: string;
  title: string;
  content: string;
  coverImage?: string | null;
  category: string;
  tags: string[];
  isEveryoneTagged: boolean;
  visibility: "PUBLIC" | "PRIVATE";
  isPinned: boolean;
  pinnedUntil?: string | null;
  viewsCount: number;
  authorId: string;
  createdAt: string;
  updatedAt: string;
  author: IBlogAuthor;
  comments?: IBlogComment[];
  _count: {
    likes: number;
    comments: number;
  };
  isLikedByMe?: boolean;
}

// ==========================================
// 2. Request Payloads & Query Parameters
// ==========================================

// GET /api/blogs query parameters
export interface IGetAllBlogsParams {
  searchTerm?: string;
  category?: string;
  visibility?: "PUBLIC" | "PRIVATE";
}

// POST /api/blogs
export interface ICreateBlogPayload {
  title: string;
  content: string;
  category: string;
  coverImage?: string;
  tags?: string[];
  visibility?: "PUBLIC" | "PRIVATE";
  isEveryoneTagged?: boolean;
}

// PATCH /api/blogs/:id
export interface IUpdateBlogPayload {
  id: string;
  data: Partial<ICreateBlogPayload>;
}

// POST /api/blogs/:id/comment
export interface IAddCommentPayload {
  blogId: string;
  content: string;
}

// DELETE /api/blogs/comment/:commentId
export interface IDeleteCommentPayload {
  commentId: string;
  blogId?: string;
}

// PATCH /api/blogs/:id/pin
export interface IPinBlogPayload {
  id: string;
  isPinned?: boolean;
  pinnedUntil?: string | null;
}

// ==========================================
// 3. Response Wrappers
// ==========================================

export interface IApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface IToggleLikeResponse {
  isLiked: boolean;
  totalLikes: number;
}
