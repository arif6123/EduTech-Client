import { useState } from "react";
import { X, ShieldCheck, ArrowRight } from "lucide-react";
import type { ICreditPackage } from "./credits.types";

interface CreditPurchaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  pkg: ICreditPackage | null;
}

export default function CreditPurchaseModal({
  isOpen,
  onClose,
  pkg,
}: CreditPurchaseModalProps) {
  const [provider, setProvider] = useState<"BKASH" | "NAGAD" | "CARD">("BKASH");
  const [phone, setPhone] = useState("1712345678");

  if (!isOpen || !pkg) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 max-w-lg w-full rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-white w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white">
              Complete Credit Purchase
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Instant credit top-up with secure gateway verification.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Selected Package Summary Card */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
            <div>
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block">
                Selected Package
              </span>
              <h4 className="text-base font-bold text-slate-800 dark:text-white mt-0.5">
                {pkg.name}
              </h4>
              <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                +{pkg.credits} Credits Added
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block">
                Total Payable
              </span>
              <span className="text-2xl font-black text-slate-900 dark:text-white">
                ৳{pkg.price.toFixed(2)}
              </span>
              <span className="text-[10px] text-slate-400 block">Currency: BDT</span>
            </div>
          </div>

          {/* Payment Method Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
              Select Payment Method
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setProvider("BKASH")}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all cursor-pointer ${
                  provider === "BKASH"
                    ? "border-sky-500 bg-sky-50/50 dark:bg-sky-950/40 text-slate-900 dark:text-white font-bold"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-pink-500 text-white font-black text-xs flex items-center justify-center mb-1 shadow-xs">
                  bK
                </div>
                <span className="text-xs font-bold">bKash</span>
                <span className="text-[10px] text-slate-400">Instant</span>
              </button>

              <button
                type="button"
                onClick={() => setProvider("NAGAD")}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all cursor-pointer ${
                  provider === "NAGAD"
                    ? "border-sky-500 bg-sky-50/50 dark:bg-sky-950/40 text-slate-900 dark:text-white font-bold"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-orange-500 text-white font-black text-xs flex items-center justify-center mb-1 shadow-xs">
                  NG
                </div>
                <span className="text-xs font-bold">Nagad</span>
                <span className="text-[10px] text-slate-400">Instant</span>
              </button>

              <button
                type="button"
                onClick={() => setProvider("CARD")}
                className={`flex flex-col items-center justify-center p-3 rounded-xl border transition-all cursor-pointer ${
                  provider === "CARD"
                    ? "border-sky-500 bg-sky-50/50 dark:bg-sky-950/40 text-slate-900 dark:text-white font-bold"
                    : "border-slate-200 dark:border-slate-700 hover:border-slate-300 text-slate-700 dark:text-slate-300"
                }`}
              >
                <div className="w-8 h-8 rounded-lg bg-slate-700 text-white font-black text-xs flex items-center justify-center mb-1 shadow-xs">
                  CR
                </div>
                <span className="text-xs font-bold">Card</span>
                <span className="text-[10px] text-slate-400">Visa / MC</span>
              </button>
            </div>
          </div>

          {/* Account Mobile Input */}
          <div className="space-y-1.5">
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Account / Mobile Number
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-xs font-bold text-slate-400">
                +880
              </span>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-14 pr-3 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all font-mono"
              />
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-6 bg-slate-50 dark:bg-slate-800/40 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <button
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-200/60 dark:hover:bg-slate-700 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-sm shadow-sky-500/25 transition-all cursor-pointer flex items-center gap-2"
          >
            <span>Pay & Add Credits</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

