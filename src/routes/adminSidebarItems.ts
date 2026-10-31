import AdminCourses from "@/pages/Admin/AdminCourses";
import AdminDashboard from "@/pages/Admin/AdminDashboard";
import AdminBlog from "@/pages/Admin/blog/AdminBlog";
import AdminOrders from "@/pages/Admin/order/AdminOrders";
import AdminResources from "@/pages/Admin/resource/AdminResources";
import AdminScheduledExams from "@/pages/Admin/scheduledExam/AdminScheduledExams";
import AdminCredits from "@/pages/Admin/credits/AdminCredits";
import type { ISidebarItem } from "@/type/type";
import { LayoutDashboard, BookOpen, BookOpenText, Package, FolderKanban, Clock, Coins } from "lucide-react";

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
        title: "Scheduled Exams",
        url: "/admin/scheduled-exams",
        component: AdminScheduledExams,
        icon: Clock,
      },
      {
        title: "Orders",
        url: "/admin/orders",
        component: AdminOrders,
        icon: Package,
      },
      {
        title: "Credit Management",
        url: "/admin/credits",
        component: AdminCredits,
        icon: Coins,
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
