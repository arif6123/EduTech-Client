import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import {
  Coins,
  Plus,
  Zap,
  Gift,
  Wallet,
  CheckCircle2,
  RotateCcw,
  Loader2,
} from "lucide-react";
import PublicPageBanner from "@/components/layout/PublicPageBanner";
import {
  useGetMyWalletQuery,
  useGetCreditTransactionsQuery,
} from "@/redux/features/credit/credit.api";
import AppPagination from "@/components/ui/app-pagination";
import type { CreditTransactionType } from "./credits.types";

function WalletCardWave({ accentClass }: { accentClass: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 132 72"
      preserveAspectRatio="none"
      className={`pointer-events-none absolute -right-px -bottom-px z-0 h-[72px] w-[132px] fill-current ${accentClass}`}
    >
      <path
        className="opacity-[0.06]"
        d="M132 0V72H0C20 60 29 39 54 32C78 25 94 13 132 0Z"
      />
      <path
        className="opacity-10"
        d="M132 24V72H18C38 63 48 48 70 44C94 40 107 31 132 24Z"
      />
      <path
        className="opacity-[0.16]"
        d="M132 44V72H43C63 66 74 57 94 55C111 53 121 48 132 44Z"
      />
    </svg>
  );
}

export default function StudentWallet() {
  const [filter, setFilter] = useState<"ALL" | "PURCHASE" | "USAGE" | "REFUND" | "BONUS">("ALL");
  const [page, setPage] = useState(1);

  // Fetch real-time student wallet data from backend
  const { data: walletResponse } = useGetMyWalletQuery();
  const wallet = walletResponse?.data;

  const spendableBalance = wallet?.balance ?? 0;
  const totalWalletBalance = wallet?.totalBalance ?? wallet?.balance ?? 0;
  const dailyRewardCredits = wallet?.dailyReward?.credits ?? 2;

  // Fetch real-time transaction history from backend
  const { data: txResponse, isLoading: isTxLoading } = useGetCreditTransactionsQuery({
    type: filter === "ALL" ? undefined : filter,
    page,
    limit: 10,
  });

  const transactions = txResponse?.data || [];
  const meta = txResponse?.meta;
  const totalPages = meta?.totalPage || 1;
  const totalRecords = meta?.total || transactions.length;

  const getBadgeStyle = (type: CreditTransactionType) => {
    switch (type) {
      case "PURCHASE":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
      case "USAGE":
        return "bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 border-rose-200 dark:border-rose-800";
      case "BONUS":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800";
      case "REFUND":
        return "bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200";
    }
  };

  return (
    <div className="bg-[#f1f5f9] dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100 transition-colors pb-12">
      {/* Shared Standard Public Page Header */}
      <PublicPageBanner title="Credit Wallet & Ledger" />

      <div className="max-w-[1256px] mx-auto px-4 md:px-6 space-y-8 mt-8">
        {/* Top KPI Cards (CreditWallet Model) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* 1. Spendable Balance */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Spendable Balance
              </span>
              <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800/80 flex items-center justify-center text-sky-600 dark:text-sky-400">
                <Zap className="w-4 h-4" />
              </div>
            </div>
            <div className="relative z-10 flex items-baseline gap-2">
              <span className="text-3xl font-black text-sky-600 dark:text-sky-400">
                {spendableBalance}
              </span>
              <span className="text-xs font-semibold text-slate-400">Credits</span>
            </div>
            <p className="relative z-10 text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Ready to spend immediately
            </p>
            <WalletCardWave accentClass="text-sky-500 dark:text-sky-400" />
          </div>

          {/* 2. Daily Free Reward */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Daily Free Reward
              </span>
              <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-800/80 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Gift className="w-4 h-4" />
              </div>
            </div>
            <div className="relative z-10 flex items-baseline gap-2">
              <span className="text-3xl font-black text-amber-500 dark:text-amber-400">
                +{dailyRewardCredits}
              </span>
              <span className="text-xs font-semibold text-slate-400">Credits / Day</span>
            </div>
            <p className="relative z-10 text-xs text-emerald-600 dark:text-emerald-400 font-medium mt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Automatically credited daily (+{dailyRewardCredits} Cr)
            </p>
            <WalletCardWave accentClass="text-amber-500 dark:text-amber-400" />
          </div>

          {/* 3. Total In Wallet */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
            <div className="relative z-10 flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Total In Wallet
              </span>
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300">
                <Wallet className="w-4 h-4" />
              </div>
            </div>
            <div className="relative z-10 flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-800 dark:text-white">
                {totalWalletBalance}
              </span>
              <span className="text-xs font-semibold text-slate-400">Credits</span>
            </div>
            <p className="relative z-10 text-xs text-slate-500 dark:text-slate-400 mt-2">
              Active credits in your account
            </p>
            <WalletCardWave accentClass="text-slate-500 dark:text-slate-400" />
          </div>
        </div>

        {/* Transaction History Ledger */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          {/* Header & Filter Tabs */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Coins className="w-5 h-5 text-sky-500" />
              <span>Transaction Ledger & Records</span>
            </h2>

            {/* Filter Tabs & Action Button Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {/* Filter Tabs: ALL, PURCHASE, USAGE, REFUND, BONUS */}
              <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
                {(["ALL", "PURCHASE", "USAGE", "REFUND", "BONUS"] as const).map(
                  (type) => {
                    const isActive = filter === type;

                    return (
                      <button
                        key={type}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => {
                          setFilter(type);
                          setPage(1);
                        }}
                        className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors ${
                          isActive
                            ? "text-sky-600 dark:text-sky-400"
                            : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="activeStudentWalletFilterPill"
                            className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                            transition={{
                              type: "spring",
                              stiffness: 450,
                              damping: 35,
                            }}
                          />
                        )}

                        <span className="relative z-10">
                          {type === "ALL" ? "All Records" : type}
                        </span>
                      </button>
                    );
                  }
                )}
              </div>

              {/* Repositioned Buy More Credits Button */}
              <Link
                to="/credits"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl font-semibold text-xs bg-sky-500 hover:bg-sky-600 text-white shadow-sm shadow-sky-500/25 transition-all self-start sm:self-auto cursor-pointer shrink-0"
              >
                <Plus className="w-4 h-4" />
                <span>Buy More Credits</span>
              </Link>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800 font-semibold uppercase tracking-wider">
                  <th className="py-3 px-4">Transaction / Type</th>
                  <th className="py-3 px-4">Reference & Purpose</th>
                  <th className="py-3 px-4">Date & Time</th>
                  <th className="py-3 px-4 text-right">Amount</th>
                  <th className="py-3 px-4 text-right">Balance After</th>
                  <th className="py-3 px-4 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
                {isTxLoading ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      <Loader2 className="w-5 h-5 animate-spin mx-auto mb-2 text-sky-500" />
                      <span>Loading transaction ledger...</span>
                    </td>
                  </tr>
                ) : transactions.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-12 text-center text-slate-400">
                      No transactions found for this filter.
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => {
                    const isPositive = tx.amount > 0;
                    const isRefund =
                      tx.type === "REFUND" ||
                      tx.status?.toUpperCase() === "REFUNDED";

                    return (
                      <tr
                        key={tx.id}
                        className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                      >
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase border ${getBadgeStyle(
                                tx.type as CreditTransactionType
                              )}`}
                            >
                              {tx.type}
                            </span>
                            <span className="font-mono text-[11px] text-slate-400">
                              #{tx.id}
                            </span>
                          </div>
                        </td>

                        <td className="py-3 px-4">
                          <div className="font-semibold text-slate-800 dark:text-slate-200">
                            {tx.referenceId?.replace(/_/g, " ") || "Credit Transaction"}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono">
                            ref: {tx.referenceId || "N/A"}
                          </div>
                        </td>

                        <td className="py-3 px-4 whitespace-nowrap text-slate-500 dark:text-slate-400 text-[11px]">
                          {tx.createdAt
                            ? new Date(tx.createdAt).toLocaleDateString(undefined, {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              })
                            : "-"}
                        </td>

                        <td className="py-3 px-4 whitespace-nowrap text-right font-black text-sm">
                          <span
                            className={
                              isPositive
                                ? "text-emerald-600 dark:text-emerald-400"
                                : "text-rose-600 dark:text-rose-400"
                            }
                          >
                            {tx.amount > 0 ? `+${tx.amount}` : tx.amount}
                          </span>
                          <span className="text-[10px] font-normal text-slate-400 block">
                            Credits
                          </span>
                        </td>

                        <td className="py-3 px-4 whitespace-nowrap text-right font-bold text-slate-700 dark:text-slate-300">
                          {tx.balanceAfter}{" "}
                          <span className="text-[10px] text-slate-400 font-normal">
                            Cr
                          </span>
                        </td>

                        <td className="py-3 px-4 whitespace-nowrap text-center">
                          {isRefund ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
                              <RotateCcw className="w-3 h-3 text-sky-500" />
                              <span>Refunded</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
                              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                              <span>Completed</span>
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
            <span>
              Showing{" "}
              <strong className="text-slate-800 dark:text-white">
                {transactions.length}
              </strong>{" "}
              of{" "}
              <strong className="text-slate-800 dark:text-white">
                {totalRecords}
              </strong>{" "}
              transactions
            </span>

            {totalPages > 1 && (
              <AppPagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
