Analyzed credit.types.ts:L1-34
Edited credit.types.ts
Edited credit.api.ts
Analyzed exam.types.ts:L1-124
Edited exam.types.ts
Analyzed exam.api.ts:L1-72
Edited exam.api.ts
Ran verify build with npm run build
Checked task Verify build with npm run build
Checked task Verify build with npm run build
Checked task Verify build with npm run build
Ran check git status summary

All requested APIs have been defined in RTK Query feature-wise with full TypeScript type safety:

---

### 1. Credit & Wallet System Feature

**Files**: [`credit.types.ts`](file:///e:/Development/Web%20Development/Project/EduTech/EduTech-Client/src/redux/features/credit/credit.types.ts) & [`credit.api.ts`](file:///e:/Development/Web%20Development/Project/EduTech/EduTech-Client/src/redux/features/credit/credit.api.ts)

| # | Endpoint Description | Method & URL | Exported Hook | Status |
|---|---|---|---|---|
| **1** | My Wallet Balance & Auto Daily 2 Credits | `GET /api/credit/my-wallet` | `useGetMyWalletQuery`, `useLazyGetMyWalletQuery` | **Added** |
| **2** | Transaction Ledger History (Filter & Pagination) | `GET /api/credit/transactions?type=...&page=...&limit=...` | `useGetCreditTransactionsQuery`, `useLazyGetCreditTransactionsQuery` | **Added** |
| **3** | Create Stripe PaymentIntent for Package | `POST /api/credit/purchase/create-intent` | `useCreateCreditPurchaseIntentMutation` | **Added** |
| **4** | Payment Confirmation & Add Credits to Wallet | `POST /api/credit/purchase/confirm` | `useConfirmCreditPurchaseMutation` | **Added** |
| **5** | Get Active Credit Packages (Store) | `GET /api/credit/packages` | `useGetAllCreditPackagesQuery` | *Pre-existing* |
| **6** | Create New Credit Package (Admin Only) | `POST /api/credit/packages/create` | `useCreateCreditPackageMutation` | *Pre-existing* |

---

### 2. Scheduled Exam, AI MCQ & Exam Attempt Features

**Files**: [`exam.types.ts`](file:///e:/Development/Web%20Development/Project/EduTech/EduTech-Client/src/redux/features/exam/exam.types.ts) & [`exam.api.ts`](file:///e:/Development/Web%20Development/Project/EduTech/EduTech-Client/src/redux/features/exam/exam.api.ts)

| # | Endpoint Description | Method & URL | Exported Hook | Status |
|---|---|---|---|---|
| **7** | Generate AI MCQ Exam (Deducts 2 Credits) | `POST /api/ai-mcq/generate` | `useGenerateAiMcqMutation` | *Pre-existing* |
| **8** | Scheduled Exams List (Subject, Class, Status, Sort, Pagination) | `GET /api/scheduled-exams` | `useGetScheduledExamsQuery`, `useLazyGetScheduledExamsQuery` | **Added** |
| **9** | Scheduled Exam Questions & Details (Anti-Cheating Masking) | `GET /api/scheduled-exams/:id` | `useGetScheduledExamByIdQuery`, `useLazyGetScheduledExamByIdQuery` | **Added** |
| **10** | Create Scheduled Exam (Admin Only - Batch Questions Insert) | `POST /api/scheduled-exams` | `useCreateScheduledExamMutation` | **Added** |
| **11** | Submit Exam Attempt & Automatic Marking | `POST /api/exam-attempts/:setId/submit` | `useSubmitExamAttemptMutation` | *Pre-existing* |

---

### Verification
- `npm run build` executed and passed with **0 errors**.
- All hooks are exported and ready to be connected whenever you need them.