import { useState } from "react";
import { Eye, Download, CheckCircle2, BookOpen, FileText, User, Bookmark } from "lucide-react";
import { toast } from "sonner";
import type { IResource, TResourceType } from "../resource.types";

interface ResourceCardProps {
  resource: IResource;
  initialSaved?: boolean;
  onPreview: (resource: IResource) => void;
  onDownload: (resource: IResource) => void;
}

const TYPE_BADGE_MAP: Record<
  TResourceType,
  { label: string; className: string }
> = {
  HANDNOTE: {
    label: "Handnote",
    className:
      "bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60",
  },
  FORMULA_SHEET: {
    label: "Formula Sheet",
    className:
      "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60",
  },
  QUESTION_BANK: {
    label: "Question Bank",
    className:
      "bg-violet-50 text-violet-700 border-violet-200/80 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/60",
  },
};

export default function ResourceCard({
  resource,
  initialSaved = false,
  onPreview,
  onDownload,
}: ResourceCardProps) {
  const [isSaved, setIsSaved] = useState(initialSaved);

  const typeBadge = TYPE_BADGE_MAP[resource.type];
  const classTag =
    resource.classLevel === "Class 11-12"
      ? "HSC 11-12"
      : resource.classLevel === "Class 9-10"
      ? "SSC 9-10"
      : resource.classLevel;

  const formattedDownloads =
    resource.downloadCount >= 1000
      ? `${(resource.downloadCount / 1000).toFixed(1)}k`
      : resource.downloadCount.toString();

  const handleToggleBookmark = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextStatus = !isSaved;
    setIsSaved(nextStatus);
    if (nextStatus) {
      toast.success(`Saved "${resource.title}" to your resources`);
    } else {
      toast.info(`Removed "${resource.title}" from saved resources`);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs hover:shadow-md hover:border-sky-200 dark:hover:border-sky-800/70 transition-[border-color,box-shadow] duration-200 flex flex-col justify-between gap-4 group">
      <div className="space-y-3">
        {/* Top Badges and Bookmark Button */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <span
              className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${typeBadge.className}`}
            >
              {typeBadge.label}
            </span>
            <span className="px-2.5 py-0.5 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {classTag} • {resource.subject}
              {resource.paper ? ` ${resource.paper}` : ""}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            {resource.isVerified && (
              <span
                title="Verified by Subject Teacher"
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60"
              >
                <CheckCircle2 className="w-3 h-3" />
                <span>Verified</span>
              </span>
            )}

            {/* Bookmark Action Button */}
            <button
              type="button"
              onClick={handleToggleBookmark}
              title={isSaved ? "Remove from saved resources" : "Save resource for later"}
              className={`p-1.5 rounded-lg border transition-colors cursor-pointer ${
                isSaved
                  ? "bg-sky-50 dark:bg-sky-950/60 border-sky-200 dark:border-sky-800 text-sky-600 dark:text-sky-400"
                  : "border-slate-200 dark:border-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? "fill-current" : ""}`} />
            </button>
          </div>
        </div>

        {/* Resource Title */}
        <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors leading-snug">
          {resource.title}
        </h3>

        {resource.description && (
          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
            {resource.description}
          </p>
        )}

        {/* Chapter Pill & Syllabus Year */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {resource.chapter && (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium bg-sky-50/70 dark:bg-sky-950/40 text-sky-700 dark:text-sky-300 border border-sky-100 dark:border-sky-900/50">
              <BookOpen className="w-3.5 h-3.5 shrink-0" />
              <span>{resource.chapter}</span>
            </span>
          )}
          {resource.syllabusYear && (
            <span className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border border-amber-200/60 dark:border-amber-800/50">
              Syllabus {resource.syllabusYear}
            </span>
          )}
        </div>
      </div>

      <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800">
        {/* Metadata Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
            <User className="w-3.5 h-3.5 text-sky-500" />
            <span>{resource.authorName ? `By ${resource.authorName}` : "EduTech Faculty"}</span>
          </span>
          <div className="flex items-center gap-3 text-[11px]">
            {resource.pageCount && (
              <span className="inline-flex items-center gap-1">
                <FileText className="w-3 h-3" />
                {resource.pageCount} Pages
              </span>
            )}
            <span>•</span>
            <span className="font-semibold text-slate-600 dark:text-slate-300">
              {formattedDownloads} Downloads
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => onPreview(resource)}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-sky-500" />
            <span>Preview</span>
          </button>

          <button
            type="button"
            onClick={() => onDownload(resource)}
            className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-2xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
}

