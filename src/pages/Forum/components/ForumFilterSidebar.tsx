import { Checkbox } from "@/components/ui/checkbox";

interface ForumFilterSidebarProps {
  tags: readonly string[];
  selectedTags: string[];
  onToggleTag: (tag: string) => void;
  onClear: () => void;
  embedded?: boolean;
}

export default function ForumFilterSidebar({
  tags,
  selectedTags,
  onToggleTag,
  onClear,
  embedded = false,
}: ForumFilterSidebarProps) {
  return (
    <section
      aria-label="Forum filters"
      className={
        embedded
          ? "space-y-5"
          : "rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900"
      }
    >
      {/* Filter header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-slate-800">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">Filter</h2>
        <button
          type="button"
          onClick={onClear}
          disabled={selectedTags.length === 0}
          className="cursor-pointer text-xs font-semibold text-sky-600 transition-colors hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-40 dark:text-sky-400 dark:hover:text-sky-300"
        >
          Clear All
        </button>
      </div>

      {/* Recent tags */}
      <fieldset className="mt-4 space-y-3">
        <legend className="mb-3 text-sm font-bold text-slate-800 dark:text-slate-200">
          Recent Tags
        </legend>
        {tags.map((tag) => {
          const checkboxId = `${embedded ? "mobile" : "desktop"}-forum-tag-${tag
            .toLowerCase()
            .replaceAll(" ", "-")}`;

          return (
            <div key={tag} className="flex items-center gap-2.5">
              <Checkbox
                id={checkboxId}
                checked={selectedTags.includes(tag)}
                onCheckedChange={() => onToggleTag(tag)}
                className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
              />
              <label
                htmlFor={checkboxId}
                className="cursor-pointer text-sm font-medium text-slate-600 dark:text-slate-300"
              >
                {tag}
              </label>
            </div>
          );
        })}
      </fieldset>
    </section>
  );
}
