import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface AdminDataPanelProps {
  children: ReactNode;
  className?: string;
}

// Shared shell for an admin toolbar and the results it controls.
export default function AdminDataPanel({
  children,
  className,
}: AdminDataPanelProps) {
  return (
    <section
      className={cn(
        "overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs dark:border-slate-800 dark:bg-slate-900",
        className
      )}
    >
      {children}
    </section>
  );
}
