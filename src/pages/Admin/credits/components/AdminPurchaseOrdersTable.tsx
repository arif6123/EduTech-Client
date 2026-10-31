import type { ICreditPurchase } from "@/pages/Credits/credits.types";

interface AdminPurchaseOrdersTableProps {
  purchases: ICreditPurchase[];
  onApprove: (id: string) => void;
}

export default function AdminPurchaseOrdersTable({
  purchases,
  onApprove,
}: AdminPurchaseOrdersTableProps) {
  if (purchases.length === 0) {
    return (
      <div className="p-12 text-center text-slate-400 text-xs font-semibold">
        No purchase orders found.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-xs">
        <thead className="bg-slate-50 dark:bg-slate-800/50 text-slate-500 uppercase tracking-wider font-semibold border-b border-slate-100 dark:border-slate-800">
          <tr>
            <th className="py-3 px-4">Student</th>
            <th className="py-3 px-4">Package</th>
            <th className="py-3 px-4">Amount</th>
            <th className="py-3 px-4">Method & TRX</th>
            <th className="py-3 px-4">Status</th>
            <th className="py-3 px-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-medium">
          {purchases.map((pur) => (
            <tr key={pur.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
              <td className="py-3 px-4">
                <div className="font-bold text-slate-900 dark:text-white">
                  {pur.studentName}
                </div>
                <div className="text-[11px] text-slate-400">{pur.paymentReference || "Manual Order"}</div>
              </td>
              <td className="py-3 px-4 font-bold text-sky-600 dark:text-sky-400">
                {pur.packageName} ({pur.credits} Cr)
              </td>
              <td className="py-3 px-4 font-extrabold text-slate-900 dark:text-white">
                ৳{pur.amount}
              </td>
              <td className="py-3 px-4">
                <span className="font-bold uppercase text-[10px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                  {pur.paymentProvider}
                </span>
                <div className="font-mono text-[11px] text-slate-400 mt-0.5">
                  {pur.transactionId}
                </div>
              </td>
              <td className="py-3 px-4">
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    pur.status === "PAID"
                      ? "bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600"
                      : pur.status === "PENDING"
                      ? "bg-amber-50 dark:bg-amber-950/60 text-amber-600"
                      : "bg-rose-50 dark:bg-rose-950/60 text-rose-600"
                  }`}
                >
                  {pur.status}
                </span>
              </td>
              <td className="py-3 px-4 text-right space-x-1">
                {pur.status === "PENDING" && (
                  <button
                    onClick={() => onApprove(pur.id)}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold text-white bg-emerald-500 hover:bg-emerald-600 transition-colors cursor-pointer"
                  >
                    Approve
                  </button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

