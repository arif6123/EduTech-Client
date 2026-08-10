import { DollarSign, Coins, Clock, Package } from "lucide-react";
import CardCornerWave from "@/components/ui/card-corner-wave";

interface AdminCreditStatsProps {
  totalRevenue: number;
  totalCirculation: number;
  pendingPurchases: number;
  activeCount: number;
  maxSlots?: number;
}

export default function AdminCreditStats({
  totalRevenue,
  totalCirculation,
  pendingPurchases,
  activeCount,
  maxSlots = 4,
}: AdminCreditStatsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Total Credit Revenue</p>
          <span className="mt-1 block text-2xl font-extrabold text-slate-900 dark:text-white">৳{totalRevenue.toFixed(2)}</span>
          <p className="mt-1 text-[11px] text-slate-400">Paid Purchases</p>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-100 bg-emerald-50 text-emerald-600 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400">
          <DollarSign className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-emerald-500 dark:text-emerald-400" />
      </div>

      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Credits In Circulation</p>
          <span className="mt-1 block text-2xl font-extrabold text-sky-600 dark:text-sky-400">{totalCirculation.toLocaleString()}</span>
          <p className="mt-1 text-[11px] text-slate-400">Sum of Student Wallets</p>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-sky-100 bg-sky-50 text-sky-600 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-400">
          <Coins className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-sky-500 dark:text-sky-400" />
      </div>

      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Pending Orders</p>
          <span className="mt-1 block text-2xl font-extrabold text-amber-500">{pendingPurchases}</span>
          <p className="mt-1 text-[11px] text-slate-400">Manual Payment Reviews</p>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-100 bg-amber-50 text-amber-600 dark:border-amber-800 dark:bg-amber-950/60 dark:text-amber-400">
          <Clock className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-amber-500 dark:text-amber-400" />
      </div>

      <div className="relative flex min-h-[120px] items-center justify-between overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="relative z-10">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Live on Store</p>
          <span className="mt-1 block text-2xl font-extrabold text-purple-600 dark:text-purple-400">{activeCount} / {maxSlots}</span>
          <p className="mt-1 text-[11px] text-slate-400">Active Store Slots</p>
        </div>
        <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-100 bg-purple-50 text-purple-600 dark:border-purple-800 dark:bg-purple-950/60 dark:text-purple-400">
          <Package className="h-6 w-6" />
        </div>
        <CardCornerWave accentClass="text-purple-500 dark:text-purple-400" />
      </div>
    </div>
  );
}
