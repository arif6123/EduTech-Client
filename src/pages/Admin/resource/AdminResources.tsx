import { useState, useMemo } from "react";
import { motion } from "motion/react";
import { Plus, Search } from "lucide-react";
import { toast } from "sonner";
import type { IResource, TResourceType } from "@/pages/Resources/resource.types";
import { INITIAL_RESOURCES, CLASS_LEVELS, SUBJECTS } from "@/pages/Resources/resource.constants";
import ResourceStatsCards from "./components/ResourceStatsCards";
import ResourceTable from "./components/ResourceTable";
import AdminDataPanel from "@/components/ui/admin-data-panel";
import ResourceFormModal from "./components/ResourceFormModal";

export default function AdminResources() {
  const [resources, setResources] = useState<IResource[]>(INITIAL_RESOURCES);

  // Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [filterClass, setFilterClass] = useState("All");
  const [filterSubject, setFilterSubject] = useState("All");
  const [filterType, setFilterType] = useState<"ALL" | TResourceType>("ALL");

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState<IResource | null>(null);

  const stats = useMemo(() => {
    const totalCount = resources.length;
    const verifiedCount = resources.filter((r) => r.isVerified).length;
    const publishedCount = resources.filter((r) => r.isPublished).length;
    const totalDownloads = resources.reduce((sum, r) => sum + r.downloadCount, 0);
    return { totalCount, verifiedCount, publishedCount, totalDownloads };
  }, [resources]);

  const filteredResources = useMemo(() => {
    return resources.filter((r) => {
      if (filterClass !== "All" && r.classLevel !== filterClass) return false;
      if (filterSubject !== "All" && r.subject !== filterSubject) return false;
      if (filterType !== "ALL" && r.type !== filterType) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        return (
          r.title.toLowerCase().includes(q) ||
          (r.chapter || "").toLowerCase().includes(q) ||
          r.subject.toLowerCase().includes(q) ||
          (r.authorName || "").toLowerCase().includes(q)
        );
      }

      return true;
    });
  }, [resources, filterClass, filterSubject, filterType, searchQuery]);

  const handleTogglePublished = (id: string) => {
    setResources((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const next = !item.isPublished;
          toast.success(
            next
              ? `"${item.title}" is now published`
              : `"${item.title}" moved to draft`
          );
          return { ...item, isPublished: next, updatedAt: new Date().toISOString() };
        }
        return item;
      })
    );
  };

  const handleDelete = (id: string, title: string) => {
    if (confirm(`Are you sure you want to delete "${title}"?`)) {
      setResources((prev) => prev.filter((r) => r.id !== id));
      toast.success("Resource deleted successfully");
    }
  };

  const handleSaveResource = (
    data: Omit<IResource, "id" | "downloadCount" | "updatedAt">
  ) => {
    if (editingResource) {
      setResources((prev) =>
        prev.map((item) =>
          item.id === editingResource.id
            ? {
                ...item,
                ...data,
                updatedAt: new Date().toISOString(),
              }
            : item
        )
      );
      toast.success("Academic resource updated successfully!");
    } else {
      const newRes: IResource = {
        ...data,
        id: `res-${Date.now().toString().slice(-4)}`,
        downloadCount: 0,
        updatedAt: new Date().toISOString(),
      };
      setResources((prev) => [newRes, ...prev]);
      toast.success("New academic resource added successfully!");
    }
    setIsModalOpen(false);
    setEditingResource(null);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Academic Resource Management
            </h1>
            <span className="bg-sky-100 text-sky-700 dark:bg-sky-900/60 dark:text-sky-300 text-xs font-semibold px-2.5 py-0.5 rounded-full">
              {resources.length} Files
            </span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Manage Class 8–12 Handnotes, Formula Sheets, and Solved Board Question Banks.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingResource(null);
            setIsModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-semibold shadow-xs transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Resource</span>
        </button>
      </div>

      {/* 1. KPI Stats Cards */}
      <ResourceStatsCards
        totalCount={stats.totalCount}
        verifiedCount={stats.verifiedCount}
        publishedCount={stats.publishedCount}
        totalDownloads={stats.totalDownloads}
      />

      {/* 2. Filters and Resources Panel */}
      <AdminDataPanel>
        <div className="flex min-h-[72px] flex-col items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/60 p-4 dark:border-slate-800 dark:bg-slate-900/40 lg:flex-row">
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, chapter, or author..."
              className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 text-xs text-slate-900 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex w-full flex-wrap items-center gap-2.5 lg:w-auto">
            <select
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="h-9 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {CLASS_LEVELS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls === "All" ? "All Classes" : cls}
                </option>
              ))}
            </select>

            <select
              value={filterSubject}
              onChange={(e) => setFilterSubject(e.target.value)}
              className="h-9 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              {SUBJECTS.map((sub) => (
                <option key={sub} value={sub}>
                  {sub === "All" ? "All Subjects" : sub}
                </option>
              ))}
            </select>

            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value as "ALL" | TResourceType)}
              className="h-9 cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            >
              <option value="ALL">All Types</option>
              <option value="HANDNOTE">Handnote</option>
              <option value="FORMULA_SHEET">Formula Sheet</option>
              <option value="QUESTION_BANK">Question Bank</option>
            </select>
          </div>
        </div>

        {/* Resource Management Table */}
        <ResourceTable
          resources={filteredResources}
          onTogglePublished={handleTogglePublished}
          onEdit={(res) => {
            setEditingResource(res);
            setIsModalOpen(true);
          }}
          onDelete={handleDelete}
        />
      </AdminDataPanel>

      {/* 4. Add / Edit Resource Modal */}
      <ResourceFormModal
        isOpen={isModalOpen}
        editingResource={editingResource}
        onClose={() => {
          setIsModalOpen(false);
          setEditingResource(null);
        }}
        onSave={handleSaveResource}
      />
    </motion.div>
  );
}

