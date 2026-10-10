import React, { useState } from "react";
import { MessageSquare, X, Trash2, Send, Loader2 } from "lucide-react";
import {
  useGetSingleBlogQuery,
  useAddCommentMutation,
  useDeleteCommentMutation,
} from "@/redux/features/blog/blog.api";
import { toast } from "sonner";

interface BlogCommentsModalProps {
  blogId: string | null;
  blogTitle?: string;
  onClose: () => void;
}

export default function BlogCommentsModal({
  blogId,
  blogTitle,
  onClose,
}: BlogCommentsModalProps) {
  const [replyText, setReplyText] = useState("");

  // Live queries & mutations
  const { data: blogDetailRes, isLoading } = useGetSingleBlogQuery(blogId!, {
    skip: !blogId,
  });
  const [addComment, { isLoading: isPosting }] = useAddCommentMutation();
  const [deleteComment] = useDeleteCommentMutation();

  if (!blogId) return null;

  const currentBlog = blogDetailRes?.data;
  const comments = currentBlog?.comments || [];

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || isPosting) return;

    try {
      const res = await addComment({
        blogId,
        content: replyText.trim(),
      }).unwrap();

      if (res?.success) {
        toast.success("Comment added successfully!");
        setReplyText("");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to post comment");
    }
  };

  const handleDeleteComment = async (commentId: string) => {
    if (!confirm("Are you sure you want to remove this comment?")) return;

    try {
      const res = await deleteComment({ commentId, blogId }).unwrap();
      if (res?.success) {
        toast.success(res.message || "Comment removed");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to delete comment");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-xl max-h-[85vh] flex flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-sky-50 dark:bg-sky-950/60 text-[#0ea5e9] flex items-center justify-center">
              <MessageSquare className="w-5 h-5 stroke-2" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Comments & Discussions
              </h3>
              <p className="text-[11px] text-slate-400 truncate max-w-[320px]">
                {currentBlog?.title || blogTitle || "Loading article..."}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Total Comments Banner */}
        <div className="px-5 py-2.5 bg-sky-50/60 dark:bg-sky-950/20 border-b border-sky-100 dark:border-sky-900/30 flex items-center justify-between text-xs text-sky-700 dark:text-sky-400">
          <span className="font-medium">Total Reader Comments</span>
          <span className="font-bold bg-white dark:bg-slate-800 px-2 py-0.5 rounded-full shadow-2xs">
            {comments.length} Comments
          </span>
        </div>

        {/* Comments Stream */}
        <div className="p-5 overflow-y-auto space-y-3.5 flex-1">
          {isLoading ? (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin mb-2" />
              <p className="text-xs">Fetching comments from server...</p>
            </div>
          ) : comments.length === 0 ? (
            <div className="py-8 text-center text-slate-400">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 text-slate-300 stroke-1" />
              <p className="text-xs font-medium">No comments posted under this article yet.</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div
                key={comment.id}
                className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 flex flex-col gap-2"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-sky-500 text-white text-[11px] font-bold flex items-center justify-center shrink-0 shadow-2xs">
                      {(comment.user?.name || "User")
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase()}
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-slate-900 dark:text-white">
                          {comment.user?.name || "Reader"}
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-400 block">
                        {comment.createdAt
                          ? new Date(comment.createdAt).toLocaleDateString()
                          : "Recently"}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleDeleteComment(comment.id)}
                    title="Delete Comment"
                    className="p-1 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Comment Text */}
                <p className="text-xs text-slate-700 dark:text-slate-200 pl-10 leading-relaxed">
                  {comment.content}
                </p>
              </div>
            ))
          )}
        </div>

        {/* Admin Response Input Area */}
        <form
          onSubmit={handleReplySubmit}
          className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-850 flex items-center gap-2"
        >
          <input
            type="text"
            placeholder="Post an official response..."
            value={replyText}
            disabled={isPosting}
            onChange={(e) => setReplyText(e.target.value)}
            className="flex-1 px-3.5 py-2 text-xs bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500"
          />
          <button
            type="submit"
            disabled={isPosting}
            className="p-2 bg-[#0ea5e9] hover:bg-sky-600 disabled:opacity-50 text-white rounded-xl cursor-pointer transition-colors shrink-0"
            title="Post Comment"
          >
            {isPosting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          </button>
        </form>
      </div>
    </div>
  );
}
