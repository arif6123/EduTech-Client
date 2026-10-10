import React, { useState } from "react";
import { Plus, X, Tag } from "lucide-react";
import type { ICreateBlogPayload } from "@/redux/features/blog/blog.type";
import TiptapEditor from "@/components/ui/tiptap-editor";

interface CreateBlogModalProps {
  isOpen: boolean;
  onClose: () => void;
  isLoading?: boolean;
  onCreateBlog: (blogData: ICreateBlogPayload) => void;
}

const INITIAL_FORM = {
  title: "",
  category: "Technology",
  coverImage: "",
  tags: "",
  content: "",
  visibility: "PUBLIC" as "PUBLIC" | "PRIVATE",
  isEveryoneTagged: false,
};

export default function CreateBlogModal({
  isOpen,
  onClose,
  isLoading = false,
  onCreateBlog,
}: CreateBlogModalProps) {
  const [form, setForm] = useState(INITIAL_FORM);

  if (!isOpen) return null;

  const handleClose = () => {
    setForm(INITIAL_FORM);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isContentEmpty =
      !form.content || form.content.replace(/<[^>]*>/g, "").trim() === "";

    if (!form.title.trim() || isContentEmpty) return;

    onCreateBlog({
      title: form.title.trim(),
      content: form.content.trim(),
      category: form.category,
      coverImage: form.coverImage.trim() || undefined,
      tags: form.tags
        ? form.tags
            .split(",")
            .map((t) => t.trim())
            .filter(Boolean)
        : [],
      visibility: form.visibility,
      isEveryoneTagged: form.isEveryoneTagged,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl w-full max-w-3xl max-h-[92vh] flex flex-col overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-50 dark:bg-sky-950/60 text-[#0ea5e9] flex items-center justify-center">
              <Plus className="w-4 h-4 stroke-2" />
            </div>
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Create New Article
              </h3>
              <p className="text-xs text-slate-400">
                Write educational insights and publish rich-formatted articles
              </p>
            </div>
          </div>
          <button
            onClick={handleClose}
            disabled={isLoading}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 text-xs">
          {/* Title */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Article Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Mastering Modern Full-Stack Development in 2026"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none"
            />
          </div>

          {/* Category & Visibility */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none cursor-pointer"
              >
                <option value="Technology">Technology</option>
                <option value="Study Tips">Study Tips</option>
                <option value="Career & Future">Career & Future</option>
                <option value="Education News">Education News</option>
                <option value="Others">Others</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Visibility Status
              </label>
              <select
                value={form.visibility}
                onChange={(e) =>
                  setForm({
                    ...form,
                    visibility: e.target.value as "PUBLIC" | "PRIVATE",
                  })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none cursor-pointer"
              >
                <option value="PUBLIC">Public (Visible to everyone)</option>
                <option value="PRIVATE">Private (Restricted)</option>
              </select>
            </div>
          </div>

          {/* Cover Image URL & Preview */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Cover Image URL (Optional)
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                placeholder="https://images.unsplash.com/photo-..."
                value={form.coverImage}
                onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none"
              />
              {form.coverImage && (
                <img
                  src={form.coverImage}
                  alt="Preview"
                  className="w-10 h-10 rounded-lg object-cover border border-slate-200"
                />
              )}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Tags (comma separated)
            </label>
            <div className="relative">
              <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="react, web, nodejs, career"
                value={form.tags}
                onChange={(e) => setForm({ ...form, tags: e.target.value })}
                className="w-full pl-9 pr-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 outline-none"
              />
            </div>
          </div>

          {/* Tiptap Rich Text Content Editor */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Article Content *
            </label>
            <TiptapEditor
              content={form.content}
              onChange={(html) => setForm((prev) => ({ ...prev, content: html }))}
              placeholder="Write your article insights, guides, code snippets, or news here..."
            />
          </div>

          {/* Form Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={handleClose}
              disabled={isLoading}
              className="px-4 py-2 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 font-semibold cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                isLoading ||
                !form.title.trim() ||
                !form.content ||
                form.content.replace(/<[^>]*>/g, "").trim() === ""
              }
              className="px-5 py-2 rounded-xl bg-[#0ea5e9] hover:bg-sky-600 disabled:opacity-50 text-white font-semibold shadow-xs transition-colors cursor-pointer"
            >
              {isLoading ? "Publishing..." : "Publish Article"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

