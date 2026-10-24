import AdminCourses from "@/pages/Admin/AdminCourses";
import AdminDashboard from "@/pages/Admin/AdminDashboard";
import AdminBlog from "@/pages/Admin/blog/AdminBlog";
import AdminOrders from "@/pages/Admin/order/AdminOrders";
import AdminResources from "@/pages/Admin/resource/AdminResources";
import type { ISidebarItem } from "@/type/type";
import { LayoutDashboard, BookOpen, BookOpenText, Package, FolderKanban } from "lucide-react";

export const adminSidebarItems: ISidebarItem[] = [
  {
    title: "Menu",
    items: [
      {
        title: "Overview",
        url: "/admin",
        component: AdminDashboard,
        icon: LayoutDashboard,
      },
      {
        title: "Orders",
        url: "/admin/orders",
        component: AdminOrders,
        icon: Package,
      },
      {
        title: "Course",
        url: "/admin/course",
        component: AdminCourses,
        icon: BookOpen,
      },
      {
        title: "Resources",
        url: "/admin/resources",
        component: AdminResources,
        icon: FolderKanban,
      },
      {
        title: "Blog",
        url: "/admin/blog",
        component: AdminBlog,
        icon: BookOpenText,
      },
    ],
  },
];
