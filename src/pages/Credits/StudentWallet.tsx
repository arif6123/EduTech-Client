import { useState } from "react";
import { Link } from "react-router";
import {
  Coins,
  Plus,
  Zap,
  Lock,
  Wallet,
  FileText,
  CheckCircle2,
} from "lucide-react";
import type { ICreditTransaction, CreditTransactionType } from "./credits.types";

const STATIC_TRANSACTIONS: ICreditTransaction[] = [
  {
    id: "tx_001",
    walletId: "wlt_student_01",
    type: "PURCHASE",
    amount: 500,
    balanceAfter: 500,
    referenceId: "PURCHASE_PRO_SCHOLAR_PACK",
    idempotencyKey: "idem_pur_bkash_881924",
    createdAt: "2026-10-28 02:21 PM",
  },
  {
    id: "tx_002",
    walletId: "wlt_student_01",
    type: "BONUS",
    amount: 25,
    balanceAfter: 525,
    referenceId: "WELCOME_SIGNUP_BONUS",
    idempotencyKey: "idem_bonus_stu_1093",
    createdAt: "2026-10-28 02:25 PM",
  },
  {
    id: "tx_003",
    walletId: "wlt_student_01",
    type: "USAGE",
    amount: -25,
    balanceAfter: 500,
    referenceId: "EXAM_PHYSICS_MODEL_04",
    idempotencyKey: "idem_usage_exam_phy04",
    createdAt: "2026-10-29 10:15 AM",
  },
  {
    id: "tx_004",
    walletId: "wlt_student_01",
    type: "RESERVE",
    amount: 50,
    balanceAfter: 500,
    referenceId: "LIVE_CONTEST_SLOT_LOCK",
    idempotencyKey: "idem_reserve_slot_live99",
    createdAt: "2026-10-30 08:00 AM",
  },
  {
    id: "tx_005",
    walletId: "wlt_student_01",
    type: "USAGE",
    amount: -5,
    balanceAfter: 495,
    referenceId: "AI_DOUBT_ASSISTANT_SOLVE",
    idempotencyKey: "idem_usage_ai_77810",
    createdAt: "2026-10-30 09:30 AM",
  },
];

