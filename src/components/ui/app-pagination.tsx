import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface AppPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
  className?: string;
}

type PaginationItem = number | "ellipsis-start" | "ellipsis-end";

function getPaginationItems(
  currentPage: number,
  totalPages: number
): PaginationItem[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, 4, "ellipsis-end", totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      "ellipsis-start",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis-start",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-end",
    totalPages,
  ];
}

// Shared pagination controls for listing pages and compatible admin tables.
export default function AppPagination({
  currentPage,
  totalPages,
  onPageChange,
  ariaLabel = "Pagination",
  className,
}: AppPaginationProps) {
  if (totalPages <= 1) return null;

  const safeCurrentPage = Math.min(Math.max(currentPage, 1), totalPages);
  const items = getPaginationItems(safeCurrentPage, totalPages);
  const changePage = (page: number) => {
    onPageChange(Math.min(Math.max(page, 1), totalPages));
  };

  const controlClassName =
    "flex h-9 cursor-pointer items-center justify-center gap-1 rounded-[4px] border border-gray-200 bg-white px-3 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30 disabled:cursor-not-allowed disabled:opacity-40 dark:border-neutral-700 dark:bg-neutral-900 dark:text-gray-300 dark:hover:bg-neutral-800";

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "my-8 flex flex-wrap items-center justify-center gap-2",
        className
      )}
    >
      <button
        type="button"
        onClick={() => changePage(safeCurrentPage - 1)}
        disabled={safeCurrentPage === 1}
        aria-label="Previous page"
        className={controlClassName}
      >
        <ChevronLeft size={16} aria-hidden="true" />
        <span>Prev</span>
      </button>

      {items.map((item) =>
        typeof item === "string" ? (
          <span
            key={item}
            aria-hidden="true"
            className="flex h-9 w-9 select-none items-center justify-center text-sm text-gray-400"
          >
            ...
          </span>
        ) : (
          <button
            key={item}
            type="button"
            onClick={() => changePage(item)}
            aria-current={safeCurrentPage === item ? "page" : undefined}
            aria-label={`Page ${item}`}
            className={`flex h-9 min-w-9 cursor-pointer items-center justify-center rounded-[4px] border px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30 ${
              safeCurrentPage === item
                ? "border-sky-500 bg-sky-500 text-white shadow-sm"
                : "border-gray-200 bg-white text-gray-700 hover:bg-gray-100 dark:border-neutral-700 dark:bg-neutral-900 dark:text-gray-300 dark:hover:bg-neutral-800"
            }`}
          >
            {item}
          </button>
        )
      )}

      <button
        type="button"
        onClick={() => changePage(safeCurrentPage + 1)}
        disabled={safeCurrentPage === totalPages}
        aria-label="Next page"
        className={controlClassName}
      >
        <span>Next</span>
        <ChevronRight size={16} aria-hidden="true" />
      </button>
    </nav>
  );
}
