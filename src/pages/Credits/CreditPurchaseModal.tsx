import { useState, useEffect } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "@/lib/stripe";
import { X, CreditCard } from "lucide-react";
import CreditStripeCheckout from "./components/CreditStripeCheckout";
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
  const [isProcessing, setIsProcessing] = useState(false);

  // Close on ESC key and prevent body scroll when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !isProcessing) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, isProcessing, onClose]);

  if (!isOpen || !pkg) return null;

  const priceNum = typeof pkg.price === "number" ? pkg.price : Number(pkg.price) || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white dark:bg-slate-900 max-w-lg w-full rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={() => {
            if (!isProcessing) onClose();
          }}
          disabled={isProcessing}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 dark:hover:text-white disabled:opacity-30 w-8 h-8 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2.5 mb-1.5">
            <div className="w-8 h-8 rounded-xl bg-sky-50 dark:bg-sky-950 flex items-center justify-center text-sky-600 dark:text-sky-400">
              <CreditCard className="w-4 h-4" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              Buy Credits with Stripe
            </h3>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Instant credit top-up with secure Stripe payment confirmation.
          </p>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5">
          {/* Selected Package Summary Card */}
          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700/60 flex items-center justify-between">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                Selected Package
              </span>
              <h4 className="text-sm font-bold text-slate-800 dark:text-white mt-0.5">
                {pkg.name}
              </h4>
              <span className="text-xs font-semibold text-sky-600 dark:text-sky-400">
                +{pkg.credits} Credits Added
              </span>
            </div>
            <div className="text-right">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold block">
                Total Payable
              </span>
              <span className="text-xl font-black text-slate-900 dark:text-white">
                ৳{priceNum}
              </span>
              <span className="text-[10px] text-slate-400 block">Currency: BDT</span>
            </div>
          </div>

          {/* Stripe Card Checkout Form */}
          {stripePromise ? (
            <Elements stripe={stripePromise}>
              <CreditStripeCheckout
                pkg={pkg}
                onClose={onClose}
                isProcessing={isProcessing}
                setIsProcessing={setIsProcessing}
              />
            </Elements>
          ) : (
            <div className="p-4 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs text-amber-800 dark:text-amber-200">
              <p className="font-semibold mb-1">Stripe Publishable Key Required</p>
              Please set <code className="font-mono bg-amber-100 dark:bg-amber-900/60 px-1 py-0.5 rounded">VITE_STRIPE_PUBLISHABLE_KEY</code> in your <code className="font-mono bg-amber-100 dark:bg-amber-900/60 px-1 py-0.5 rounded">.env</code> file to enable card payments.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
