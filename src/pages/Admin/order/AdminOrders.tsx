import { useState, useMemo, useEffect } from "react";
import { motion } from "motion/react";
import { Download, Printer, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import {
  useGetAllOrdersAdminQuery,
  useUpdateDeliveryStatusMutation,
} from "@/redux/features/order/order.api";
import type { IBookOrder, DeliveryStatus, PaymentMethod } from "@/redux/features/order/order.types";

import OrderStatsCards from "./components/OrderStatsCards";
import OrderFilters from "./components/OrderFilters";
import OrderTable from "./components/OrderTable";
import OrderDetailsModal from "./components/OrderDetailsModal";
import CourierDispatchModal from "./components/CourierDispatchModal";
import AdminDataPanel from "@/components/ui/admin-data-panel";

export default function AdminOrders() {
  // 1. RTK Query Hooks
  const { data: serverResponse, isLoading, refetch } = useGetAllOrdersAdminQuery(undefined);
  const [updateDeliveryStatus] = useUpdateDeliveryStatusMutation();

  // Local state for optimistic status updates
  const [localOrders, setLocalOrders] = useState<IBookOrder[]>([]);

  // Sync server data when loaded
  useEffect(() => {
    if (serverResponse?.data) {
      setLocalOrders(serverResponse.data);
    }
  }, [serverResponse?.data]);

  // 2. Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [currentStatus, setCurrentStatus] = useState<"ALL" | DeliveryStatus>("ALL");
  const [paymentMethod, setPaymentMethod] = useState<"ALL" | PaymentMethod>("ALL");
  const [formatFilter, setFormatFilter] = useState<"ALL" | "HARDCOPY" | "SOFTCOPY">("ALL");

  // 3. Modals State
  const [activeDetailsOrder, setActiveDetailsOrder] = useState<IBookOrder | null>(null);
  const [activeDispatchOrder, setActiveDispatchOrder] = useState<IBookOrder | null>(null);

  // 4. Dynamic KPI Stats
  const stats = useMemo(() => {
    const total = localOrders.length;
    const pending = localOrders.filter((o) => o.deliveryStatus === "PENDING").length;
    const shipped = localOrders.filter((o) => o.deliveryStatus === "SHIPPED").length;
    const totalCodDue = localOrders.reduce((sum, o) => sum + (o.dueAmount || 0), 0);

    const counts = {
      ALL: total,
      PENDING: pending,
      SHIPPED: shipped,
      DELIVERED: localOrders.filter((o) => o.deliveryStatus === "DELIVERED").length,
      CANCELLED: localOrders.filter((o) => o.deliveryStatus === "CANCELLED").length,
    };

    return { total, pending, shipped, totalCodDue, counts };
  }, [localOrders]);

  // 5. Filtered Orders Computation
  const filteredOrders = useMemo(() => {
    return localOrders.filter((order) => {
      // Status filter
      if (currentStatus !== "ALL" && order.deliveryStatus !== currentStatus) {
        return false;
      }

      // Payment method filter
      if (paymentMethod !== "ALL" && order.paymentMethod !== paymentMethod) {
        return false;
      }

      // Format filter
      if (formatFilter === "HARDCOPY") {
        const hasHard = order.items.some((i) => (i.copyType || "").toLowerCase().includes("hard"));
        if (!hasHard) return false;
      } else if (formatFilter === "SOFTCOPY") {
        const allSoft = order.items.every((i) => (i.copyType || "").toLowerCase().includes("soft"));
        if (!allSoft) return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const shortId = `#ord-${order.id.slice(0, 8).toLowerCase()}`;
        const name = (order.user?.name || "").toLowerCase();
        const phone = (order.phone || order.user?.phone || "").toLowerCase();
        const address = (order.shippingAddress || "").toLowerCase();

        return (
          shortId.includes(query) ||
          order.id.toLowerCase().includes(query) ||
          name.includes(query) ||
          phone.includes(query) ||
          address.includes(query)
        );
      }

      return true;
    });
  }, [localOrders, currentStatus, paymentMethod, formatFilter, searchQuery]);

  // 6. Action Handlers
  const handleStatusUpdate = async (orderId: string, newStatus: DeliveryStatus) => {
    try {
      // Optimistic local update
      setLocalOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                deliveryStatus: newStatus,
                paidAmount: newStatus === "DELIVERED" ? o.totalAmount : o.paidAmount,
                dueAmount: newStatus === "DELIVERED" ? 0 : o.dueAmount,
              }
            : o
        )
      );

      await updateDeliveryStatus({ id: orderId, deliveryStatus: newStatus }).unwrap();
      toast.success(`Order status updated to ${newStatus}`);
      setActiveDetailsOrder(null);
    } catch {
      toast.error("Failed to update order status on server");
    }
  };

  const handleSaveDispatch = async (
    orderId: string,
    courierPartner: string,
    trackingCode: string
  ) => {
    try {
      setLocalOrders((prev) =>
        prev.map((o) =>
          o.id === orderId
            ? {
                ...o,
                deliveryStatus: "SHIPPED",
                courierPartner,
                trackingCode,
              }
            : o
        )
      );

      await updateDeliveryStatus({
        id: orderId,
        deliveryStatus: "SHIPPED",
        courierPartner,
        trackingCode,
      }).unwrap();

      toast.success(`Assigned to ${courierPartner} (Code: ${trackingCode})`);
      setActiveDispatchOrder(null);
    } catch {
      toast.error("Failed to assign courier dispatch");
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setCurrentStatus("ALL");
    setPaymentMethod("ALL");
    setFormatFilter("ALL");
  };

  const handleExportCSV = () => {
    const csvHeader = "Order ID,Customer,Phone,Total Amount,Paid,Due,Payment Method,Delivery Status\n";
    const csvRows = filteredOrders
      .map(
        (o) =>
          `"${o.id}","${o.user?.name || ""}","${o.phone || ""}","${o.totalAmount}","${o.paidAmount}","${o.dueAmount}","${o.paymentMethod}","${o.deliveryStatus}"`
      )
      .join("\n");

    const blob = new Blob([csvHeader + csvRows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `edutech_orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Orders exported to CSV");
  };

  const handlePrintInvoice = (order: IBookOrder) => {
    setActiveDetailsOrder(order);
    setTimeout(() => {
      window.print();
    }, 200);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="space-y-6"
    >
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Order Management
            </h1>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-300 border border-sky-100 dark:border-sky-900">
              <span className="w-1.5 h-1.5 rounded-full bg-sky-500 animate-pulse" />
              Live Sync
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Dispatch physical courier parcels, track COD collections, and inspect customer orders.
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={() => refetch()}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? "animate-spin" : ""}`} />
            <span>Refresh</span>
          </button>

          <button
            type="button"
            onClick={handleExportCSV}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold shadow-2xs transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Export CSV</span>
          </button>

          <button
            type="button"
            onClick={() => filteredOrders[0] && handlePrintInvoice(filteredOrders[0])}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-sky-600 dark:hover:bg-sky-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Invoice</span>
          </button>
        </div>
      </div>

      {/* 1. KPI Statistics Cards */}
      <OrderStatsCards
        totalOrders={stats.total}
        pendingCount={stats.pending}
        shippedCount={stats.shipped}
        totalCodDue={stats.totalCodDue}
        onFilterPending={() => setCurrentStatus("PENDING")}
        onFilterShipped={() => setCurrentStatus("SHIPPED")}
      />

      {/* 2. Filters and Orders Panel */}
      <AdminDataPanel>
        <OrderFilters
          currentStatus={currentStatus}
          onStatusChange={setCurrentStatus}
          statusCounts={stats.counts}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          paymentMethod={paymentMethod}
          onMethodChange={setPaymentMethod}
          formatFilter={formatFilter}
          onFormatChange={setFormatFilter}
          onReset={handleResetFilters}
          totalFiltered={filteredOrders.length}
        />

        {/* Orders Table */}
        <OrderTable
          orders={filteredOrders}
          isLoading={isLoading}
          onViewDetails={(order) => setActiveDetailsOrder(order)}
          onDispatchCourier={(order) => setActiveDispatchOrder(order)}
          onPrintInvoice={handlePrintInvoice}
        />
      </AdminDataPanel>

      {/* 4. Order Details Modal */}
      <OrderDetailsModal
        order={activeDetailsOrder}
        isOpen={!!activeDetailsOrder}
        onClose={() => setActiveDetailsOrder(null)}
        onStatusUpdate={handleStatusUpdate}
        onOpenDispatch={(order) => setActiveDispatchOrder(order)}
        onPrintInvoice={handlePrintInvoice}
      />

      {/* 5. Courier Dispatch Modal */}
      <CourierDispatchModal
        order={activeDispatchOrder}
        isOpen={!!activeDispatchOrder}
        onClose={() => setActiveDispatchOrder(null)}
        onSaveDispatch={handleSaveDispatch}
      />
    </motion.div>
  );
}
