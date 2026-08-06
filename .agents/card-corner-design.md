# Small Card Bottom-Right Corner Design

Use this document whenever the user references `.agents/card-corner-design.md` and asks to create, update, or restyle small cards. Apply the approved three-layer bottom-right wave ornament unless the user explicitly requests a different corner design.

Follow the permission and implementation workflow in `.agents/rules.md`. Preserve each card's existing layout, content, typography, spacing, border, radius, shadow, icon position, data, and behavior. The wave ornament is the only design addition unless the user explicitly expands the scope.

## Approved references

The source implementations are:

- `src/pages/Credits/StudentWallet.tsx` - `WalletCardWave`
- `src/pages/Admin/credits/components/AdminCreditStats.tsx` - `AdminCreditCardWave`
- `mockups/wallet-overview/index.html` - standalone HTML version

## Visual specification

The ornament consists of three overlapping filled Bezier waves clipped inside the card's bottom-right corner.

- Default size: `132px x 72px`.
- Position: `right: -1px` and `bottom: -1px`.
- Layer opacity: `6%`, `10%`, and `16%`.
- The card's existing accent color controls all three layers.
- The ornament stays behind card content and never behaves like a chart.
- The wave is decorative, static, non-interactive, and hidden from assistive technology.
- The card must clip the wave to its existing rounded corners.

Do not replace the wave with circles, outline strokes, sparklines, diagonal stripes, gradients, or unrelated decoration.

## Required card setup

The card container must include:

```tsx
className="relative overflow-hidden ...existingCardClasses"
```

Card content that could overlap the wave must remain above it:

```tsx
className="relative z-10 ...existingContentClasses"
```

Do not add `z-index` to every element automatically. Add `relative z-10` only to the content groups that need to remain above the ornament.

## Reusable React and Tailwind component

Use a local component for one card group. Create a shared component only when the same wave is needed across several unrelated files and the existing project architecture supports that extraction.

```tsx
interface CardCornerWaveProps {
  accentClass: string;
}

function CardCornerWave({ accentClass }: CardCornerWaveProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 132 72"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -right-px -bottom-px z-0 h-[72px] w-[132px] fill-current ${accentClass}`}
    >
      <path
        className="opacity-[0.06]"
        d="M132 0V72H0C20 60 29 39 54 32C78 25 94 13 132 0Z"
      />
      <path
        className="opacity-10"
        d="M132 24V72H18C38 63 48 48 70 44C94 40 107 31 132 24Z"
      />
      <path
        className="opacity-[0.16]"
        d="M132 44V72H43C63 66 74 57 94 55C111 53 121 48 132 44Z"
      />
    </svg>
  );
}
```

## React usage example

Use the card's existing accent color. The content and data in this example are placeholders; keep the real card's content unchanged.

```tsx
<div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
  <div className="relative z-10">
    {/* Existing card content */}
  </div>

  <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
</div>
```

## Accent color mapping

Match the wave to the card's current semantic accent:

| Card accent | Wave classes |
| --- | --- |
| Sky | `text-sky-500 dark:text-sky-400` |
| Emerald | `text-emerald-500 dark:text-emerald-400` |
| Amber | `text-amber-500 dark:text-amber-400` |
| Rose | `text-rose-500 dark:text-rose-400` |
| Purple | `text-purple-500 dark:text-purple-400` |
| Indigo | `text-indigo-500 dark:text-indigo-400` |
| Slate | `text-slate-500 dark:text-slate-400` |
| Teal | `text-teal-500 dark:text-teal-400` |

Use the nearest existing card accent. Do not introduce a new color system merely for the wave.

For an already-colored card, use a suitable low-contrast tint such as `text-white` while keeping the three approved opacity values. Check that the decoration remains quieter than the card's text and icons.

## Standalone HTML and CSS version

Use this version only for standalone demos or non-React markup.

```html
<article class="card">
  <div class="card-content">
    <!-- Existing card content -->
  </div>

  <svg
    class="card-corner-wave"
    aria-hidden="true"
    viewBox="0 0 132 72"
    preserveAspectRatio="none"
  >
    <path d="M132 0V72H0C20 60 29 39 54 32C78 25 94 13 132 0Z" />
    <path d="M132 24V72H18C38 63 48 48 70 44C94 40 107 31 132 24Z" />
    <path d="M132 44V72H43C63 66 74 57 94 55C111 53 121 48 132 44Z" />
  </svg>
</article>
```

```css
.card {
  --card-accent: #0ea5e9;
  position: relative;
  overflow: hidden;
}

.card-content {
  position: relative;
  z-index: 1;
}

.card-corner-wave {
  position: absolute;
  right: -1px;
  bottom: -1px;
  z-index: 0;
  width: 132px;
  height: 72px;
  fill: var(--card-accent);
  pointer-events: none;
}

.card-corner-wave path:nth-child(1) { opacity: 0.06; }
.card-corner-wave path:nth-child(2) { opacity: 0.10; }
.card-corner-wave path:nth-child(3) { opacity: 0.16; }
```

## Sizing and responsive rules

- Use `132px x 72px` for standard KPI cards around `140-180px` tall.
- For a genuinely smaller card, the minimum recommended size is `112px x 62px`; preserve the same `132 x 72` view box.
- Keep the ornament within roughly the rightmost `30-38%` and bottom `45-55%` of the card.
- Do not enlarge the wave until it sits behind the main number, title, status text, or action.
- Keep the wave clipped at every breakpoint.
- The wave must never create horizontal page overflow.

## Scope and quality rules

- Add only the approved corner ornament when this file is referenced.
- Preserve the card's content hierarchy and business logic.
- Do not change card dimensions just to fit the wave.
- Do not add animation; this background ornament should remain calm and static.
- Do not use external images, generated assets, or emoji icons.
- Keep existing light and dark mode behavior.
- Use concise section comments without emoji where comments are needed.
- Modify only the files required by the user's request.

## Validation checklist

Before completing the work, verify:

- Every requested card contains exactly one wave SVG.
- Every wave contains the three approved Bezier paths.
- Layer opacity remains `0.06`, `0.10`, and `0.16`.
- The wave color matches each card's existing accent.
- Card content remains above the wave and fully readable.
- Rounded corners clip the ornament correctly.
- Light mode, dark mode, desktop, tablet, and mobile remain usable.
- Existing values, labels, icons, actions, and behavior are unchanged.
- The project build or TypeScript check passes after application changes.
