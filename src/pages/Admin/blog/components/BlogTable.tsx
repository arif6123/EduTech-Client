import { BookOpen, Eye, Heart, MessageSquare, Calendar, ExternalLink, Trash2 } from "lucide-react";
import { Link } from "react-router";
import type { IBlog } from "@/redux/features/blog/blog.type";

interface BlogTableProps {
  blogs: IBlog[];
  onViewLikes: (blog: IBlog) => void;
  onViewComments: (blog: IBlog) => void;
  onDeleteBlog: (blogId: string, blogTitle: string) => void;
}

export default function BlogTable({
  blogs,
  onViewLikes,
  onViewComments,
  onDeleteBlog,
}: BlogTableProps) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3.5 px-4">Article</th>
              <th className="py-3.5 px-4">Category</th>
              <th className="py-3.5 px-4">Visibility</th>
              <th className="py-3.5 px-4">Views</th>
              <th className="py-3.5 px-4 text-center">Likes</th>
              <th className="py-3.5 px-4 text-center">Comments</th>
              <th className="py-3.5 px-4">Created Date</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {blogs.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-12 text-center text-slate-400">
                  <BookOpen className="w-8 h-8 mx-auto mb-2 opacity-50 stroke-1" />
                  <p className="font-medium text-sm">No blogs found.</p>
                </td>
              </tr>
            ) : (
              blogs.map((blog) => {
                const totalLikes = blog._count?.likes ?? 0;
                const totalComments = blog._count?.comments ?? 0;
                const formattedDate = blog.createdAt
                  ? new Date(blog.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })
                  : "N/A";

                return (
                  <tr
                    key={blog.id}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-800/40 transition-colors group"
                  >
                    {/* Article Info */}
                    <td className="py-3.5 px-4 max-w-sm">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            blog.coverImage ||
                            "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=400&q=80"
                          }
                          alt={blog.title}
                          className="w-14 h-11 rounded-lg object-cover shadow-2xs shrink-0 border border-slate-100 dark:border-slate-800"
                        />
                        <div className="min-w-0">
                          <h4 className="font-semibold text-slate-900 dark:text-white truncate group-hover:text-[#0ea5e9] transition-colors">
                            {blog.title}
                          </h4>
                          <div className="flex items-center gap-2 mt-0.5">
                            <span className="text-xs text-slate-400 truncate">
                              By {blog.author?.name || "Admin"}
                            </span>
                            {blog.isPinned && (
                              <span className="text-[10px] bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 px-1.5 py-0.2 rounded font-semibold shrink-0">
                                Pinned
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Category */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="inline-block px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                        {blog.category}
                      </span>
                    </td>

                    {/* Visibility */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      {blog.visibility === "PUBLIC" ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400 border border-emerald-100 dark:border-emerald-900">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          Public
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400 border border-amber-100 dark:border-amber-900">
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                          Private
                        </span>
                      )}
                    </td>

                    {/* Views */}
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        <span>{(blog.viewsCount || 0).toLocaleString()}</span>
                      </div>
                    </td>

                    {/* Likes Action */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => onViewLikes(blog)}
                        title="Click to see like statistics"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 hover:bg-rose-100 dark:hover:bg-rose-900/60 border border-rose-100 dark:border-rose-900/60 transition-colors cursor-pointer"
                      >
                        <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                        <span>{totalLikes}</span>
                      </button>
                    </td>

                    {/* Comments Action */}
                    <td className="py-3.5 px-4 text-center whitespace-nowrap">
                      <button
                        onClick={() => onViewComments(blog)}
                        title="Click to view & moderate comments"
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 hover:bg-sky-100 dark:hover:bg-sky-900/60 border border-sky-100 dark:border-sky-900/60 transition-colors cursor-pointer"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-sky-500" />
                        <span>{totalComments}</span>
                        <span className="text-[10px] opacity-75 underline decoration-dotted">
                          View
                        </span>
                      </button>
                    </td>

                    {/* Created Date */}
                    <td className="py-3.5 px-4 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        <span>{formattedDate}</span>
                      </div>
                    </td>

                    {/* Action Buttons */}
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/blogs/${blog.id}`}
                          title="Open public blog page"
                          className="p-1.5 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => onDeleteBlog(blog.id, blog.title)}
                          title="Delete blog"
                          className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-lg transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
