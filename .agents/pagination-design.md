# Standard Pagination Design

Use this document whenever the user references `.agents/pagination-design.md` and asks to create, update, or restyle pagination.

Follow the permission and implementation workflow in `.agents/rules.md`. Preserve existing data fetching, filters, sorting, page state, and business logic.

## Required shared component

Always reuse:

- `src/components/ui/app-pagination.tsx`

Component API:

```tsx
interface AppPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  ariaLabel?: string;
  className?: string;
}
```

Usage:

```tsx
import AppPagination from "@/components/ui/app-pagination";

<AppPagination
  currentPage={currentPage}
  totalPages={totalPages}
  onPageChange={handlePageChange}
  ariaLabel="Course pagination"
/>
```

## Exact visual pattern

- Wrapper: `my-8 flex flex-wrap items-center justify-center gap-2`.
- Controls: `h-9`, `text-sm font-medium`, `rounded-[4px]`.
- Page buttons: `min-w-9 px-3`.
- Inactive controls: white/dark neutral surface, gray border and text, restrained neutral hover.
- Active page: `border-sky-500 bg-sky-500 text-white shadow-sm`.
- Prev and Next include visible text with 16px Lucide chevrons.
- Disabled controls use `opacity-40` and `cursor-not-allowed`.
- Focus-visible state uses a sky ring without changing layout.

## Page windowing

- Show all pages when `totalPages <= 7`.
- Near the beginning: `1 2 3 4 ... last`.
- Near the end: `1 ... last-3 last-2 last-1 last`.
- In the middle: `1 ... current-1 current current+1 ... last`.
- Ellipses are non-interactive and occupy the same 36px rhythm as page controls.
- Hide the entire component when `totalPages <= 1`.

## Interaction and accessibility

- Use a semantic `nav` with an appropriate `aria-label`.
- Every control must be `type="button"`.
- Mark the active page with `aria-current="page"`.
- Add page-specific `aria-label` values and disabled states.
- Clamp requested pages between 1 and `totalPages`.
- Reset or clamp the current page when filtering, data, or page-size changes make it invalid.
- Smooth scrolling belongs in the page's `onPageChange` handler, not the shared component.
- Page-size selection stays outside pagination and is added only when explicitly requested.

## Scope rules

- Reuse this design for public listing pages and compatible admin page controls.
- Use the optional `className` only to place the shared controls inside an existing footer; do not change their size, radius, colors, or states.
- Do not duplicate page-windowing logic inside individual pages.
- Preserve API parameters, server-side pagination, filters, sorting, and result summaries.
- Do not add animation unless the user explicitly requests it.

## Validation checklist

- The page imports and renders `AppPagination`.
- No obsolete duplicated pagination markup or windowing logic remains.
- Prev/Next, active, inactive, disabled, ellipsis, and focus states match this guide.
- One-page and zero-page results do not render pagination.
- The current page remains valid after filtering and data changes.
- Desktop, tablet, mobile, light mode, and dark mode remain usable.
- The project build or TypeScript check passes.
