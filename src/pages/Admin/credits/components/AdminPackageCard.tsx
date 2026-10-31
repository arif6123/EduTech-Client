import { Edit2, Trash2 } from "lucide-react";
import type { ICreditPackage } from "@/pages/Credits/credits.types";

interface AdminPackageCardProps {
  pkg: ICreditPackage;
  onToggle: (id: string) => void;
  onEdit: (pkg: ICreditPackage) => void;
  onDelete: (id: string) => void;
}

export default function AdminPackageCard({
  pkg,
  onToggle,
  onEdit,
  onDelete,
}: AdminPackageCardProps) {
  const rate = (pkg.price / (pkg.credits || 1)).toFixed(2);

  return (
    <div
      className={`bg-white dark:bg-slate-900 rounded-2xl border p-5 flex flex-col justify-between transition-all hover:shadow-md ${
        pkg.isActive
          ? "border-sky-500/80 shadow-xs"
          : "border-slate-200 dark:border-slate-800 opacity-85"
      }`}
    >
      <div>
        {/* Top Card Bar */}
        <div className="flex items-center justify-between mb-4">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1.5 ${
              pkg.isActive
                ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800"
                : "bg-slate-100 dark:bg-slate-800 text-slate-500 border border-slate-200 dark:border-slate-700"
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                pkg.isActive ? "bg-emerald-500 animate-pulse" : "bg-slate-400"
              }`}
            />
            {pkg.isActive ? "Live in Store" : "Draft / Off"}
          </span>

          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(pkg)}
              title="Edit Package"
              className="p-1.5 rounded-lg text-slate-400 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-sky-950/50 transition-colors cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(pkg.id)}
              title="Delete Package"
              className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/50 transition-colors cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Title & Credits */}
        <h3 className="font-extrabold text-slate-900 dark:text-white text-base tracking-tight mb-1">
          {pkg.name}
        </h3>
        <div className="flex items-baseline gap-1.5 mb-4">
          <span className="text-3xl font-black text-slate-900 dark:text-white">
            {pkg.credits}
          </span>
          <span className="text-xs font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
            Credits
          </span>
        </div>

        {/* Price Details */}
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800 space-y-1 mb-5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">Store Price:</span>
            <span className="font-black text-slate-900 dark:text-white text-sm">
              ৳{pkg.price}
            </span>
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400">
            <span>Cost Rate:</span>
            <span>৳{rate} / Cr</span>
          </div>
        </div>
      </div>

      {/* Switch Toggle */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
        <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
          {pkg.isActive ? "Active on Store" : "Disabled (Hidden)"}
        </span>

        <button
          type="button"
          onClick={() => onToggle(pkg.id)}
          aria-label={`Toggle ${pkg.name}`}
          className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            pkg.isActive ? "bg-sky-500" : "bg-slate-200 dark:bg-slate-700"
          }`}
        >
          <span
            className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs ring-0 transition duration-200 ease-in-out ${
              pkg.isActive ? "translate-x-5" : "translate-x-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
}

