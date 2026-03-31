import { DollarSign, Coins, Clock, Package } from "lucide-react";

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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* Total Revenue */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Total Credit Revenue
          </span>
          <div className="w-8 h-8 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-100 dark:border-emerald-800 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <DollarSign className="w-4 h-4" />
          </div>
        </div>
        <span className="text-2xl font-black text-slate-900 dark:text-white">
          ৳{totalRevenue.toFixed(2)}
        </span>
        <p className="text-xs text-slate-400 mt-1">Paid Purchases</p>
      </div>

      {/* Credits In Circulation */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Credits In Circulation
          </span>
          <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800 flex items-center justify-center text-sky-600 dark:text-sky-400">
            <Coins className="w-4 h-4" />
          </div>
        </div>
        <span className="text-2xl font-black text-sky-600 dark:text-sky-400">
          {totalCirculation.toLocaleString()}
        </span>
        <p className="text-xs text-slate-400 mt-1">Sum of Student Wallets</p>
      </div>

      {/* Pending Purchases */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Pending Orders
          </span>
          <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400">
            <Clock className="w-4 h-4" />
          </div>
        </div>
        <span className="text-2xl font-black text-amber-500">
          {pendingPurchases}
        </span>
        <p className="text-xs text-slate-400 mt-1">Manual Payment Reviews</p>
      </div>

      {/* Live Store Slots */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            Live on Store
          </span>
          <div className="w-8 h-8 rounded-xl bg-purple-50 dark:bg-purple-950/60 border border-purple-100 dark:border-purple-800 flex items-center justify-center text-purple-600 dark:text-purple-400">
            <Package className="w-4 h-4" />
          </div>
        </div>
        <span className="text-2xl font-black text-purple-600 dark:text-purple-400">
          {activeCount} / {maxSlots}
        </span>
        <p className="text-xs text-slate-400 mt-1">Active Store Slots</p>
      </div>
    </div>
  );
}

