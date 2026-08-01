import { Edit3, Trash2, CheckCircle2, XCircle, ExternalLink, FolderOpen } from "lucide-react";
import type { IResource, TResourceType } from "@/pages/Resources/resource.types";

interface ResourceTableProps {
  resources: IResource[];
  onTogglePublished: (id: string) => void;
  onEdit: (resource: IResource) => void;
  onDelete: (id: string, title: string) => void;
}

const TYPE_LABELS: Record<TResourceType, { label: string; style: string }> = {
  HANDNOTE: {
    label: "Handnote",
    style:
      "bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800",
  },
  FORMULA_SHEET: {
    label: "Formula Sheet",
    style:
      "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800",
  },
  QUESTION_BANK: {
    label: "Question Bank",
    style:
      "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800",
  },
};

export default function ResourceTable({
  resources,
  onTogglePublished,
  onEdit,
  onDelete,
}: ResourceTableProps) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3.5 px-4">Resource Title & Author</th>
              <th className="py-3.5 px-4">Class & Subject</th>
              <th className="py-3.5 px-4">Chapter & Syllabus</th>
              <th className="py-3.5 px-4">Type</th>
              <th className="py-3.5 px-4">Verified</th>
              <th className="py-3.5 px-4">Published</th>
              <th className="py-3.5 px-4">Downloads</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {resources.length === 0 ? (
              <tr>
                <td colSpan={8} className="py-14 text-center">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="w-11 h-11 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center">
                      <FolderOpen className="w-5 h-5" />
                    </div>
                    <p className="font-semibold text-sm text-slate-700 dark:text-slate-200">
                      No resources found
                    </p>
                    <p className="text-xs text-slate-400">
                      Click "Add New Resource" to upload notes, formula sheets, or question banks.
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              resources.map((res) => {
                const badge = TYPE_LABELS[res.type];
                return (
                  <tr
                    key={res.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors"
                  >
                    {/* Title & Author */}
                    <td className="py-4 px-4 max-w-xs">
                      <p className="font-semibold text-slate-900 dark:text-white line-clamp-1">
                        {res.title}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span>{res.authorName || "Faculty"}</span>
                        {res.pageCount && <span>• {res.pageCount}p</span>}
                        <a
                          href={res.fileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-0.5 text-sky-600 hover:underline"
                        >
                          <span>PDF</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </td>

                    {/* Class & Subject */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <p className="font-semibold text-xs text-slate-800 dark:text-slate-200">
                        {res.classLevel}
                      </p>
                      <p className="text-xs text-slate-500">
                        {res.subject}
                        {res.paper ? ` (${res.paper})` : ""}
                      </p>
                    </td>

                    {/* Chapter */}
                    <td className="py-4 px-4 max-w-[200px]">
                      <p className="text-xs font-medium text-slate-700 dark:text-slate-300 truncate">
                        {res.chapter || "—"}
                      </p>
                      {res.syllabusYear && (
                        <span className="text-[11px] text-slate-400">
                          Syllabus {res.syllabusYear}
                        </span>
                      )}
                    </td>

                    {/* Type */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-0.5 rounded-lg text-[11px] font-bold border ${badge.style}`}
                      >
                        {badge.label}
                      </span>
                    </td>

                    {/* Verified */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      {res.isVerified ? (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                          <CheckCircle2 className="w-4 h-4" /> Verified
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                          <XCircle className="w-4 h-4" /> Unverified
                        </span>
                      )}
                    </td>

                    {/* Published Toggle Switch */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => onTogglePublished(res.id)}
                        className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${
                          res.isPublished
                            ? "bg-sky-500"
                            : "bg-slate-200 dark:bg-slate-700"
                        }`}
                        title={res.isPublished ? "Published (Click to unpublish)" : "Draft (Click to publish)"}
                      >
                        <span
                          className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white transition-transform ${
                            res.isPublished ? "translate-x-4" : "translate-x-1"
                          }`}
                        />
                      </button>
                    </td>

                    {/* Downloads */}
                    <td className="py-4 px-4 whitespace-nowrap font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {res.downloadCount.toLocaleString()}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => onEdit(res)}
                          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-sky-50 hover:text-sky-600 hover:border-sky-200 transition-colors cursor-pointer"
                          title="Edit Resource"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDelete(res.id, res.title)}
                          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-200 transition-colors cursor-pointer"
                          title="Delete Resource"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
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

