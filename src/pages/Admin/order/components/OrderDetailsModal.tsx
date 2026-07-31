import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, FileText, MapPin, Truck, Printer, Navigation } from "lucide-react";
import type { IBookOrder, DeliveryStatus } from "@/redux/features/order/order.types";

interface OrderDetailsModalProps {
  order: IBookOrder | null;
  isOpen: boolean;
  onClose: () => void;
  onStatusUpdate: (orderId: string, newStatus: DeliveryStatus) => Promise<void>;
  onOpenDispatch: (order: IBookOrder) => void;
  onPrintInvoice: (order: IBookOrder) => void;
}

export default function OrderDetailsModal({
  order,
  isOpen,
  onClose,
  onStatusUpdate,
  onOpenDispatch,
  onPrintInvoice,
}: OrderDetailsModalProps) {
  if (!isOpen || !order) return null;

  const [selectedStatus, setSelectedStatus] = useState<DeliveryStatus>(order.deliveryStatus);
  const [isUpdating, setIsUpdating] = useState(false);

  const shortId = `#ORD-${order.id.slice(0, 8).toUpperCase()}`;
  const hasHardcopy = order.items.some((i) => (i.copyType || "").toLowerCase().includes("hard"));

  const handleSaveStatus = async () => {
    setIsUpdating(true);
    try {
      await onStatusUpdate(order.id, selectedStatus);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4 overflow-y-auto"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 12 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
          className="bg-white dark:bg-slate-900 rounded-3xl max-w-3xl w-full border border-slate-100 dark:border-slate-800 shadow-2xl overflow-hidden my-8"
        >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-50 dark:bg-sky-950/60 text-sky-600 flex items-center justify-center font-mono font-bold border border-sky-100 dark:border-sky-900/60">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-extrabold text-slate-900 dark:text-white font-mono">
                  {shortId}
                </h3>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300 border border-blue-200 dark:border-blue-800">
                  {order.deliveryStatus}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Placed on {new Date(order.createdAt).toLocaleString()} • Method: {order.paymentMethod}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onPrintInvoice(order)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Invoice</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Section 1: Customer & Delivery Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Customer & Shipping */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-sky-500" />
                <span>Delivery Recipient</span>
              </div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm">
                {order.user?.name || "Customer"}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 font-mono">
                Phone: {order.phone || order.user?.phone || "N/A"}
              </p>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                Address: {order.shippingAddress || "Digital Order (No physical address required)"}
              </p>
            </div>

            {/* Courier Logistics */}
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-100 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                  <Truck className="w-3.5 h-3.5 text-blue-500" />
                  <span>Courier Logistics</span>
                </div>
                {hasHardcopy && (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onOpenDispatch(order);
                    }}
                    className="text-xs font-bold text-sky-600 hover:underline cursor-pointer"
                  >
                    Update
                  </button>
                )}
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Partner:</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {order.courierPartner || (hasHardcopy ? "Not Assigned" : "Digital Delivery")}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-500">Tracking Code:</span>
                <span className="font-mono font-bold text-sky-600">
                  {order.trackingCode || "N/A"}
                </span>
              </div>
              {order.trackingCode && (
                <div className="pt-1">
                  <a
                    href="https://steadfast.com.bd"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1 py-1.5 rounded-xl bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold hover:bg-slate-100 transition-colors"
                  >
                    <Navigation className="w-3.5 h-3.5 text-sky-500" />
                    Track Courier
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Section 2: Ordered Items Table */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
              <span>Purchased Items ({order.items.length} Items)</span>
            </h4>
            <div className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 dark:bg-slate-800/60 border-b border-slate-200 dark:border-slate-800 text-slate-500 font-bold uppercase text-[10px]">
                  <tr>
                    <th className="py-2.5 px-4">Product Details</th>
                    <th className="py-2.5 px-4">Format</th>
                    <th className="py-2.5 px-4 text-center">Unit Price</th>
                    <th className="py-2.5 px-4 text-center">Qty</th>
                    <th className="py-2.5 px-4 text-right">Subtotal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {order.items.map((item, idx) => (
                    <tr key={idx}>
                      <td className="py-3 px-4">
                        <p className="font-bold text-slate-900 dark:text-white">
                          {item.book?.title || `Book #${idx + 1}`}
                        </p>
                      </td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                            (item.copyType || "").toLowerCase().includes("soft")
                              ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200"
                              : "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200"
                          }`}
                        >
                          {(item.copyType || "").toLowerCase().includes("soft") ? "💻 Digital eBook" : "📦 Hardcopy Book"}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-mono">৳{item.price}</td>
                      <td className="py-3 px-4 text-center font-bold">{item.quantity}</td>
                      <td className="py-3 px-4 text-right font-bold text-slate-900 dark:text-white font-mono">
                        ৳{item.price * item.quantity}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Section 3: Financial Summary & COD Calculation */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 space-y-2">
            <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Grand Total:</span>
              <span className="font-mono text-base font-extrabold text-slate-900 dark:text-white">
                ৳{order.totalAmount}
              </span>
            </div>
            <div className="flex justify-between text-xs text-emerald-600 font-medium">
              <span>Paid Amount:</span>
              <span className="font-mono font-bold">৳{order.paidAmount}</span>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-700 pt-2 flex justify-between text-sm font-extrabold text-amber-700 dark:text-amber-400">
              <span>Remaining Balance (Payable on COD):</span>
              <span className="font-mono text-base">৳{order.dueAmount}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500">Status:</span>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as DeliveryStatus)}
              className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl px-3 py-1.5 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-sky-500 cursor-pointer"
            >
              <option value="PENDING">PENDING</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
              <option value="RETURNED">RETURNED</option>
            </select>
            <button
              type="button"
              disabled={isUpdating}
              onClick={handleSaveStatus}
              className="px-3 py-1.5 bg-sky-500 hover:bg-sky-600 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer disabled:opacity-50"
            >
              {isUpdating ? "Saving..." : "Save Status"}
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  </AnimatePresence>
  );
}