export default function StudentWallet() {
  const [filter, setFilter] = useState<"ALL" | CreditTransactionType>("ALL");

  const filteredTransactions =
    filter === "ALL"
      ? STATIC_TRANSACTIONS
      : STATIC_TRANSACTIONS.filter((tx) => tx.type === filter);

  const getBadgeStyle = (type: CreditTransactionType) => {
    switch (type) {
      case "PURCHASE":
        return "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800";
      case "USAGE":
        return "bg-rose-50 text-rose-700 dark:bg-rose-950/70 dark:text-rose-300 border-rose-200 dark:border-rose-800";
      case "BONUS":
        return "bg-sky-50 text-sky-700 dark:bg-sky-950/70 dark:text-sky-300 border-sky-200 dark:border-sky-800";
      case "RESERVE":
        return "bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300 border-amber-200 dark:border-amber-800";
      case "REFUND":
        return "bg-purple-50 text-purple-700 dark:bg-purple-950/70 dark:text-purple-300 border-purple-200 dark:border-purple-800";
      default:
        return "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border-slate-200";
    }
  };

  return (
    <div className="bg-[#f1f5f9] dark:bg-slate-950 min-h-screen py-8 text-slate-800 dark:text-slate-100 transition-colors">
      <div className="max-w-[1256px] mx-auto px-4 md:px-6 space-y-8">
        {/* Header & Quick Action */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1.5">
              <Link to="/dashboard" className="hover:text-slate-800 dark:hover:text-white">
                Dashboard
              </Link>
              <span>/</span>
              <span className="text-sky-600 dark:text-sky-400 font-semibold">
                Credit Wallet & Ledger
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
              My Credit Balance & Transaction History
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Monitor your real-time spendable balance, reserved exam slots, and immutable transaction audit logs.
            </p>
          </div>

          <Link
            to="/credits"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-xs bg-sky-500 hover:bg-sky-600 text-white shadow-sm shadow-sky-500/25 transition-all self-start md:self-auto cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Buy More Credits</span>
          </Link>
        </div>

        {/* Top KPI Cards (CreditWallet Model) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Spendable Balance */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Spendable Balance
              </span>
              <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-100 dark:border-sky-800/80 flex items-center justify-center text-sky-600 dark:text-sky-400">
                <Zap className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-sky-600 dark:text-sky-400">
                445
              </span>
              <span className="text-xs font-semibold text-slate-400">Credits</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              Ready to spend immediately
            </p>
          </div>

          {/* Reserved Balance */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Reserved Balance
              </span>
              <div className="w-8 h-8 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-100 dark:border-amber-800/80 flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Lock className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-amber-500 dark:text-amber-400">
                50
              </span>
              <span className="text-xs font-semibold text-slate-400">Credits</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-amber-500" />
              Held for live exam contest
            </p>
          </div>

          {/* Total In Wallet */}
          <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs relative overflow-hidden">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                Total In Wallet
              </span>
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-slate-300">
                <Wallet className="w-4 h-4" />
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-800 dark:text-white">
                495
              </span>
              <span className="text-xs font-semibold text-slate-400">Credits</span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-mono text-[11px]">
              CreditWallet.balance
            </p>
          </div>
        </div>

        {/* Transaction History Ledger */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs overflow-hidden">
          {/* Header & Filter Tabs */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <Coins className="w-5 h-5 text-sky-500" />
                  Transaction Ledger & Records
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Complete records with balance tracking and transaction verification.
                </p>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              {(["ALL", "PURCHASE", "USAGE", "RESERVE", "BONUS"] as const).map(
                (type) => (
                  <button
                    key={type}
                    onClick={() => setFilter(type)}
                    className={`px-3 py-1.5 rounded-xl transition-colors cursor-pointer font-semibold ${
                      filter === type
                        ? "bg-sky-50 dark:bg-sky-950/80 text-sky-600 dark:text-sky-400 border border-sky-200 dark:border-sky-800"
                        : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 border border-transparent"
                    }`}
                  >
                    {type === "ALL" ? "All Records" : type}
                  </button>
                )
              )}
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
                  <th className="py-3 px-4 text-center">Idempotency Key</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-slate-700 dark:text-slate-200">
                {filteredTransactions.map((tx) => {
                  const isPositive = tx.amount > 0 && tx.type !== "RESERVE";
                  const isReserved = tx.type === "RESERVE" || tx.type === "RELEASE";

                  return (
                    <tr
                      key={tx.id}
                      className="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-3 px-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex items-center px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase border ${getBadgeStyle(
                              tx.type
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
                          {tx.referenceId?.replace(/_/g, " ")}
                        </div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          ref: {tx.referenceId}
                        </div>
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap text-slate-500 dark:text-slate-400 text-[11px]">
                        {tx.createdAt}
                      </td>

                      <td className="py-3 px-4 whitespace-nowrap text-right font-black text-sm">
                        <span
                          className={
                            isReserved
                              ? "text-amber-600 dark:text-amber-400"
                              : isPositive
                              ? "text-emerald-600 dark:text-emerald-400"
                              : "text-rose-600 dark:text-rose-400"
                          }
                        >
                          {tx.type === "RESERVE"
                            ? `Locked ${tx.amount}`
                            : tx.amount > 0
                            ? `+${tx.amount}`
                            : tx.amount}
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
                        <span
                          className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-1 rounded-md max-w-[140px] truncate"
                          title={tx.idempotencyKey}
                        >
                          <FileText className="w-3 h-3 text-emerald-500 shrink-0" />
                          {tx.idempotencyKey.slice(0, 14)}...
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>
              Showing{" "}
              <strong className="text-slate-800 dark:text-white">
                {filteredTransactions.length}
              </strong>{" "}
              transactions
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

