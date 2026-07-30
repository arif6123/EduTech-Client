import { baseApi } from "@/redux/baseApi";
import type {
  IUserAddress,
  ICreateAddressPayload,
  IUpdateAddressPayload,
} from "./address.types";

export const addressApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // নতুন ডেলিভারি ঠিকানা তৈরি
    createAddress: builder.mutation<{ success: boolean; message: string; data: IUserAddress }, ICreateAddressPayload>({
      query: (body) => ({
        url: "/address/create",
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["ADDRESS"],
    }),

    // ইউজারের সব সংরক্ষিত ঠিকানা
    getMyAddresses: builder.query<{ success: boolean; data: IUserAddress[] }, void>({
      query: () => ({
        url: "/address/my-addresses",
        method: "GET",
      }),
      providesTags: ["ADDRESS"],
    }),

    // ঠিকানা এডিট
    updateAddress: builder.mutation<{ success: boolean; data: IUserAddress }, IUpdateAddressPayload>({
      query: ({ id, ...body }) => ({
        url: `/address/${id}`,
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: ["ADDRESS"],
    }),

    // ডিফল্ট ঠিকানা নির্বাচন
    setDefaultAddress: builder.mutation<{ success: boolean; data: IUserAddress }, string>({
      query: (id) => ({
        url: `/address/${id}/default`,
        method: "PATCH",
      }),
      invalidatesTags: ["ADDRESS"],
    }),

    // ঠিকানা মুছে ফেলা
    deleteAddress: builder.mutation<{ success: boolean; message: string }, string>({
      query: (id) => ({
        url: `/address/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["ADDRESS"],
    }),
  }),
});

export const {
  useCreateAddressMutation,
  useGetMyAddressesQuery,
  useUpdateAddressMutation,
  useSetDefaultAddressMutation,
  useDeleteAddressMutation,
} = addressApi;

