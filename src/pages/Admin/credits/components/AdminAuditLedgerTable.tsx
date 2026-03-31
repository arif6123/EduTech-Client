import type { ICreditTransaction } from "@/pages/Credits/credits.types";

interface AdminAuditLedgerTableProps {
  transactions: ICreditTransaction[];
}

export default function AdminAuditLedgerTable({
  transactions,
}: AdminAuditLedgerTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="p-12 text-center text-slate-400 text-xs font-semibold">
        No transaction records found in the audit ledger.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-100 dark:border-slate-800">
          <tr>
            <th className="py-3 px-4">Type</th>
            <th className="py-3 px-4">Student</th>
            <th className="py-3 px-4">Reference</th>
            <th className="py-3 px-4">Date</th>
            <th className="py-3 px-4 text-right">Credit Flow</th>
            <th className="py-3 px-4 text-right">Balance After</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
          {transactions.map((tx) => (
            <tr key={tx.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
              <td className="py-3 px-4">
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {tx.type}
                </span>
              </td>
              <td className="py-3 px-4 font-bold text-slate-900 dark:text-white">
                {tx.studentName || "Student"}
              </td>
              <td className="py-3 px-4 text-slate-600 dark:text-slate-400">
                {tx.referenceId || "-"}
              </td>
              <td className="py-3 px-4 whitespace-nowrap text-slate-400 text-[11px]">
                {tx.createdAt}
              </td>
              <td className="py-3 px-4 text-right font-black">
                <span
                  className={
                    tx.amount > 0 ? "text-emerald-600" : "text-rose-600"
                  }
                >
                  {tx.amount > 0 ? `+${tx.amount}` : tx.amount} Cr
                </span>
              </td>
              <td className="py-3 px-4 text-right font-bold text-slate-700 dark:text-slate-300">
                {tx.balanceAfter} Cr
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

