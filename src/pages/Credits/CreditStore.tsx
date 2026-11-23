import { useState } from "react";
import { Link } from "react-router";
import {
  Coins,
  ArrowRight,
  Check,
  MessageSquare,
  Award,
  BookOpen,
  ShieldCheck,
  Loader2,
  RefreshCw,
} from "lucide-react";
import type { ICreditPackage } from "./credits.types";
import { useGetAllCreditPackagesQuery } from "@/redux/features/credit/credit.api";
import CreditPurchaseModal from "./CreditPurchaseModal";
import PublicPageBanner from "@/components/layout/PublicPageBanner";

export default function CreditStore() {
  const [selectedPkg, setSelectedPkg] = useState<ICreditPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch real active credit packages from API
  const { data: response, isLoading, isError, isFetching, refetch } =
    useGetAllCreditPackagesQuery();

  const backendPackages = response?.data;

  const packages: ICreditPackage[] = Array.isArray(backendPackages)
    ? backendPackages
        .filter((pkg) => pkg.isActive)
        .map((pkg) => ({ ...pkg, price: Number(pkg.price) || 0 }))
        .sort((a, b) => a.credits - b.credits)
    : [];

  const handleOpenPurchase = (pkg: ICreditPackage) => {
    setSelectedPkg(pkg);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-[#f1f5f9] dark:bg-slate-950 min-h-screen text-slate-800 dark:text-slate-100 transition-colors">
      <PublicPageBanner title="Credit Packages" />
      <div className="max-w-[1256px] mx-auto px-4 py-8 md:px-6 space-y-10">

        {/* Packages Grid */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Coins className="w-5 h-5 text-sky-500" />
                Choose a Credit Package
              </h2>
            </div>

            <div className="flex items-center gap-1 bg-slate-200/60 dark:bg-slate-800 p-1 rounded-xl text-xs font-medium self-start sm:self-auto">
              <button className="px-3 py-1.5 rounded-lg bg-white dark:bg-slate-900 text-slate-800 dark:text-white font-semibold shadow-2xs">
                All Packages ({packages.length})
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {isLoading ? (
              <div className="col-span-full flex flex-col items-center justify-center p-16 text-slate-400 text-xs font-semibold gap-3">
                <Loader2 className="w-7 h-7 animate-spin text-sky-500" />
                <span>Loading active credit packages...</span>
              </div>
            ) : isError ? (
              <div className="col-span-full flex flex-col items-center justify-center gap-3 rounded-2xl border border-rose-200 bg-white p-12 text-center dark:border-rose-900 dark:bg-slate-900">
                <p className="text-sm font-bold text-slate-900 dark:text-white">Unable to load credit packages</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Please check your connection and try again.</p>
                <button
                  type="button"
                  onClick={() => void refetch()}
                  disabled={isFetching}
                  className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-bold text-white hover:bg-sky-600 disabled:opacity-60"
                >
                  <RefreshCw className={`h-3.5 w-3.5 ${isFetching ? "animate-spin" : ""}`} />
                  Try again
                </button>
              </div>
            ) : packages.length === 0 ? (
              <div className="col-span-full rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center dark:border-slate-700 dark:bg-slate-900">
                <p className="text-sm font-bold text-slate-900 dark:text-white">No active credit packages</p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">New packages will appear here when they become available.</p>
              </div>
            ) : (
              packages.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`relative bg-white dark:bg-slate-900 rounded-2xl border ${
                    pkg.popular
                      ? "border-sky-500 shadow-md shadow-sky-500/10 dark:border-sky-500"
                      : "border-slate-200 dark:border-slate-800"
                  } p-5 flex flex-col justify-between transition-all hover:shadow-lg hover:-translate-y-0.5`}
                >
                  {pkg.badge && (
                    <div
                      className={`absolute -top-3 right-4 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        pkg.popular
                          ? "bg-sky-500 text-white"
                          : "bg-slate-800 dark:bg-slate-700 text-white"
                      } shadow-xs`}
                    >
                      {pkg.badge}
                    </div>
                  )}

                  <div>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                      {pkg.name}
                    </span>
                    <div className="flex items-baseline gap-1.5 mt-2">
                      <span className="text-3xl font-black text-slate-900 dark:text-white">
                        ৳{pkg.price.toFixed(0)}
                      </span>
                      <span className="text-xs font-semibold text-slate-400">
                        / BDT
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-sky-50 dark:bg-sky-950/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 font-bold text-xs mt-3 mb-4">
                      <Coins className="w-3.5 h-3.5 text-sky-500" />
                      <span>+{pkg.credits} Credits Added</span>
                    </div>

                    {pkg.features && pkg.features.length > 0 && (
                      <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-400 border-t border-slate-100 dark:border-slate-800/80 pt-3">
                        {pkg.features.map((f, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="mt-6 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                    <button
                      onClick={() => handleOpenPurchase(pkg)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        pkg.popular
                          ? "bg-sky-500 hover:bg-sky-600 text-white shadow-sm shadow-sky-500/25"
                          : "bg-slate-100 hover:bg-sky-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white hover:text-sky-600 dark:hover:text-sky-400 border border-slate-200 dark:border-slate-700"
                      }`}
                    >
                      <span>Buy Package</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
          <div className="text-center max-w-xl mx-auto">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              What can you do with EduTech Credits?
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Flexible pay-as-you-learn micro-credits with zero monthly subscription lock-ins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-50 dark:bg-sky-950 flex items-center justify-center text-sky-600 dark:text-sky-400 shrink-0 border border-sky-100 dark:border-sky-800">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  AI Doubt Assistant
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  24/7 instant question explanations with step-by-step LaTeX formula derivations. (5 Credits/Doubt)
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0 border border-emerald-100 dark:border-emerald-800">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  HSC Mega Model Tests
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Participate in live timed model exams with negative marking, AI analytics, and merit rankings. (25 Credits/Exam)
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 flex items-center justify-center text-purple-600 dark:text-purple-400 shrink-0 border border-purple-100 dark:border-purple-800">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                  Curated Solution Handbooks
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                  Download chapter-wise board question banks, solved past papers, and formula cheat sheets. (15 Credits/Item)
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Reassurance Banner */}
        <div className="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 dark:text-white">
                Looking for your transaction history & receipts?
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                All credit purchases, reservations, and usages are recorded in your personal student ledger.
              </p>
            </div>
          </div>

          <Link
            to="/wallet"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white dark:bg-slate-800 dark:hover:bg-slate-700 transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer"
          >
            <span>Go to Student Wallet & Ledger</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* Checkout Modal */}
      <CreditPurchaseModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        pkg={selectedPkg}
      />
    </div>
  );
}
