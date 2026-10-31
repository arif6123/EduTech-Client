import { useState } from "react";
import { Search } from "lucide-react";
import type { ICreditWallet } from "@/pages/Credits/credits.types";

interface AdminStudentWalletsTableProps {
  wallets: ICreditWallet[];
  onAdjustClick: (studentId: string) => void;
}

export default function AdminStudentWalletsTable({
  wallets,
  onAdjustClick,
}: AdminStudentWalletsTableProps) {
  const [search, setSearch] = useState("");

  const filteredWallets = wallets.filter(
    (w) =>
      (w.studentName || "").toLowerCase().includes(search.toLowerCase()) ||
      (w.email || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
        <div className="relative w-64">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
          <input
            type="text"
            placeholder="Search student or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:border-sky-500"
          />
        </div>
        <span className="text-xs text-slate-400 font-medium">
          {filteredWallets.length} Student Accounts
        </span>
      </div>

      {filteredWallets.length === 0 ? (
        <div className="p-12 text-center text-slate-400 text-xs font-semibold">
          No student wallets found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-100 dark:border-slate-800">
              <tr>
                <th className="py-3 px-4">Student</th>
                <th className="py-3 px-4">Spendable Balance</th>
                <th className="py-3 px-4">Reserved (Escrow)</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
              {filteredWallets.map((w) => (
                <tr key={w.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                  <td className="py-3 px-4">
                    <div className="font-bold text-slate-900 dark:text-white">
                      {w.studentName || "Student"}
                    </div>
                    <div className="text-[11px] text-slate-400">{w.email || "-"}</div>
                  </td>
                  <td className="py-3 px-4 font-black text-emerald-600 dark:text-emerald-400 text-sm">
                    {w.balance} Cr
                  </td>
                  <td className="py-3 px-4 text-slate-400">{w.reservedBalance || 0} Cr</td>
                  <td className="py-3 px-4 font-extrabold text-slate-900 dark:text-white">
                    {w.balance + (w.reservedBalance || 0)} Cr
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onAdjustClick(w.studentId)}
                      className="px-2.5 py-1 rounded-lg text-xs font-bold text-sky-600 bg-sky-50 dark:bg-sky-950/60 hover:bg-sky-100 transition-colors border border-sky-100 dark:border-sky-800 cursor-pointer"
                    >
                      &plusmn; Adjust
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

