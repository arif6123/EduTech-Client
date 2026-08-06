# Standard Segmented Tab Design

Use this document whenever the user references `.agents/tab-design.md` and asks to create, update, or restyle tabs. Apply this exact segmented-tab pattern unless the user explicitly requests a different design.

Follow the permission and implementation workflow in `.agents/rules.md`. Preserve existing business logic, tab values, labels, content, and data fetching. Change only the tab presentation and any accessibility attributes required by this guide.

## Design reference

The source pattern is the Credit Management navigation in:

- `src/pages/Admin/credits/AdminCredits.tsx`
- `src/pages/Credits/StudentWallet.tsx`

The design consists of a muted rounded container and an animated white active pill.

## Required visual pattern

### Tab container

Use these classes:

```tsx
className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80"
```

When the tab group shares a row with actions, the surrounding bar may use:

```tsx
className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 bg-slate-50/60 p-3 dark:border-slate-800 dark:bg-slate-900/40"
```

### Tab button

Every tab button must be:

- `relative` so the active pill stays inside the button.
- `shrink-0` so labels remain readable during horizontal scrolling.
- `rounded-lg` inside the container's `rounded-xl` shape.
- `px-3.5 py-2 text-xs font-bold` for consistent sizing.
- Keyboard accessible and declared with `type="button"`.
- Marked with `aria-pressed={isActive}` when it behaves as a filter or toggle.

Use this class pattern:

```tsx
className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
  isActive
    ? "text-sky-600 dark:text-sky-400"
    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
}`}
```

### Animated active pill

Import Motion from the existing project dependency:

```tsx
import { motion } from "motion/react";
```

Render the pill only for the active tab:

```tsx
{isActive && (
  <motion.span
    layoutId="uniqueTabGroupPill"
    className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
    transition={{ type: "spring", stiffness: 450, damping: 35 }}
  />
)}
```

The `layoutId` must be unique for every tab group on a page. Use a descriptive name such as `activeStudentWalletFilterPill` or `activeCreditManagementTabPill`. Never reuse one generic layout ID across unrelated tab groups.

Keep the visible tab content above the pill:

```tsx
<span className="relative z-10">{tab.label}</span>
```

## Standard implementation template

Adapt the state type, values, labels, and handler to the existing feature. Do not replace existing domain values merely to match this example.

```tsx
import { useState } from "react";
import { motion } from "motion/react";

const tabs = [
  { id: "all", label: "All Records" },
  { id: "active", label: "Active" },
  { id: "archived", label: "Archived" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function ExampleTabs() {
  const [activeTab, setActiveTab] = useState<TabId>("all");

  return (
    <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => setActiveTab(tab.id)}
            className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
              isActive
                ? "text-sky-600 dark:text-sky-400"
                : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="activeExampleTabsPill"
                className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                transition={{ type: "spring", stiffness: 450, damping: 35 }}
              />
            )}

            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
```

## Optional icon and badge variant

Use icons and badges only when the existing feature already needs them or the user requests them. Do not add decorative icons unnecessarily.

```tsx
<span className="relative z-10 flex items-center gap-2">
  <Icon className="h-3.5 w-3.5" />
  <span>{tab.label}</span>

  {tab.badge !== undefined && (
    <span
      className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
        isActive
          ? "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
          : "bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
      }`}
    >
      {tab.badge}
    </span>
  )}
</span>
```

Use Lucide icons already available in the project. Do not use emoji icons.

## Interaction and responsive rules

- Keep the active state controlled by the feature's existing React state.
- Preserve the original click handler and filtering or content-switching behavior.
- Use horizontal scrolling instead of wrapping individual tabs onto multiple lines.
- Keep `max-w-full`, `overflow-x-auto`, and `shrink-0` for narrow screens.
- Use the Motion spring values `stiffness: 450` and `damping: 35` consistently.
- Do not add scale, bounce, glow, gradient, or unrelated hover animation.
- Ensure focus behavior remains available to keyboard users. Add a visible focus style if the surrounding application does not already provide one.
- The component must work in both light and dark mode.

## Scope rules

- Match the project's existing alignment, spacing, text size, color, padding, and radius.
- Do not change tab labels, IDs, API parameters, route values, filtering logic, or tab content unless the user explicitly asks.
- Do not modify unrelated components.
- Keep section comments concise and do not use emoji.
- Reuse an existing tab component when it already implements this exact pattern cleanly. Otherwise, keep the implementation local and optimized.

## Validation checklist

Before completing the work, verify:

- The active pill animates between tabs instead of remounting with a conflicting `layoutId`.
- Active and inactive text colors match this guide in light and dark mode.
- Every button has `type="button"`.
- Filter-style tabs expose `aria-pressed`.
- Tabs remain usable without horizontal page overflow on mobile.
- Existing tab behavior and content remain unchanged.
- The project build or TypeScript check passes.
