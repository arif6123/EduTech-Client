# Evaluation — Attempt 1

## Overall Verdict: MAJOR REVISION

## Overall Assessment
The package picker achieves the requested compact EduTech treatment: restrained slate surfaces, sky actions, and a useful credits-to-exams comparison. Its visual direction is ready, but the end-to-end dialog flow has confirmed keyboard accessibility and short-screen checkout failures that prevent approval as a production-ready modal. The verdict follows the rubric's rule that any score of zero requires MAJOR REVISION; it does not call for a visual redesign.

## Scores
| Criterion | Score | Status | Weight | Notes |
|-----------|-------|--------|--------|-------|
| Design Quality | 2/3 | PASS | HIGH | Consistent slate/sky palette, compact header, clear row hierarchy, and restrained icon use match the application in both themes. |
| Originality | 2/3 | PASS | HIGH | The domain-specific credits/exam equivalence and full-row purchase targets make deliberate, useful custom choices within the required established design system. |
| Craft | 1/3 | PASS | MEDIUM | Picker renders cleanly at 1440, 768, and 375px; checkout's close button collides with its heading at 320px, and short-screen sizing is missing. |
| Functionality | 0/3 | FAIL | MEDIUM | Keyboard focus escapes the allegedly modal picker into actionable background content; the checkout can crop its close control and payment actions outside a locked viewport. These break the requested accessible, mobile-usable purchase flow. |

## What's Working Well
- Package names, price, credits, and AI exam count form a clear hierarchy. The desktop rows become deliberate two-level cards on mobile without horizontal overflow.
- The information panel explains the 10-credit cost and when credits arrive. No fabricated discounts or bonus claims appear.
- Icons render cleanly. BDT prices are legible in both themes; no mojibake was observed in the tested picker or checkout.
- Source uses the existing package query, filters active packages, and invokes the actual shared Stripe purchase modal. Purchase confirmation invalidates the CREDIT tag, covering the subscribed wallet query.
- Both callers use the simplified modal interface; obsolete onBuyCredits wiring is removed.
- Loading, error/retry, and empty-state branches are implemented, and the picker itself has a constrained height and scrolling body.

## Issues Found

### Issue 1: Modal focus escapes to background controls
- **What**: From the picker close button, Shift+Tab focuses the page's underlying `View All` link. Browser inspection returned `{tag:"A", text:"View All", inDialog:false}`. There is no focus trap or explicit return-focus behavior. The shared checkout also lacks dialog semantics and trapping.
- **Where**: `CreditTopupModal.tsx` effect/dialog shell and `CreditPurchaseModal.tsx` shell.
- **Why it matters**: Keyboard users can navigate or activate controls behind the dimmed modal; aria-modal alone does not enforce modality. Background navigation also undermines the intended protection against leaving a payment in progress.
- **Suggested fix**: Use the installed Radix Dialog primitives, or a properly tested shared modal focus manager, across the picker and checkout. Keep focus inside the active dialog, return it to the trigger when the whole flow closes, and preserve the existing isProcessing dismissal guard. Account for Stripe elements/iframes when handling focus.

### Issue 2: Checkout becomes inaccessible on a short viewport
- **What**: At 320×480, the shared checkout is taller than the viewport and vertically centered, cropping its heading/close button above the screen and payment button below. The body is locked and neither checkout container nor body provides an overflow-y scrolling region.
- **Where**: `CreditPurchaseModal.tsx`; screenshot `short-checkout.png`.
- **Why it matters**: Selecting a package moves the user from a responsive picker into a flow whose essential controls cannot be comfortably reached on short mobile screens or with the on-screen keyboard visible. This is an explicit brief requirement.
- **Suggested fix**: Constrain the shared checkout to `calc(100dvh - outer padding)` and make its body scrollable with `min-h-0 overflow-y-auto`; keep its header/close action within the viewport. Stack actions when width is limited. Verify at 320×480 and with a long error message.

### Issue 3: Checkout heading and close control overlap
- **What**: At 320×568 the absolute close X intrudes into the end of `Buy Credits with Stripe`.
- **Where**: `CreditPurchaseModal.tsx` header; screenshot `narrow-checkout.png`.
- **Why it matters**: The overlap makes the checkout feel less finished than the picker and reduces clarity of the dismiss action.
- **Suggested fix**: Use a flex header with a shrinking title block and nonshrinking close button, or reserve sufficient right padding and let the heading wrap.

## Priority Fixes for Next Attempt
1. Apply accessible focus containment, dialog naming, and focus restoration to both stages while retaining payment-processing dismissal protection.
2. Add a bounded scrollable checkout layout for short mobile screens.
3. Reserve room for the checkout close action at 320px.

## Should the next attempt REFINE or PIVOT?
REFINE. The picker direction is appropriate and well executed. Fix the shared checkout shell and focus lifecycle without changing the established palette, row design, or API/payment integration.

## Verification and evidence
- Started the existing Vite app and opened `/exams/ai-practice` with the cached Playwright CLI.
- Used local intercepted package responses with three representative active packages (50/150/500 credits). These are evaluation fixtures, not claimed production offerings.
- Captured the picker at 1440×900, 768×900, and 375×812, plus 320×480; checked hover, both themes, Escape, package-to-checkout transition, and keyboard escape from the dialog.
- Evidence files in this directory: `desktop.png`, `desktop-hover.png`, `tablet.png`, `mobile.png`, `light-desktop.png`, `light-tablet.png`, `light-mobile.png`, `short-picker.png`, `mobile-checkout.png`, `narrow-checkout.png`, `short-checkout.png`.
- No purchase was submitted, no credentials entered, and no real wallet mutation executed. Processing guards and wallet invalidation were assessed from source. Live payment success and API failures were not exercised. Build/lint verification belongs to the implementing agent and was not duplicated here.
