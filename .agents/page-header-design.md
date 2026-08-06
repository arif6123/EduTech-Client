# Standard Public Page Header Design

Use this document whenever the user references `.agents/page-header-design.md` and asks to create or restyle a public section or listing page header.

Follow the permission and implementation workflow in `.agents/rules.md`. Preserve existing page content, routes, state, data fetching, and business logic.

## Required shared component

Always reuse:

- `src/components/layout/PublicPageBanner.tsx`

Component API:

```tsx
interface PublicPageBannerProps {
  title: string;
}
```

Usage:

```tsx
import PublicPageBanner from "@/components/layout/PublicPageBanner";

<PublicPageBanner title="Community Forum" />
```

## Exact visual pattern

The banner must use:

```tsx
<div className="relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] w-screen bg-sky-500">
  <div className="mx-auto max-w-[1256px] px-4 py-8 md:px-6">
    <h1 className="text-[28px] font-bold text-white sm:text-[32px] md:text-[36px]">
      {title}
    </h1>
  </div>
</div>
```

- Surface: solid `bg-sky-500`.
- Content width: `max-w-[1256px]`.
- Horizontal padding: `px-4 md:px-6`.
- Vertical padding: `py-8`.
- Title: `28px`, `32px` on small screens, `36px` on medium screens; bold and white.
- Alignment: left aligned with the rest of the public page content.
- The banner is full viewport width while its title stays inside the shared content width.

## Scope rules

- Use a title only by default.
- Do not add counts, icons, descriptions, badges, gradients, illustrations, breadcrumbs, or actions unless the user explicitly requests them.
- Do not recreate the banner markup locally when the shared component can be used.
- Keep the banner static; do not add animation.
- Preserve the page's content spacing after the banner.
- Do not change route behavior or business logic while applying the header.
- Keep full-bleed positioning from producing horizontal page overflow.
- The solid sky banner and white title remain the same in light and dark mode.

## Validation checklist

- The page imports and renders `PublicPageBanner`.
- The title matches the page purpose and contains no copied title from another page.
- Width, padding, font size, weight, alignment, and color match this guide.
- No unrequested supporting content appears in the banner.
- Desktop, tablet, mobile, light mode, and dark mode remain usable.
- The project build or TypeScript check passes.
