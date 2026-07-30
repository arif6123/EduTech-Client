import { baseApi } from "@/redux/baseApi";
import type {
  IBookOrder,
  ICheckoutPayload,
  IOrderFilterQuery,
  DeliveryStatus,
} from "./order.types";

export const orderApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // 🛒 1. Customer Checkout
    checkoutOrder: builder.mutation<{ success: boolean; message: string; data: IBookOrder }, ICheckoutPayload>({
      query: (body) => ({
        url: "/orders/checkout",
        method: "POST",
        data: body,
      }),
      invalidatesTags: ["ORDERS", "BOOKCART", "CART"],
    }),

    // 📦 2. Customer: My Orders
    getMyOrders: builder.query<{ success: boolean; data: IBookOrder[] }, void>({
      query: () => ({
        url: "/orders/my-orders",
        method: "GET",
      }),
      providesTags: ["ORDERS"],
    }),

    // 🔍 3. Customer/Admin: Single Order Invoice
    getSingleOrder: builder.query<{ success: boolean; data: IBookOrder }, string>({
      query: (id) => ({
        url: `/orders/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [{ type: "ORDERS", id }],
    }),

    // 🛠️ 4. Admin: All Orders with Filter Query
    getAllOrdersAdmin: builder.query<{ success: boolean; data: IBookOrder[] }, IOrderFilterQuery | void>({
      query: (params) => ({
        url: "/orders/admin/all",
        method: "GET",
        params: params || undefined,
      }),
      providesTags: ["ORDERS"],
    }),

    // 🚚 5. Admin: Courier / Delivery Status Update
    updateDeliveryStatus: builder.mutation<
      { success: boolean; message?: string; data: IBookOrder },
      { id: string; deliveryStatus: DeliveryStatus; courierPartner?: string; trackingCode?: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/orders/admin/${id}/status`,
        method: "PATCH",
        data: body,
      }),
      invalidatesTags: ["ORDERS"],
    }),
  }),
});

export const {
  useCheckoutOrderMutation,
  useGetMyOrdersQuery,
  useGetSingleOrderQuery,
  useGetAllOrdersAdminQuery,
  useUpdateDeliveryStatusMutation,
} = orderApi;

