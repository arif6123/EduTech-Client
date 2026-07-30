import { baseApi } from "@/redux/baseApi";

export interface ICreatePaymentIntentResponse {
  success: boolean;
  clientSecret: string;
}

export interface IVerifyPaymentResponse {
  success: boolean;
  message?: string;
  data?: any;
}

export interface ICreatePaymentIntentPayload {
  type?: "course" | "book";
  paymentMethod?: "ONLINE" | "HYBRID";
}

export const paymentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Create PaymentIntent on Stripe via backend and get clientSecret
    createPaymentIntent: builder.mutation<ICreatePaymentIntentResponse, ICreatePaymentIntentPayload | void>({
      query: (body) => ({
        url: "/payment/create-intent",
        method: "POST",
        data: body || {},
      }),
    }),

    // 2. Verify Stripe PaymentIntent, clear course cart, and complete enrollment
    verifyPayment: builder.query<IVerifyPaymentResponse, string>({
      query: (intentId) => ({
        url: `/payment/verify/${intentId}`,
        method: "GET",
      }),
      providesTags: ["CART", "ENROLLMENT"],
    }),

    // 3. Get enrolled courses for the logged-in student
    getMyCourses: builder.query<any, void>({
      query: () => ({
        url: "/enrollment/my-courses",
        method: "GET",
      }),
      providesTags: ["ENROLLMENT"],
    }),
  }),
});

export const {
  useCreatePaymentIntentMutation,
  useLazyVerifyPaymentQuery,
  useGetMyCoursesQuery,
} = paymentApi;
