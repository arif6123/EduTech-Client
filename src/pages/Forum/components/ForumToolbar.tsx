import { Filter, MessageSquarePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { ForumSortOption } from "../forum.types";

interface ForumToolbarProps {
  sort: ForumSortOption;
  onSortChange: (sort: ForumSortOption) => void;
  onAskQuestion: () => void;
  onOpenFilters?: () => void;
  selectedFilterCount?: number;
  mobile?: boolean;
}

export default function ForumToolbar({
  sort,
  onSortChange,
  onAskQuestion,
  onOpenFilters,
  selectedFilterCount = 0,
  mobile = false,
}: ForumToolbarProps) {
  return (
    <div
      className={
        mobile
          ? "grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs dark:border-slate-800 dark:bg-slate-900 lg:hidden"
          : "hidden space-y-3 lg:block"
      }
    >
      {mobile && onOpenFilters && (
        <Button
          type="button"
          variant="outline"
          onClick={onOpenFilters}
          className="h-10 cursor-pointer justify-start gap-2"
        >
          <Filter className="h-4 w-4" />
          Filters
          {selectedFilterCount > 0 && (
            <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-100 px-1 text-[10px] font-extrabold text-sky-700 dark:bg-sky-950 dark:text-sky-300">
              {selectedFilterCount}
            </span>
          )}
        </Button>
      )}

      <Select value={sort} onValueChange={(value) => onSortChange(value as ForumSortOption)}>
        <SelectTrigger className="h-10 cursor-pointer rounded-xl bg-white dark:bg-slate-900">
          <SelectValue placeholder="Sort questions" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="newest">Newest First</SelectItem>
          <SelectItem value="oldest">Oldest First</SelectItem>
          <SelectItem value="viewed">Most Viewed</SelectItem>
          <SelectItem value="voted">Most Voted</SelectItem>
        </SelectContent>
      </Select>

      <Button
        type="button"
        onClick={onAskQuestion}
        className={`${mobile ? "col-span-2" : "w-full"} h-10 cursor-pointer gap-2 rounded-xl bg-sky-500 font-bold text-white shadow-xs hover:bg-sky-600`}
      >
        <MessageSquarePlus className="h-4 w-4" />
        Ask Question
      </Button>
    </div>
  );
}
