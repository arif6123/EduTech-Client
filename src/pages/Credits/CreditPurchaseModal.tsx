import { useState, useEffect, useRef } from "react";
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
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);

  // Close on ESC key and prevent body scroll when open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen && !isProcessing) {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key !== "Tab" || !isOpen) return;
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    if (isOpen) {
      returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();
      document.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      document.removeEventListener("keydown", handleKeyDown);
      returnFocusRef.current?.focus();
    };
  }, [isOpen, isProcessing, onClose]);

  if (!isOpen || !pkg) return null;

  const priceNum = typeof pkg.price === "number" ? pkg.price : Number(pkg.price) || 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-3 backdrop-blur-xs animate-in fade-in duration-200 sm:p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="credit-purchase-title"
        aria-describedby="credit-purchase-description"
        className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:max-h-[calc(100dvh-2rem)]"
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 p-4 dark:border-slate-800 sm:p-6">
          <div className="min-w-0">
            <div className="mb-1.5 flex items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-600 dark:bg-sky-950 dark:text-sky-400">
                <CreditCard className="h-4 w-4" />
              </div>
              <h3 id="credit-purchase-title" className="min-w-0 text-lg font-bold leading-tight text-slate-900 dark:text-white">
                Buy Credits with Stripe
              </h3>
            </div>
            <p id="credit-purchase-description" className="text-xs leading-5 text-slate-500 dark:text-slate-400">
              Instant credit top-up with secure Stripe payment confirmation.
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => {
              if (!isProcessing) onClose();
            }}
            disabled={isProcessing}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-30 dark:hover:bg-slate-800 dark:hover:text-white"
            aria-label="Close payment dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-4 sm:p-6">
          {/* Selected Package Summary Card */}
          <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700/60 dark:bg-slate-800/60 min-[380px]:flex-row min-[380px]:items-center min-[380px]:justify-between">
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
            <div className="text-left min-[380px]:text-right">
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
