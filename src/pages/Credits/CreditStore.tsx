import { useState } from "react";
import { Link } from "react-router";
import {
  Coins,
  ArrowRight,
  Check,
  Zap,
  MessageSquare,
  Award,
  BookOpen,
  ShieldCheck,
  Loader2,
} from "lucide-react";
import type { ICreditPackage } from "./credits.types";
import { useGetAllCreditPackagesQuery } from "@/redux/features/credit/credit.api";
import CreditPurchaseModal from "./CreditPurchaseModal";

// Current package metadata preserved for features, badges and future schema expansion
const PRESERVED_PACKAGE_TEMPLATES = [
  {
    id: "pkg_starter_50",
    name: "Starter Trial Pack",
    credits: 50,
    price: 50.0,
    isActive: true,
    badge: null,
    popular: false,
    features: [
      "5 Practice AI Doubts",
      "1 Model Exam Evaluation",
      "Standard Support",
      "Lifetime Validity",
    ],
  },
  {
    id: "pkg_learner_200",
    name: "Standard Learner",
    credits: 200,
    price: 180.0,
    isActive: true,
    badge: "Save 10%",
    popular: false,
    features: [
      "25 Practice AI Doubts",
      "4 Full Model Exams",
      "Detailed PDF Reports",
      "Email Support",
    ],
  },
  {
    id: "pkg_pro_500",
    name: "Pro Scholar Pack",
    credits: 500,
    price: 400.0,
    isActive: true,
    badge: "Most Popular",
    popular: true,
    features: [
      "70 Practice AI Doubts",
      "12 Full Model Exams",
      "Topic-wise AI Flashcards",
      "Priority Evaluation",
    ],
  },
  {
    id: "pkg_master_1200",
    name: "Ultimate Exam Master",
    credits: 1200,
    price: 850.0,
    isActive: true,
    badge: "Best Value",
    popular: false,
    features: [
      "Unlimited Practice AI Doubts",
      "30 Complete HSC Model Tests",
      "Full Leaderboard Access",
      "1-on-1 Mentor Session",
    ],
  },
];

export default function CreditStore() {
  const [selectedPkg, setSelectedPkg] = useState<ICreditPackage | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Fetch real active credit packages from API
  const { data: response, isLoading } = useGetAllCreditPackagesQuery();

  const backendPackages = response?.data;

  // Merge: Only overwrite fields that come from backend (name, credits, price, id)
  // Non-backend fields (features, badge, popular) are preserved as they are
  const packages: ICreditPackage[] = (
    Array.isArray(backendPackages) && backendPackages.length > 0
      ? backendPackages.map((pkg, idx) => {
          const preserved = PRESERVED_PACKAGE_TEMPLATES[idx % PRESERVED_PACKAGE_TEMPLATES.length];
          return {
            id: pkg.id,
            name: pkg.name, // Real from backend
            credits: pkg.credits, // Real from backend
            price: Number(pkg.price), // Real from backend
            isActive: pkg.isActive, // Real from backend
            createdAt: pkg.createdAt, // Real from backend
            badge: preserved.badge, // Preserved as is
            popular: preserved.popular, // Preserved as is
            features: preserved.features, // Preserved as is
          };
        })
      : PRESERVED_PACKAGE_TEMPLATES
  );

  const handleOpenPurchase = (pkg: ICreditPackage) => {
    setSelectedPkg(pkg);
    setIsModalOpen(true);
  };

  return (
    <div className="bg-[#f1f5f9] dark:bg-slate-950 min-h-screen py-8 text-slate-800 dark:text-slate-100 transition-colors">
      <div className="max-w-[1256px] mx-auto px-4 md:px-6 space-y-10">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-sky-50 via-white to-sky-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-slate-800/60 rounded-3xl p-6 sm:p-10 border border-sky-100 dark:border-slate-800 shadow-xs relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 bg-white dark:bg-slate-800 border border-sky-200 dark:border-sky-800 px-3 py-1 rounded-xl shadow-2xs">
              <Zap className="w-3.5 h-3.5" />
              Instant Top-Up & Exam Access
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
              Power Your Learning with <span className="text-sky-500">EduTech Credits</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Use credits to ask unlimited AI Doubts, participate in live model tests, generate personalized mock exams, and download premium study guides.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs">
                <span className="text-slate-400 font-medium">Your Current Balance:</span>
                <span className="font-black text-sky-600 dark:text-sky-400 text-sm">
                  450 Credits
                </span>
              </div>

              <Link
                to="/wallet"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 hover:text-sky-600 dark:hover:text-sky-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-sky-300 dark:hover:border-sky-700 transition-all cursor-pointer shadow-2xs"
              >
                <span>View My Transaction Ledger & History</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Packages Grid */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Coins className="w-5 h-5 text-sky-500" />
                Choose a Credit Package
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Choose the credit package that suits your study routine. Credits never expire.
              </p>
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
