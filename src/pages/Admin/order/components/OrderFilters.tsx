import { Search, RotateCcw } from "lucide-react";
import { motion } from "motion/react";
import type { DeliveryStatus, PaymentMethod } from "@/redux/features/order/order.types";

interface OrderFiltersProps {
  currentStatus: "ALL" | DeliveryStatus;
  onStatusChange: (status: "ALL" | DeliveryStatus) => void;
  statusCounts: {
    ALL: number;
    PENDING: number;
    SHIPPED: number;
    DELIVERED: number;
    CANCELLED: number;
  };
  searchQuery: string;
  onSearchChange: (q: string) => void;
  paymentMethod: "ALL" | PaymentMethod;
  onMethodChange: (m: "ALL" | PaymentMethod) => void;
  formatFilter: "ALL" | "HARDCOPY" | "SOFTCOPY";
  onFormatChange: (f: "ALL" | "HARDCOPY" | "SOFTCOPY") => void;
  onReset: () => void;
  totalFiltered: number;
}

export default function OrderFilters({
  currentStatus,
  onStatusChange,
  statusCounts,
  searchQuery,
  onSearchChange,
  paymentMethod,
  onMethodChange,
  formatFilter,
  onFormatChange,
  onReset,
  totalFiltered,
}: OrderFiltersProps) {
  const tabs: { key: "ALL" | DeliveryStatus; label: string; count: number; dotColor?: string }[] = [
    { key: "ALL", label: "All Orders", count: statusCounts.ALL },
    { key: "PENDING", label: "Pending", count: statusCounts.PENDING, dotColor: "bg-amber-500" },
    { key: "SHIPPED", label: "In Transit", count: statusCounts.SHIPPED, dotColor: "bg-blue-500" },
    { key: "DELIVERED", label: "Delivered", count: statusCounts.DELIVERED, dotColor: "bg-emerald-500" },
    { key: "CANCELLED", label: "Cancelled", count: statusCounts.CANCELLED, dotColor: "bg-rose-500" },
  ];

  return (
    <div className="bg-slate-50/60 dark:bg-slate-900/40">
      {/* Row 1: Segmented Tabs */}
      <div className="flex min-h-[72px] flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800">
        <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
          {tabs.map((tab) => {
            const isActive = currentStatus === tab.key;

            return (
              <button
                key={tab.key}
                type="button"
                aria-pressed={isActive}
                onClick={() => onStatusChange(tab.key)}
                className={`relative flex shrink-0 cursor-pointer select-none items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                  isActive
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeOrderStatusFilterPill"
                    className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                    transition={{
                      type: "spring",
                      stiffness: 450,
                      damping: 35,
                    }}
                  />
                )}

                <span className="relative z-10 flex items-center gap-1.5">
                  {tab.dotColor && (
                    <span className={`h-2 w-2 rounded-full ${tab.dotColor}`} />
                  )}

                  <span>{tab.label}</span>

                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] font-extrabold ${
                      isActive
                        ? "bg-sky-100 text-sky-700 dark:bg-sky-950 dark:text-sky-300"
                        : "bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                    }`}
                  >
                    {tab.count}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
        <p className="text-xs text-slate-400">
          Showing <span className="font-bold text-slate-700 dark:text-slate-200">{totalFiltered}</span> orders
        </p>
      </div>

      {/* Row 2: Secondary Dropdowns & Search */}
      <div className="grid grid-cols-1 items-end gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:grid-cols-2 md:grid-cols-4">
        {/* Search */}
        <div className="relative">
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Search</label>
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ID, phone, name..."
              className="h-9 w-full rounded-xl border border-slate-200 bg-white pl-8 pr-3 text-xs text-slate-800 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => onMethodChange(e.target.value as any)}
            className="h-9 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <option value="ALL">All Payment Types</option>
            <option value="ONLINE">💳 Online (bKash/Nagad/Card)</option>
            <option value="HYBRID">⚡ Hybrid (৳100 Adv + COD)</option>
            <option value="COD">📦 Cash on Delivery (COD)</option>
          </select>
        </div>

        {/* Product Format */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Product Format</label>
          <select
            value={formatFilter}
            onChange={(e) => onFormatChange(e.target.value as any)}
            className="h-9 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
          >
            <option value="ALL">All Formats</option>
            <option value="HARDCOPY">📦 Hardcopy (Courier Parcel)</option>
            <option value="SOFTCOPY">💻 Digital eBook (Instant)</option>
          </select>
        </div>

        {/* Reset Button */}
        <div className="flex items-end">
          <button
            type="button"
            onClick={onReset}
            className="flex h-9 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}

