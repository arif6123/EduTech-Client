import { baseApi } from "@/redux/baseApi";
import type {
  ICreateCreditPackagePayload,
  ICreateCreditPackageResponse,
  IGetCreditPackagesResponse,
} from "./credit.types";

export const creditApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 1. Create Credit Package (Admin Only)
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

    // 2. Get All Active Packages (Public / Students)
    // URL: GET /api/credit/packages
    getAllCreditPackages: builder.query<IGetCreditPackagesResponse, void>({
      query: () => ({
        url: "/credit/packages",
        method: "GET",
      }),
      providesTags: ["CREDIT"],
    }),
  }),
});

export const {
  useCreateCreditPackageMutation,
  useGetAllCreditPackagesQuery,
} = creditApi;

