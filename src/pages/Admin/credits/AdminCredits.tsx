import { useState } from "react";
import { Plus, Package, Clock, Users, FileText } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import type {
  ICreditPackage,
  ICreditPurchase,
  ICreditWallet,
  ICreditTransaction,
} from "@/pages/Credits/credits.types";
import { useGetAllCreditPackagesQuery } from "@/redux/features/credit/credit.api";
import AdminCreditStats from "./components/AdminCreditStats";
import AdminPackageGrid from "./components/AdminPackageGrid";
import AdminPurchaseOrdersTable from "./components/AdminPurchaseOrdersTable";
import AdminStudentWalletsTable from "./components/AdminStudentWalletsTable";
import AdminAuditLedgerTable from "./components/AdminAuditLedgerTable";
import AdminPackageModal from "./components/AdminPackageModal";
import AdminAdjustmentModal from "./components/AdminAdjustmentModal";

type TabKey = "packages" | "purchases" | "wallets" | "ledger";

export default function AdminCredits() {
  const [activeTab, setActiveTab] = useState<TabKey>("packages");

  // RTK Query hook - Single source of truth
  const { data: creditPackagesResponse, isLoading: isPackagesLoading } =
    useGetAllCreditPackagesQuery();

  // Pure derived state from RTK Query cache
  const packages: ICreditPackage[] = (creditPackagesResponse?.data || []).map(
    (pkg) => ({
      id: pkg.id,
      name: pkg.name,
      credits: pkg.credits,
      price: Number(pkg.price),
      isActive: pkg.isActive,
      createdAt: pkg.createdAt,
    })
  );

  // Modals state
  const [isPkgModalOpen, setIsPkgModalOpen] = useState(false);
  const [isAdjModalOpen, setIsAdjModalOpen] = useState(false);
  const [editingPkg, setEditingPkg] = useState<ICreditPackage | null>(null);
  const [selectedStudentForAdj, setSelectedStudentForAdj] = useState<string | null>(null);

  // Derived counts
  const activeCount = packages.filter((p) => p.isActive).length;

  // Placeholder states for other tabs (ready for future RTK Query endpoints)
  const [purchases] = useState<ICreditPurchase[]>([]);
  const [wallets] = useState<ICreditWallet[]>([]);
  const [transactions] = useState<ICreditTransaction[]>([]);

  const tabs: Array<{
    id: TabKey;
    label: string;
    icon: typeof Package;
    badge?: number;
  }> = [
    {
      id: "packages",
      label: "Credit Packages",
      icon: Package,
      badge: packages.length,
    },
    {
      id: "purchases",
      label: "Purchase Orders",
      icon: Clock,
      badge: purchases.length,
    },
    {
      id: "wallets",
      label: "Student Wallets",
      icon: Users,
    },
    {
      id: "ledger",
      label: "Global Audit Ledger",
      icon: FileText,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">
            Credit Management System
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Manage packages, verify payments, audit transactions, and perform student adjustments.
          </p>
        </div>

        <button
          onClick={() => {
            setSelectedStudentForAdj(null);
            setIsAdjModalOpen(true);
          }}
          className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-sm shadow-sky-500/20 flex items-center gap-1.5 cursor-pointer self-start sm:self-auto active:scale-95 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Manual Adjustment / Bonus</span>
        </button>
      </div>

      {/* Top KPI Stats */}
      <AdminCreditStats
        totalRevenue={0}
        totalCirculation={0}
        pendingPurchases={purchases.length}
        activeCount={activeCount}
      />

      {/* Main Tabs Container */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
        {/* Modern Segmented Navigation Bar */}
        <div className="p-3 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-50/60 dark:bg-slate-900/40">
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl overflow-x-auto max-w-full">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs font-bold transition-colors flex items-center gap-2 cursor-pointer shrink-0 select-none ${
                    isActive
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {/* Smooth Sliding Active Pill Indicator */}
                  {isActive && (
                    <motion.div
                      layoutId="activeCreditTabPill"
                      className="absolute inset-0 bg-white dark:bg-slate-900 rounded-lg shadow-2xs border border-slate-200/60 dark:border-slate-700/60"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}

                  <span className="relative z-10 flex items-center gap-2">
                    <Icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                          isActive
                            ? "bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300"
                            : "bg-slate-200/80 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action Button on Tab Bar */}
          {activeTab === "packages" && (
            <button
              onClick={() => {
                setEditingPkg(null);
                setIsPkgModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 shadow-sm shadow-sky-500/20 transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Create New Package</span>
            </button>
          )}
        </div>

        {/* Tab Content with Fluid Motion Fade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            {activeTab === "packages" && (
              <AdminPackageGrid
                packages={packages}
                isLoading={isPackagesLoading}
                warningMessage={null}
                onToggle={() => {}}
                onEdit={(pkg) => {
                  setEditingPkg(pkg);
                  setIsPkgModalOpen(true);
                }}
                onDelete={() => {}}
                onAddNew={() => {
                  setEditingPkg(null);
                  setIsPkgModalOpen(true);
                }}
              />
            )}

            {activeTab === "purchases" && (
              <AdminPurchaseOrdersTable
                purchases={purchases}
                onApprove={() => {}}
              />
            )}

            {activeTab === "wallets" && (
              <AdminStudentWalletsTable
                wallets={wallets}
                onAdjustClick={(studentId) => {
                  setSelectedStudentForAdj(studentId);
                  setIsAdjModalOpen(true);
                }}
              />
            )}

            {activeTab === "ledger" && (
              <AdminAuditLedgerTable transactions={transactions} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Package Creation & Edit Modal */}
      <AdminPackageModal
        isOpen={isPkgModalOpen}
        onClose={() => {
          setIsPkgModalOpen(false);
          setEditingPkg(null);
        }}
        initialData={editingPkg}
      />

      {/* Manual Adjustment Modal */}
      <AdminAdjustmentModal
        isOpen={isAdjModalOpen}
        onClose={() => setIsAdjModalOpen(false)}
        wallets={wallets}
        preSelectedStudentId={selectedStudentForAdj}
        onAdjust={() => {}}
      />
    </div>
  );
}
