import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, ArrowRight, Coins, Loader2, RefreshCw, ShieldCheck, Sparkles, X } from "lucide-react";
import { useGetAllCreditPackagesQuery } from "@/redux/features/credit/credit.api";
import CreditPurchaseModal from "@/pages/Credits/CreditPurchaseModal";
import type { ICreditPackage } from "@/pages/Credits/credits.types";

interface CreditTopupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-BD", {
    style: "currency",
    currency: "BDT",
    maximumFractionDigits: Number.isInteger(price) ? 0 : 2,
  }).format(price);

export default function CreditTopupModal({ isOpen, onClose }: CreditTopupModalProps) {
  const [selectedPackage, setSelectedPackage] = useState<ICreditPackage | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const { data, isLoading, isFetching, isError, refetch } =
    useGetAllCreditPackagesQuery(undefined, { skip: !isOpen });

  const packages = useMemo(
    () =>
      (Array.isArray(data?.data) ? data.data : [])
        .filter((pkg) => pkg.isActive)
        .map((pkg) => ({ ...pkg, price: Number(pkg.price) || 0 }))
        .sort((a, b) => a.credits - b.credits),
    [data?.data],
  );

  useEffect(() => {
    if (!isOpen) {
      setSelectedPackage(null);
      return;
    }

    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "unset";
      returnFocusRef.current?.focus();
      returnFocusRef.current = null;
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || selectedPackage) return;

    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;
      const focusable = Array.from(
        dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ) ?? [],
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, selectedPackage]);

  if (!isOpen) return null;

  if (selectedPackage) {
    return <CreditPurchaseModal isOpen pkg={selectedPackage} onClose={onClose} />;
  }

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-3 backdrop-blur-xs sm:p-4"
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
      >
        <motion.section
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="credit-topup-title"
          aria-describedby="credit-topup-description"
          initial={{ opacity: 0, y: 12, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 8, scale: 0.98 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
          className="flex max-h-[calc(100dvh-1.5rem)] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900 sm:max-h-[calc(100dvh-2rem)]"
        >
          <header className="flex items-start justify-between gap-4 border-b border-slate-100 px-4 py-4 dark:border-slate-800 sm:px-6 sm:py-5">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-sky-100 bg-sky-50 text-sky-600 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-400">
                <Coins className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 id="credit-topup-title" className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
                  Top up AI exam credits
                </h2>
                <p id="credit-topup-description" className="mt-0.5 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Choose a package to keep generating personalized practice exams.
                </p>
              </div>
            </div>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close credit top-up"
              className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </header>

          <div className="overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
            <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-sky-100 bg-sky-50/70 px-3.5 py-3 text-sky-950 dark:border-sky-900/80 dark:bg-sky-950/50 dark:text-sky-100">
              <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-500" aria-hidden="true" />
              <p className="text-xs leading-5">
                Each AI practice exam uses <strong className="font-bold">10 credits</strong>. Purchased credits are added after secure payment confirmation.
              </p>
            </div>

            {isLoading ? (
              <div className="flex min-h-52 flex-col items-center justify-center gap-3 text-center" role="status">
                <Loader2 className="h-6 w-6 animate-spin text-sky-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">Loading credit packages</p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Finding the latest available options…</p>
                </div>
              </div>
            ) : isError ? (
              <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-rose-200 bg-rose-50/50 px-6 text-center dark:border-rose-900 dark:bg-rose-950/20">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-rose-500 shadow-sm dark:bg-slate-900">
                  <AlertCircle className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Packages could not be loaded</p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Check your connection and try again. Your wallet has not been changed.
                </p>
                <button
                  type="button"
                  onClick={() => void refetch()}
                  disabled={isFetching}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`} aria-hidden="true" />
                  Try again
                </button>
              </div>
            ) : packages.length === 0 ? (
              <div className="flex min-h-52 flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-6 text-center dark:border-slate-700">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <Coins className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">No packages available right now</p>
                <p className="mt-1 max-w-xs text-xs leading-5 text-slate-500 dark:text-slate-400">
                  Please check back shortly. Your current credits remain available to use.
                </p>
              </div>
            ) : (
              <div className="space-y-3" aria-label="Available credit packages">
                {packages.map((pkg) => {
                  const examCount = Math.floor(pkg.credits / 10);
                  return (
                    <button
                      key={pkg.id}
                      type="button"
                      onClick={() => setSelectedPackage(pkg)}
                      className="group w-full cursor-pointer rounded-xl border border-slate-200 bg-white p-4 text-left transition-all hover:border-sky-400 hover:shadow-sm focus-visible:border-sky-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 dark:border-slate-700 dark:bg-slate-900 dark:hover:border-sky-600"
                    >
                      <span className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <span className="flex min-w-0 items-center gap-3">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-sky-600 transition-colors group-hover:border-sky-200 group-hover:bg-sky-50 dark:border-slate-700 dark:bg-slate-800 dark:text-sky-400 dark:group-hover:border-sky-900 dark:group-hover:bg-sky-950">
                            <Coins className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <span className="min-w-0">
                            <span className="block truncate text-sm font-bold text-slate-900 dark:text-white">{pkg.name}</span>
                            <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                              <span className="font-bold text-sky-600 dark:text-sky-400">{pkg.credits} credits</span>
                              <span className="text-slate-300 dark:text-slate-600" aria-hidden="true">•</span>
                              <span className="text-slate-500 dark:text-slate-400">
                                {examCount > 0 ? `${examCount} AI ${examCount === 1 ? "exam" : "exams"}` : "Adds to your wallet"}
                              </span>
                            </span>
                          </span>
                        </span>
                        <span className="flex shrink-0 items-center justify-between gap-3 border-t border-slate-100 pt-3 sm:justify-end sm:border-0 sm:pt-0 dark:border-slate-800">
                          <span className="text-base font-black text-slate-900 dark:text-white">{formatPrice(pkg.price)}</span>
                          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500 text-white transition-colors group-hover:bg-sky-600">
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-4 flex items-center justify-center gap-1.5 text-[11px] font-medium text-slate-400 dark:text-slate-500">
              <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Secure checkout powered by Stripe
            </div>
          </div>
        </motion.section>
      </div>
    </AnimatePresence>
  );
}
