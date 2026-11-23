import * as React from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarRail,
  useSidebar,
} from "@/components/ui/sidebar";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { authApi, useLogoutMutation, useUserInfoQuery } from "@/redux/features/auth/auth.api";
import { getSidebarItems } from "@/utils/getSidebarItems";
import { adminSidebarItems } from "@/routes/adminSidebarItems";
import { useDispatch } from "react-redux";
import { LayoutDashboard, BookOpen, LogOut, type LucideIcon } from "lucide-react";
import type { TRole } from "@/type/type";

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const navigate = useNavigate();
  const { data: userData } = useUserInfoQuery(undefined);
  const location = useLocation();
  const { setOpenMobile, isMobile } = useSidebar();
  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();

  const user = userData?.data?.user;
  const userName = user?.name || "Airfur";
  const userEmail = user?.email || "arif@gmail.com";
  const userRole = user?.role ? (user.role === "ADMIN" ? "Admin" : user.role) : "Admin";

  const getInitials = (name: string) => {
    if (!name) return "AI";
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const handleLogout = async () => {
    try {
      await logout(undefined).unwrap();
      dispatch(authApi.util.resetApiState());
      if (isMobile) {
        setOpenMobile(false);
      }
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Retrieve sidebar items; fallback to adminSidebarItems if loading/undefined
  const navSections = user?.role
    ? getSidebarItems(user.role as TRole)
    : adminSidebarItems;

  const sectionsToRender = navSections && navSections.length > 0 ? navSections : adminSidebarItems;

  const getFallbackIcon = (title: string): LucideIcon => {
    const lower = title.toLowerCase();
    if (lower.includes("course")) return BookOpen;
    return LayoutDashboard;
  };

  const handleLinkClick = () => {
    if (isMobile) {
      setOpenMobile(false);
    }
  };

  return (
    <Sidebar
      className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
      {...props}
    >
      {/* Brand Header */}
      <SidebarHeader className="p-0 border-b border-slate-100 dark:border-slate-800">
        <div className="h-16 flex items-center px-6">
          <Link
            to="/"
            onClick={handleLinkClick}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-xl bg-[#0ea5e9] text-white font-bold text-lg flex items-center justify-center shadow-xs transition-transform duration-150 group-hover:scale-105">
              E
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Edu<b className="text-[#0ea5e9]">Tech</b>
            </span>
          </Link>
        </div>
      </SidebarHeader>

      {/* Navigation */}
      <SidebarContent className="py-6 px-4 flex-1 overflow-y-auto">
        <nav className="flex flex-col gap-1">
          {sectionsToRender.map((section, sIdx) => (
            <div key={section.title || sIdx} className="flex flex-col gap-1 mb-4 last:mb-0">
              <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#94a3b8] dark:text-slate-400 px-3 mb-2">
                {section.title === "Admin Dashboard" ? "Menu" : section.title || "Menu"}
              </div>

              {section.items.map((item) => {
                const IconComponent = item.icon || getFallbackIcon(item.title);
                const isActive =
                  item.url === "/admin"
                    ? location.pathname === "/admin"
                    : location.pathname === item.url || location.pathname.startsWith(item.url + "/");

                return (
                  <NavLink
                    key={item.url}
                    to={item.url}
                    onClick={handleLinkClick}
                    className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 select-none ${
                      isActive
                        ? "bg-[#f0f9ff] text-[#0284c7] font-semibold shadow-xs ring-1 ring-[#e0f2fe] dark:bg-sky-950/40 dark:text-sky-400 dark:ring-sky-900/60"
                        : "text-[#475569] hover:bg-[#f8fafc] hover:text-[#0f172a] dark:text-slate-400 dark:hover:bg-slate-800/60 dark:hover:text-slate-100"
                    }`}
                  >
                    <IconComponent
                      className={`w-5 h-5 shrink-0 stroke-2 transition-colors ${
                        isActive
                          ? "stroke-[#0ea5e9] dark:stroke-sky-400"
                          : "stroke-[#94a3b8] group-hover:stroke-slate-600 dark:stroke-slate-500 dark:group-hover:stroke-slate-300"
                      }`}
                    />
                    <span>{item.title}</span>
                    {isActive && (
                      <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#0ea5e9] dark:bg-sky-400 shrink-0" />
                    )}
                  </NavLink>
                );
              })}
            </div>
          ))}
        </nav>
      </SidebarContent>

      {/* User Card & Logout Button */}
      <SidebarFooter className="p-4 border-t border-slate-100 dark:border-slate-800 mt-auto">
        <div className="bg-[#f8fafc] dark:bg-slate-800/60 rounded-2xl p-3 border border-[#f1f5f9] dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0ea5e9] to-[#6366f1] text-white text-sm font-semibold flex items-center justify-center shrink-0 shadow-xs">
              {getInitials(userName)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-1.5 truncate">
                <span className="truncate">{userName}</span>
                <span className="bg-[#e0f2fe] dark:bg-sky-900/60 text-[#0369a1] dark:text-sky-300 text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0">
                  {userRole}
                </span>
              </p>
              <small className="block text-xs text-[#64748b] dark:text-slate-400 truncate mt-0.5">
                {userEmail}
              </small>
            </div>
          </div>
          <button
            onClick={handleLogout}
            type="button"
            className="mt-3 w-full flex items-center justify-center gap-2 py-2 px-3 rounded-xl border border-[#fee2e2] dark:border-red-950/60 bg-white dark:bg-slate-900 text-[#dc2626] dark:text-red-400 hover:bg-[#ef4444] hover:text-white dark:hover:bg-red-600 dark:hover:text-white text-sm font-medium transition-colors duration-150 cursor-pointer shadow-xs group"
          >
            <LogOut className="w-4 h-4 stroke-2 transition-transform duration-150 group-hover:-translate-x-0.5" />
            <span>Logout</span>
          </button>
        </div>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
