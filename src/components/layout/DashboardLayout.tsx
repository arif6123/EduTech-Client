
import { Separator } from "@/components/ui/separator";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Outlet } from "react-router";
import { AppSidebar } from "../app-sidebar";
import { ModeToggle } from "./ModeToggler";

export default function DashboardLayout() {
  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset className="bg-[#f1f5f9] dark:bg-black min-h-screen">
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 px-6">
          <div className="flex items-center gap-3">
            <SidebarTrigger className="-ml-1 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white" />
            <Separator
              orientation="vertical"
              className="h-4"
            />
            <span className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              Admin Dashboard
            </span>
          </div>
          <div className="flex items-center gap-3">
            <ModeToggle />
          </div>
        </header>
        <div className="flex flex-1 flex-col p-6">
          <Outlet />
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

