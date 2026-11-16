# Design implementation brief

## Objective
Replace the mock AI exam credit top-up modal with a production-ready, functional package picker that uses the existing credit package API and Stripe purchase flow. The entry point must continue to work from both `src/pages/Exams/Exams.tsx` and `src/pages/Exams/AIExamPage.tsx`.

## Audience
Students using the AI exam generator who need to add credits quickly, including on mobile.

## Aesthetic direction
Match the established EduTech application design system: compact professional SaaS UI, slate neutrals, sky-blue primary actions, rounded-xl/2xl surfaces, subtle borders/shadows, and full light/dark mode support. Improve the screenshot's design by removing emoji/icon encoding problems, using Lucide icons, maintaining crisp hierarchy, and avoiding hard-coded package styling that conflicts with the real credit store.

## Content and interaction structure
- Accessible modal/dialog with backdrop, title, current purpose, and close action.
- Fetch packages with the existing `useGetAllCreditPackagesQuery` hook; only show active packages.
- Provide loading, API error/retry, and empty states.
- Package cards show API name, credits, formatted BDT price, and a concise exam-value hint (10 credits per generated AI exam). Do not fabricate discounts or bonuses not returned by the API.
- Selecting a package must open the existing real `CreditPurchaseModal` / Stripe checkout flow, rather than adding credits locally or showing a fake success toast.
- Preserve correct close semantics: Escape, backdrop click if consistent with project, focus-visible states, body scroll lock, and do not close during a payment in progress.
- Ensure a successful purchase invalidates/refetches wallet data through the existing API behavior.
- Clean up obsolete `onBuyCredits={() => {}}` wiring at callers if the modal API changes.
- Responsive: comfortably usable at 320px width, with package cards/actions stacking where necessary and content scrollable on short viewports.

## Typography
Use the project's inherited font and existing scale: compact 12–14px supporting text, 18px modal title, strong but not oversized package values. Preserve English UI copy used elsewhere in the credit store; no corrupted mojibake text.

## Color
Use existing Tailwind slate/sky tokens and project dark-mode conventions. Amber is acceptable only for meaningful informational emphasis, not as a competing primary action.

## Memorable detail
A clean package row/card that instantly connects credits to the number of AI exams it funds, while keeping payment one click away.

## Image needs
None. Use existing Lucide icons only.

## Existing references
- Current mock: `src/pages/Exams/CreditTopupModal.tsx`
- Callers: `src/pages/Exams/Exams.tsx`, `src/pages/Exams/AIExamPage.tsx`
- Real store/package merge pattern: `src/pages/Credits/CreditStore.tsx`
- Real purchase modal: `src/pages/Credits/CreditPurchaseModal.tsx`
- Credit API: `src/redux/features/credit/credit.api.ts`
- Types: `src/pages/Credits/credits.types.ts`
- Global design tokens: `src/index.css`

## Output path
Implement directly in the existing application files under `src/`. Do not create standalone HTML.

## Verification requirements
- Run the TypeScript/Vite production build.
- Run relevant lint if practical, and distinguish pre-existing failures from introduced failures.
- Visually inspect desktop and narrow/mobile sizes if the app can be run in the available environment.
