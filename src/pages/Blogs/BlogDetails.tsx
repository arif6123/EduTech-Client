import { useState, useEffect } from "react";
import { Link, useParams } from "react-router";
import {
  Heart,
  MessageSquare,
  Eye,
  Share2,
  Bookmark,
  Pin,
  Clock,
  Send,
  Trash2,
  Check,
  ChevronRight,
  Loader2,
  ArrowLeft,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { toast } from "sonner";
import {
  useGetSingleBlogQuery,
  useGetAllBlogsQuery,
  useToggleLikeMutation,
  useAddCommentMutation,
  useDeleteCommentMutation,
} from "@/redux/features/blog/blog.api";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";

// Helper to decode entity-escaped HTML content if it was pasted as raw markup
export function formatBlogContent(content: string): string {
  if (!content) return "";

  // Check if content has entity-encoded HTML tags (e.g. &lt;h2&gt;, &lt;p&gt;, &lt;pre&gt;)
  if (/&lt;(h[1-6]|p|div|ul|ol|li|blockquote|pre|code|hr|strong|em|a|br)\b/i.test(content)) {
    const doc = new DOMParser().parseFromString(content, "text/html");
    const unescaped = doc.body.textContent || "";
    if (/<(h[1-6]|p|div|ul|ol|li|blockquote|pre|code|hr|strong|em|a|br)\b/i.test(unescaped)) {
      return unescaped;
    }
  }

  return content;
}

export default function BlogDetails() {
  const { id } = useParams<{ id: string }>();

  // Fetch real blog details by ID
  const {
    data: blogResponse,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetSingleBlogQuery(id || "", { skip: !id });

  // Fetch all blogs for related articles
  const { data: allBlogsResponse } = useGetAllBlogsQuery();

  // Fetch current user (to check comment permissions)
  const { data: meResponse } = useUserInfoQuery(undefined);
  const currentUser = meResponse?.data;

  // Mutations
  const [toggleLike, { isLoading: isLiking }] = useToggleLikeMutation();
  const [addComment, { isLoading: isAddingComment }] = useAddCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();

  const blog = blogResponse?.data;

  // Local interactive state
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);
  const [commentText, setCommentText] = useState("");

  // Sync like state when blog data loads
  useEffect(() => {
    if (blog) {
      setIsLiked(blog.isLikedByMe ?? false);
      setLikesCount(blog._count?.likes ?? 0);
    }
  }, [blog]);

  // Related articles (matching or other recent articles)
  const relatedPosts = (allBlogsResponse?.data || [])
    .filter((b) => b.id !== id)
    .slice(0, 3);

  // Like handler
  const handleLike = async () => {
    if (!blog?.id || isLiking) return;

    const previousLiked = isLiked;
    const previousCount = likesCount;
    setIsLiked(!previousLiked);
    setLikesCount(previousLiked ? Math.max(0, previousCount - 1) : previousCount + 1);

    try {
      const res = await toggleLike(blog.id).unwrap();
      if (res?.data) {
        setIsLiked(res.data.isLiked);
        setLikesCount(res.data.totalLikes);
        toast.success(res.data.isLiked ? "Article liked!" : "Article unliked");
      }
    } catch (err: any) {
      setIsLiked(previousLiked);
      setLikesCount(previousCount);
      toast.error(err?.data?.message || err?.message || "Please login to like this article");
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success("Article link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  // Add Comment handler
  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim() || !blog?.id || isAddingComment) return;

    try {
      await addComment({ blogId: blog.id, content: commentText.trim() }).unwrap();
      setCommentText("");
      toast.success("Comment posted successfully!");
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Please login to comment");
    }
  };

  // Delete Comment handler
  const handleDeleteComment = async (commentId: string) => {
    if (!blog?.id) return;
    try {
      await deleteComment({ commentId, blogId: blog.id }).unwrap();
      toast.success("Comment removed");
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to delete comment");
    }
  };

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="max-w-[1256px] mx-auto px-4 py-12 animate-pulse">
        <div className="h-4 w-40 bg-slate-200 dark:bg-slate-800 rounded mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="h-6 w-24 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-10 w-4/5 bg-slate-200 dark:bg-slate-800 rounded" />
            <div className="h-12 w-full bg-slate-100 dark:bg-slate-800 rounded-xl" />
            <div className="w-full aspect-16/9 bg-slate-200 dark:bg-slate-800 rounded-2xl my-4" />
            <div className="space-y-3">
              <div className="h-4 w-full bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-4 w-5/6 bg-slate-200 dark:bg-slate-800 rounded" />
              <div className="h-4 w-4/6 bg-slate-200 dark:bg-slate-800 rounded" />
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="h-64 bg-slate-100 dark:bg-slate-800 rounded-2xl" />
          </div>
        </div>
      </div>
    );
  }

  // Error or Not Found state
  if (isError || !blog) {
    return (
      <div className="max-w-[800px] mx-auto px-4 py-20 text-center">
        <AlertCircle className="w-12 h-12 text-rose-500 mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100 mb-2">
          Article Not Found
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-6 max-w-md mx-auto">
          {(error as any)?.data?.message ||
            "The article you are looking for may have been removed or is temporarily unavailable."}
        </p>
        <div className="flex items-center justify-center gap-3">
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 text-xs font-semibold transition-colors"
          >
            <ArrowLeft size={14} /> Back to Articles
          </Link>
          <button
            onClick={() => refetch()}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0ea5e9] hover:bg-sky-600 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <RefreshCw size={14} /> Retry
          </button>
        </div>
      </div>
    );
  }

  const formattedDate = new Date(blog.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const commentsList = blog.comments || [];
  const authorName = blog.author?.name || "Author";
  const viewsCount = blog.viewsCount ?? 0;

  // Formatted HTML content (auto-decodes if escaped)
  const formattedHtml = formatBlogContent(blog.content || "");

  // Approximate reading time
  const plainWords = formattedHtml.replace(/<[^>]+>/g, "").split(/\s+/).filter(Boolean);
  const readTime = `${Math.max(1, Math.ceil(plainWords.length / 200))} min read`;

  return (
    <div className="max-w-[1256px] mx-auto px-4 py-8">
      {/* 1. BREADCRUMBS */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6 flex-wrap">
        <Link to="/" className="hover:text-sky-500 transition-colors">
          Home
        </Link>
        <ChevronRight size={14} className="text-slate-400" />
        <Link to="/blogs" className="hover:text-sky-500 transition-colors">
          Blog
        </Link>
        <ChevronRight size={14} className="text-slate-400" />
        <span className="text-sky-600 dark:text-sky-400 font-bold">
          {blog.category}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT / CENTER: MAIN ARTICLE CONTENT (8 COLS) */}
        <article className="lg:col-span-8">
          {/* Category & Pinned Badges */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sky-500 text-xs font-bold uppercase tracking-wider">
              {blog.category}
            </span>
            {blog.isPinned && (
              <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-xs">
                <Pin size={10} className="fill-current" /> Pinned
              </span>
            )}
          </div>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight mb-5">
            {blog.title}
          </h1>

          {/* Author Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100 dark:border-border/60">
            <div className="flex items-center gap-3">
              {blog.author?.picture ? (
                <img
                  src={blog.author.picture}
                  alt={authorName}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-border"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center justify-center font-bold text-sm">
                  {authorName.charAt(0)}
                </div>
              )}
              <div>
                <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  {authorName}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{formattedDate}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {readTime}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} /> {viewsCount} views
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl border border-slate-200 dark:border-border hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                title="Share link"
              >
                {copied ? <Check size={16} className="text-emerald-500" /> : <Share2 size={16} />}
              </button>
              <button
                onClick={() => {
                  setIsBookmarked(!isBookmarked);
                  toast.success(
                    isBookmarked ? "Removed from bookmarks" : "Bookmarked for later!"
                  );
                }}
                className={`p-2 rounded-xl border border-slate-200 dark:border-border transition-colors cursor-pointer ${
                  isBookmarked
                    ? "bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border-sky-300"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
                title="Bookmark"
              >
                <Bookmark size={16} className={isBookmarked ? "fill-current" : ""} />
              </button>
            </div>
          </div>

          {/* Featured Cover Image */}
          {blog.coverImage && (
            <div className="w-full aspect-16/9 rounded-2xl overflow-hidden mb-8 shadow-xs bg-slate-100 dark:bg-slate-800">
              <img
                src={blog.coverImage}
                alt={blog.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Article Tiptap HTML Content */}
          <div
            className="tiptap text-slate-700 dark:text-slate-200 leading-relaxed text-sm sm:text-base font-normal mb-8"
            dangerouslySetInnerHTML={{ __html: formattedHtml }}
          />

          {/* Tags */}
          {Array.isArray(blog.tags) && blog.tags.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-6 mt-8 border-t border-slate-100 dark:border-border/60">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
                Tags:
              </span>
              {blog.tags.map((tag) => (
                <Link
                  key={tag}
                  to={`/blogs?searchTerm=${tag}`}
                  className="bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-sky-950/40 text-slate-600 dark:text-slate-300 hover:text-sky-500 text-xs px-3 py-1 rounded-full transition-colors font-medium"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          {/* Engagement Bar (Like button & stats) */}
          <div className="flex items-center justify-between p-4 my-8 bg-slate-50 dark:bg-card border border-slate-200 dark:border-border rounded-2xl">
            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                disabled={isLiking}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all cursor-pointer ${
                  isLiked
                    ? "bg-rose-500 text-white shadow-xs"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-border text-slate-700 dark:text-slate-200 hover:text-rose-500"
                }`}
              >
                {isLiking ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <Heart size={16} className={isLiked ? "fill-white" : ""} />
                )}
                <span>{isLiked ? "Liked" : "Like"}</span>
                <span className="opacity-80">({likesCount})</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium ml-2">
                <MessageSquare size={16} />
                <span>{commentsList.length} Comments</span>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-colors cursor-pointer"
            >
              <Share2 size={15} />
              <span>Share</span>
            </button>
          </div>

          {/* Author Box */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-6 bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl mb-12 shadow-xs">
            {blog.author?.picture ? (
              <img
                src={blog.author.picture}
                alt={authorName}
                className="w-16 h-16 rounded-full object-cover shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center justify-center font-bold text-xl shrink-0">
                {authorName.charAt(0)}
              </div>
            )}
            <div className="text-center sm:text-left flex-1">
              <span className="text-xs font-bold text-sky-500 uppercase tracking-wider">
                Written by
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {authorName}
              </h3>
              <p className="text-xs text-slate-400 mb-1">{blog.author?.email || "Instructor"}</p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                Contributing insights, guides, and practical experiences for the EduTech community.
              </p>
            </div>
          </div>

          {/* 3. COMMENTS SECTION */}
          <section className="pt-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
              <MessageSquare size={20} className="text-sky-500" />
              Comments ({commentsList.length})
            </h3>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="mb-8">
              <div className="bg-white dark:bg-card border border-slate-200 dark:border-border rounded-2xl p-4 shadow-xs">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Join the discussion... Share your thoughts or ask a question."
                  rows={3}
                  className="w-full text-sm bg-transparent outline-none resize-none placeholder:text-slate-400 text-slate-800 dark:text-slate-200"
                />
                <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-border/60 mt-2">
                  <span className="text-xs text-slate-400">
                    Be respectful & follow community rules.
                  </span>
                  <button
                    type="submit"
                    disabled={!commentText.trim() || isAddingComment}
                    className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-600 disabled:opacity-40 text-white font-semibold text-xs px-4 py-2 rounded-xl transition-all shadow-xs cursor-pointer"
                  >
                    {isAddingComment ? (
                      <Loader2 size={13} className="animate-spin" />
                    ) : (
                      <Send size={13} />
                    )}
                    <span>Post Comment</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Comment List */}
            {commentsList.length === 0 ? (
              <p className="text-xs text-slate-400 italic py-4">
                No comments yet. Be the first to share your thoughts!
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {commentsList.map((comment) => {
                  const commenterName = comment.user?.name || "User";
                  const canDelete =
                    currentUser &&
                    (currentUser.id === comment.userId || currentUser.role === "ADMIN");

                  return (
                    <div
                      key={comment.id}
                      className="p-4 bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl shadow-xs"
                    >
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div className="flex items-center gap-2.5">
                          {comment.user?.picture ? (
                            <img
                              src={comment.user.picture}
                              alt={commenterName}
                              className="w-8 h-8 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-xs">
                              {commenterName.charAt(0)}
                            </div>
                          )}
                          <div>
                            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                              {commenterName}
                            </h4>
                            <span className="text-[11px] text-slate-400">
                              {new Date(comment.createdAt).toLocaleDateString(
                                "en-US",
                                {
                                  month: "short",
                                  day: "numeric",
                                  year: "numeric",
                                }
                              )}
                            </span>
                          </div>
                        </div>

                        {canDelete && (
                          <button
                            onClick={() => handleDeleteComment(comment.id)}
                            className="text-slate-400 hover:text-rose-500 transition-colors p-1 cursor-pointer"
                            title="Delete Comment"
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-10 leading-relaxed">
                        {comment.content}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </article>

        {/* RIGHT COLUMN: SIDEBAR (4 COLS) */}
        <aside className="lg:col-span-4 sticky top-20 flex flex-col gap-6">
          {/* Related Articles */}
          <div className="bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-6 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 mb-4">
              Related Articles
            </h3>

            {relatedPosts.length === 0 ? (
              <p className="text-xs text-slate-400">No related articles found.</p>
            ) : (
              <div className="flex flex-col gap-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.id}
                    to={`/blogs/${post.id}`}
                    className="flex items-center gap-3 group"
                  >
                    <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800">
                      <img
                        src={
                          post.coverImage ||
                          "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=300&q=80"
                        }
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-sky-500 transition-colors line-clamp-2 leading-snug">
                        {post.title}
                      </h4>
                      <span className="text-[11px] text-slate-400 mt-1 block">
                        {new Date(post.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Quick Back to All Blogs Button */}
          <div className="bg-sky-50 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900/40 rounded-2xl p-5 text-center">
            <h4 className="text-sm font-bold text-sky-950 dark:text-sky-200 mb-1">
              Want more insights?
            </h4>
            <p className="text-xs text-sky-700/80 dark:text-sky-300/80 mb-4">
              Browse our full collection of tutorials, engineering articles, and study guides.
            </p>
            <Link
              to="/blogs"
              className="inline-block w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs py-2.5 rounded-xl transition-colors shadow-xs"
            >
              Back to All Articles
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
