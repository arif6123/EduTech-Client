import { ShoppingBag, Clock, Navigation, Banknote, TrendingUp } from "lucide-react";
import CardCornerWave from "@/components/ui/card-corner-wave";

interface OrderStatsCardsProps {
  totalOrders: number;
  pendingCount: number;
  shippedCount: number;
  totalCodDue: number;
  onFilterPending: () => void;
  onFilterShipped: () => void;
}

export default function OrderStatsCards({
  totalOrders,
  pendingCount,
  shippedCount,
  totalCodDue,
  onFilterPending,
  onFilterShipped,
}: OrderStatsCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* 1. Total Orders */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Total Orders</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {totalOrders.toLocaleString()}
          </h3>
          <span className="text-[11px] text-emerald-600 font-semibold flex items-center gap-1 mt-1">
            <TrendingUp className="w-3.5 h-3.5" />
            Active Catalog Orders
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-sky-50 dark:bg-sky-950/60 text-sky-500 rounded-2xl flex items-center justify-center border border-sky-100 dark:border-sky-900/60 shadow-2xs">
          <ShoppingBag className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
      </div>

      {/* 2. Pending Dispatch */}
      <div
        onClick={onFilterPending}
        className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-amber-200/80 dark:border-amber-900/50 bg-gradient-to-br from-white to-amber-50/30 dark:from-slate-900 dark:to-amber-950/20 shadow-xs flex items-center justify-between hover:border-amber-300 transition-colors cursor-pointer"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-1.5">
            <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
              Pending Dispatch
            </p>
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
          </div>
          <h3 className="text-2xl font-extrabold text-amber-900 dark:text-amber-200 mt-1">
            {pendingCount} Orders
          </h3>
          <span className="text-[11px] text-amber-700 dark:text-amber-300 font-semibold mt-1 block">
            Needs Courier Packing
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-amber-100 text-amber-600 dark:bg-amber-950/80 rounded-2xl flex items-center justify-center border border-amber-200 shadow-2xs">
          <Clock className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
      </div>

      {/* 3. In Courier Transit */}
      <div
        onClick={onFilterShipped}
        className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between hover:border-slate-300 transition-colors cursor-pointer"
      >
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">In Transit (Shipped)</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            {shippedCount} Parcels
          </h3>
          <span className="text-[11px] text-blue-600 dark:text-blue-400 font-semibold mt-1 block">
            Steadfast & Pathao Hubs
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-blue-50 dark:bg-blue-950/60 text-blue-600 rounded-2xl flex items-center justify-center border border-blue-100 dark:border-blue-900/60 shadow-2xs">
          <Navigation className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-blue-500 dark:text-blue-400" />
      </div>

      {/* 4. COD Due */}
      <div className="relative min-h-[120px] overflow-hidden bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs flex items-center justify-between">
        <div className="relative z-10">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">COD Cash Due</p>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
            ৳{totalCodDue.toLocaleString()}
          </h3>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium mt-1 block">
            To collect by courier riders
          </span>
        </div>
        <div className="relative z-10 w-12 h-12 shrink-0 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100 dark:border-emerald-900/60 shadow-2xs">
          <Banknote className="w-6 h-6" />
        </div>
        <CardCornerWave accentClass="text-emerald-500 dark:text-emerald-400" />
      </div>
    </div>
  );
}

