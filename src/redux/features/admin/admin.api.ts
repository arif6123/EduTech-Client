import { baseApi } from "@/redux/baseApi";
import type { IDashboardStats } from "./admin.types";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAdminDashboard: builder.query<{ success: boolean; data: IDashboardStats }, void>({
      query: () => ({
        url: "/admin/dashboard",
        method: "GET",
      }),
      providesTags: ["ADMIN_DASHBOARD"],
    }),
  }),
});

export const { useGetAdminDashboardQuery } = adminApi;

