import { useState, useMemo } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  Bookmark,
  Search,
  ArrowLeft,
  FileText,
  Calculator,
  FileQuestion,
  Layers,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { INITIAL_RESOURCES } from "./resource.constants";
import type { IResource, TResourceType } from "./resource.types";
import ResourceCard from "./components/ResourceCard";
import ResourcePreviewModal from "./components/ResourcePreviewModal";

const TYPE_TABS: Array<{ id: "ALL" | TResourceType; label: string; icon: any }> = [
  { id: "ALL", label: "All Saved", icon: Layers },
  { id: "HANDNOTE", label: "Handnotes", icon: FileText },
  { id: "FORMULA_SHEET", label: "Formula Sheets", icon: Calculator },
  { id: "QUESTION_BANK", label: "Question Banks", icon: FileQuestion },
];

export default function SavedResources() {
  // Use representative mock resources for initial view
  const [savedList] = useState<IResource[]>(() =>
    INITIAL_RESOURCES.slice(0, 4)
  );

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<"ALL" | TResourceType>("ALL");
  const [previewResource, setPreviewResource] = useState<IResource | null>(null);

  // Filter saved resources by search and type
  const filteredList = useMemo(() => {
    return savedList.filter((res) => {
      if (selectedType !== "ALL" && res.type !== selectedType) return false;

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = res.title.toLowerCase().includes(q);
        const matchSubject = res.subject.toLowerCase().includes(q);
        const matchChapter = (res.chapter || "").toLowerCase().includes(q);
        const matchAuthor = (res.authorName || "").toLowerCase().includes(q);
        if (!matchTitle && !matchSubject && !matchChapter && !matchAuthor) return false;
      }

      return true;
    });
  }, [savedList, selectedType, searchQuery]);

  const handleDownload = (target: IResource) => {
    window.open(target.fileUrl, "_blank", "noopener,noreferrer");
    toast.success(`Downloading "${target.title}"`);
  };

  return (
    <div className="py-6 space-y-6 px-4 max-w-7xl mx-auto">
      {/* Header and Back Navigation */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <Link
            to="/resources"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Browse All Resources</span>
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Saved Academic Resources
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/60 dark:border-sky-800/60">
              <Bookmark className="w-3 h-3 fill-current" />
              <span>{savedList.length} Saved</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Access your bookmarked handnotes, formula sheets, and solved board question banks in one place.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Type Tabs */}
        <div className="flex flex-wrap items-center gap-1">
          {TYPE_TABS.map((tab) => {
            const isActive = selectedType === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedType(tab.id)}
                className={`relative px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg ${
                  isActive
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeSavedTypeTab"
                    className="absolute bottom-0 inset-x-2 h-0.5 bg-sky-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search saved resources..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
          />
        </div>
      </div>

      {/* Saved Resource Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedType}-${searchQuery}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {filteredList.length === 0 ? (
            <div className="border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-12 text-center my-4 shadow-xs space-y-3">
              <div className="w-14 h-14 bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <Bookmark className="w-7 h-7" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {savedList.length === 0
                  ? "No Saved Resources Yet"
                  : "No Matching Saved Resources"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                {savedList.length === 0
                  ? "Save handnotes, one-page formula sheets, and question banks while browsing to access them quickly here anytime."
                  : "Try clearing your search query or switching categories to see other saved resources."}
              </p>
              <div className="pt-2">
                <Link
                  to="/resources"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Academic Resources</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredList.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  initialSaved={true}
                  onPreview={(res) => setPreviewResource(res)}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* PDF Preview Modal */}
      <ResourcePreviewModal
        resource={previewResource}
        onClose={() => setPreviewResource(null)}
        onDownload={handleDownload}
      />
    </div>
  );
}

