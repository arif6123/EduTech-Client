import { Search, RotateCcw } from "lucide-react";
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
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs p-4 space-y-4">
      {/* Row 1: Segmented Tabs */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 flex-wrap gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {tabs.map((tab) => {
            const isActive = currentStatus === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => onStatusChange(tab.key)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  isActive
                    ? "bg-sky-500 text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
                }`}
              >
                {tab.dotColor && <span className={`w-2 h-2 rounded-full ${tab.dotColor}`} />}
                <span>{tab.label}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold"
                  }`}
                >
                  {tab.count}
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
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 items-center">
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
              className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl pl-8 pr-3 py-2 text-xs focus:outline-none focus:border-sky-500 text-slate-800 dark:text-slate-200"
            />
          </div>
        </div>

        {/* Payment Method */}
        <div>
          <label className="block text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={(e) => onMethodChange(e.target.value as any)}
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-xl px-3 py-2 focus:outline-none focus:border-sky-500 cursor-pointer"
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
            className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium rounded-xl px-3 py-2 focus:outline-none focus:border-sky-500 cursor-pointer"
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
            className="w-full py-2 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1.5 h-[36px] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>
    </div>
  );
}

