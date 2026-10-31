import { useState } from "react";
import { X } from "lucide-react";
import type { ICreditWallet, CreditTransactionType } from "@/pages/Credits/credits.types";

interface AdminAdjustmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  wallets: ICreditWallet[];
  preSelectedStudentId?: string | null;
  onAdjust?: (studentId: string, type: CreditTransactionType, amount: number, reason: string) => void;
}

export default function AdminAdjustmentModal({
  isOpen,
  onClose,
  wallets,
  preSelectedStudentId,
  onAdjust,
}: AdminAdjustmentModalProps) {
  const [selectedStudent, setSelectedStudent] = useState(
    preSelectedStudentId || (wallets[0]?.studentId ?? "")
  );
  const [type, setType] = useState<CreditTransactionType>("BONUS");
  const [amount, setAmount] = useState("");
  const [reason, setReason] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = parseInt(amount) || 0;
    if (onAdjust && parsedAmount !== 0) {
      onAdjust(selectedStudent, type, parsedAmount, reason || "Admin Manual Adjustment");
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
      <div className="bg-white dark:bg-slate-900 max-w-md w-full rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-sky-50 dark:bg-sky-950 text-sky-600 flex items-center justify-center font-bold text-xs">
              ±
            </div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              Manual Credit Adjustment
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Select Student
            </label>
            <select
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-hidden"
            >
              {wallets.map((w) => (
                <option key={w.studentId} value={w.studentId}>
                  {w.studentName || w.studentId} ({w.email || "student"}) - Bal: {w.balance} Cr
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Adjustment Type
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value as CreditTransactionType)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-hidden"
              >
                <option value="BONUS">BONUS (Grant)</option>
                <option value="ADJUSTMENT">ADJUSTMENT</option>
                <option value="REFUND">REFUND</option>
              </select>
            </div>
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Credits (+ or -)
              </label>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="e.g. 50 or -20"
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Reason / Reference Note
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="e.g. Model Test 1st Rank Award"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus:outline-hidden"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 cursor-pointer shadow-xs"
            >
              Execute Adjustment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

