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
import AdminDataPanel from "@/components/ui/admin-data-panel";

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
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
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

      {/* Filters and Blog Results Panel */}
      <AdminDataPanel>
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
          <div className="flex flex-col items-center justify-center p-12 text-slate-400">
            <Loader2 className="mb-3 h-8 w-8 animate-spin text-sky-500" />
            <p className="text-sm font-medium">Fetching articles from server...</p>
          </div>
        ) : isError ? (
          <div className="p-8 text-center">
            <p className="mb-2 font-semibold text-rose-500">
              Failed to load articles from the server.
            </p>
            <button
              type="button"
              onClick={() => refetch()}
              className="cursor-pointer rounded-lg bg-rose-50 px-4 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-100 dark:bg-rose-950/60 dark:text-rose-300"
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
      </AdminDataPanel>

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
