import { AlertCircle, Plus, Loader2, Package } from "lucide-react";
import type { ICreditPackage } from "@/pages/Credits/credits.types";
import AdminPackageCard from "./AdminPackageCard";

interface AdminPackageGridProps {
  packages: ICreditPackage[];
  isLoading: boolean;
  warningMessage: string | null;
  onToggle: (id: string) => void;
  onEdit: (pkg: ICreditPackage) => void;
  onDelete: (id: string) => void;
  onAddNew: () => void;
}

export default function AdminPackageGrid({
  packages,
  isLoading,
  warningMessage,
  onToggle,
  onEdit,
  onDelete,
  onAddNew,
}: AdminPackageGridProps) {
  const activeCount = packages.filter((p) => p.isActive).length;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-20 text-slate-400 text-xs font-semibold gap-3">
        <Loader2 className="w-7 h-7 animate-spin text-sky-500" />
        <span>Loading live packages from server...</span>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Capacity Alert Banner */}
      {warningMessage && (
        <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs flex items-center gap-2 animate-in fade-in">
          <AlertCircle className="w-4 h-4 shrink-0 text-amber-500" />
          <span>{warningMessage}</span>
        </div>
      )}

      {/* Store Capacity Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
            Live Store Capacity: <span className="text-sky-600 dark:text-sky-400">{activeCount} / 4 Active Slots</span>
          </span>
        </div>
        <span className="text-[11px] text-slate-500 dark:text-slate-400">
          Maximum 4 packages can be active simultaneously on the student checkout store.
        </span>
      </div>

      {/* Empty State when 0 packages exist */}
      {packages.length === 0 ? (
        <div className="py-16 px-6 text-center flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-900/40 max-w-xl mx-auto my-4">
          <div className="w-14 h-14 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 flex items-center justify-center mb-4 shadow-xs border border-sky-100 dark:border-sky-800">
            <Package className="w-7 h-7" />
          </div>
          <h3 className="text-base font-extrabold text-slate-900 dark:text-white mb-1">
            No Credit Packages Created Yet
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-6 max-w-sm">
            Create your first credit package to start offering credits to students. You can create multiple tiers and toggle up to 4 live packages.
          </p>
          <button
            onClick={onAddNew}
            className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-sm shadow-sky-500/25 flex items-center gap-2 cursor-pointer active:scale-95 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Create First Package</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {packages.map((pkg) => (
            <AdminPackageCard
              key={pkg.id}
              pkg={pkg}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}

          {/* Add Another Package Card */}
          <div
            onClick={onAddNew}
            className="rounded-2xl border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-sky-400 dark:hover:border-sky-500 p-6 flex flex-col items-center justify-center text-center transition-all min-h-[260px] cursor-pointer group bg-slate-50/50 dark:bg-slate-900/30 hover:bg-sky-50/30"
          >
            <div className="w-11 h-11 rounded-xl bg-white dark:bg-slate-800 text-slate-400 group-hover:bg-sky-500 group-hover:text-white flex items-center justify-center transition-all mb-2.5 shadow-2xs border border-slate-200 dark:border-slate-700">
              <Plus className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-sky-600 transition-colors">
              Add Another Package
            </span>
            <p className="text-[11px] text-slate-400 mt-0.5 max-w-[160px]">
              Create custom pricing & credit amounts.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
