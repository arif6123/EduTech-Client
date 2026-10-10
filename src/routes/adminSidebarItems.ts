import AdminCourses from "@/pages/Admin/AdminCourses";
import AdminDashboard from "@/pages/Admin/AdminDashboard";
import AdminBlog from "@/pages/Admin/blog/AdminBlog";
import type { ISidebarItem } from "@/type/type";
import { LayoutDashboard, BookOpen, BookOpenText } from "lucide-react";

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
        title: "Course",
        url: "/admin/course",
        component: AdminCourses,
        icon: BookOpen,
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