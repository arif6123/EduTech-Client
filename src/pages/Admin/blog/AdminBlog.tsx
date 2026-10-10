import { useState, useMemo } from "react";
import { Plus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  useGetAllBlogsQuery,
  useCreateBlogMutation,
  useDeleteBlogMutation,
} from "@/redux/features/blog/blog.api";
import type { IBlog, ICreateBlogPayload } from "@/redux/features/blog/blog.type";
import { CATEGORIES } from "./blog.constants";

import BlogStatsCards from "./components/BlogStatsCards";
import BlogFilters from "./components/BlogFilters";
import BlogTable from "./components/BlogTable";
import CreateBlogModal from "./components/CreateBlogModal";
import BlogLikesModal from "./components/BlogLikesModal";
import BlogCommentsModal from "./components/BlogCommentsModal";

export default function AdminBlog() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");

  // RTK Query: Live Fetch and Mutations
  const { data: blogsResponse, isLoading, isError, refetch } = useGetAllBlogsQuery();
  const [createBlog, { isLoading: isCreating }] = useCreateBlogMutation();
  const [deleteBlog] = useDeleteBlogMutation();

  const blogs: IBlog[] = blogsResponse?.data || [];

  // Modals state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [activeLikesBlog, setActiveLikesBlog] = useState<IBlog | null>(null);
  const [activeCommentsBlog, setActiveCommentsBlog] = useState<IBlog | null>(null);

  // Filtered blogs
  const filteredBlogs = useMemo(() => {
    return blogs.filter((blog) => {
      const matchesSearch =
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.tags?.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        blog.author?.name.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" || blog.category === selectedCategory;

      const matchesStatus =
        selectedStatus === "ALL" || blog.visibility === selectedStatus;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [blogs, searchQuery, selectedCategory, selectedStatus]);

  // Overall statistics from live data
  const stats = useMemo(() => {
    const totalBlogs = blogs.length;
    const totalLikes = blogs.reduce((acc, curr) => acc + (curr._count?.likes || 0), 0);
    const totalComments = blogs.reduce(
      (acc, curr) => acc + (curr._count?.comments || 0),
      0
    );
    const totalViews = blogs.reduce((acc, curr) => acc + (curr.viewsCount || 0), 0);
    return { totalBlogs, totalLikes, totalComments, totalViews };
  }, [blogs]);

  // Handlers
  const handleCreateBlog = async (blogData: ICreateBlogPayload) => {
    try {
      const res = await createBlog(blogData).unwrap();
      if (res?.success) {
        setIsCreateModalOpen(false);
        toast.success(res.message || "Blog article published successfully!");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || err?.message || "Failed to create blog post");
    }
  };

  const handleDeleteBlog = async (blogId: string, blogTitle: string) => {
    if (confirm(`Are you sure you want to delete "${blogTitle}"?`)) {
      try {
        const res = await deleteBlog(blogId).unwrap();
        if (res?.success) {
          toast.success(res.message || "Blog deleted successfully");
        }
      } catch (err: any) {
        toast.error(err?.data?.message || err?.message || "Failed to delete blog");
      }
    }
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Blog Management
            </h1>
            <span className="bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {blogs.length} Posts
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Create and publish articles, monitor reader engagement, view likes, and moderate comments.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0ea5e9] hover:bg-sky-600 text-white rounded-xl text-sm font-semibold shadow-xs hover:shadow-md transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4 stroke-2" />
          <span>Create New Blog</span>
        </button>
      </div>

      {/* 4 Stat Metric Cards (Computed from live data) */}
      <BlogStatsCards
        totalBlogs={stats.totalBlogs}
        totalLikes={stats.totalLikes}
        totalComments={stats.totalComments}
        totalViews={stats.totalViews}
      />

      {/* Search and Filters */}
      <BlogFilters
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        categories={CATEGORIES}
      />

      {/* Blogs Table / Loading / Error State */}
      {isLoading ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-12 flex flex-col items-center justify-center text-slate-400">
          <Loader2 className="w-8 h-8 animate-spin text-sky-500 mb-3" />
          <p className="text-sm font-medium">Fetching articles from server...</p>
        </div>
      ) : isError ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-rose-100 dark:border-rose-950 p-8 text-center">
          <p className="text-rose-500 font-semibold mb-2">Failed to load articles from the server.</p>
          <button
            onClick={() => refetch()}
            className="px-4 py-1.5 text-xs font-semibold bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-100 cursor-pointer"
          >
            Retry Fetching
          </button>
        </div>
      ) : (
        <BlogTable
          blogs={filteredBlogs}
          onViewLikes={(blog) => setActiveLikesBlog(blog)}
          onViewComments={(blog) => setActiveCommentsBlog(blog)}
          onDeleteBlog={handleDeleteBlog}
        />
      )}

      {/* Modals */}
      <CreateBlogModal
        isOpen={isCreateModalOpen}
        isLoading={isCreating}
        onClose={() => setIsCreateModalOpen(false)}
        onCreateBlog={handleCreateBlog}
      />

      <BlogLikesModal
        blog={activeLikesBlog}
        onClose={() => setActiveLikesBlog(null)}
      />

      <BlogCommentsModal
        blogId={activeCommentsBlog?.id || null}
        blogTitle={activeCommentsBlog?.title}
        onClose={() => setActiveCommentsBlog(null)}
      />
    </div>
  );
}
