import { baseApi } from "@/redux/baseApi";
import type {
  ICreateCreditPackagePayload,
  ICreateCreditPackageResponse,
  IGetCreditPackagesResponse,
  IGetMyWalletResponse,
  IGetCreditTransactionsArgs,
  IGetCreditTransactionsResponse,
  ICreatePurchaseIntentPayload,
  ICreatePurchaseIntentResponse,
  IConfirmCreditPurchasePayload,
  IConfirmCreditPurchaseResponse,
} from "./credit.types";

export const creditApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. My Wallet Balance & Auto Daily 2 Credit Bonus
    // URL: GET /api/credit/my-wallet
    getMyWallet: builder.query<IGetMyWalletResponse, void>({
      query: () => ({
        url: "/credit/my-wallet",
        method: "GET",
      }),
      providesTags: ["CREDIT"],
    }),

    // 2. Transaction Ledger History (Filter & Pagination)
    // URL: GET /api/credit/transactions?type=ALL&page=1&limit=10
    getCreditTransactions: builder.query<
      IGetCreditTransactionsResponse,
      IGetCreditTransactionsArgs | void
    >({
      query: (args) => {
        const params: Record<string, any> = {};
        if (args?.type && args.type !== "ALL") params.type = args.type;
        if (args?.page) params.page = args.page;
        if (args?.limit) params.limit = args.limit;

        return {
          url: "/credit/transactions",
          method: "GET",
          params: Object.keys(params).length > 0 ? params : undefined,
        };
      },
      providesTags: ["CREDIT"],
    }),

    // 3. Purchase Credit Package - Create Stripe PaymentIntent
    // URL: POST /api/credit/purchase/create-intent
    createCreditPurchaseIntent: builder.mutation<
      ICreatePurchaseIntentResponse,
      ICreatePurchaseIntentPayload
    >({
      query: (data) => ({
        url: "/credit/purchase/create-intent",
        method: "POST",
        data,
      }),
    }),

    // 4. Payment Confirmation & Wallet Credit Top-up
    // URL: POST /api/credit/purchase/confirm
    confirmCreditPurchase: builder.mutation<
      IConfirmCreditPurchaseResponse,
      IConfirmCreditPurchasePayload
    >({
      query: (data) => ({
        url: "/credit/purchase/confirm",
        method: "POST",
        data,
      }),
      invalidatesTags: ["CREDIT"],
    }),

    // 5. Get All Active Packages (Public / Students)
    // URL: GET /api/credit/packages
    getAllCreditPackages: builder.query<IGetCreditPackagesResponse, void>({
      query: () => ({
        url: "/credit/packages",
        method: "GET",
      }),
      providesTags: ["CREDIT"],
    }),

    // 6. Create Credit Package (Admin Only)
    // URL: POST /api/credit/packages/create
    createCreditPackage: builder.mutation<
      ICreateCreditPackageResponse,
      ICreateCreditPackagePayload
    >({
      query: (data) => ({
        url: "/credit/packages/create",
        method: "POST",
        data,
      }),
      invalidatesTags: ["CREDIT"],
    }),
  }),
});

export const {
  useGetMyWalletQuery,
  useLazyGetMyWalletQuery,
  useGetCreditTransactionsQuery,
  useLazyGetCreditTransactionsQuery,
  useCreateCreditPurchaseIntentMutation,
  useConfirmCreditPurchaseMutation,
  useGetAllCreditPackagesQuery,
  useCreateCreditPackageMutation,
} = creditApi;
