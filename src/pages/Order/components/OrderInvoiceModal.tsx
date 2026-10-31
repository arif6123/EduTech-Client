import { motion, AnimatePresence } from "motion/react";
import { X, CheckCircle2, Package, Download } from "lucide-react";
import { toast } from "sonner";
import type { IBookOrder } from "@/redux/features/order/order.types";

interface OrderInvoiceModalProps {
  isOpen: boolean;
  order: IBookOrder | null;
  onClose: () => void;
}

export default function OrderInvoiceModal({
  isOpen,
  order,
  onClose,
}: OrderInvoiceModalProps) {
  if (!isOpen || !order) return null;

  const handleDownloadInvoice = () => {
    toast.success(`Downloading invoice for order #${order.id.slice(-6).toUpperCase()}`);
  };

  return (
    <AnimatePresence>
      <div
        onClick={onClose}
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.18 }}
          className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-2xl p-6 space-y-5 overflow-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div>
              <span className="text-[11px] font-bold text-sky-600 dark:text-sky-400 uppercase tracking-wider">
                Official Receipt
              </span>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Order #{order.id.slice(-6).toUpperCase()}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery & Payment Badges */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                Payment Status
              </span>
              <span className="font-bold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mt-0.5">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span className="capitalize">{order.paymentStatus}</span>
              </span>
            </div>

            <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] text-slate-400 font-semibold block uppercase">
                Delivery Status
              </span>
              <span className="font-bold text-sky-600 dark:text-sky-400 flex items-center gap-1 mt-0.5">
                <Package className="w-3.5 h-3.5" />
                <span>{order.deliveryStatus}</span>
              </span>
            </div>
          </div>

          {/* Items Purchased List */}
          <div className="space-y-2 border-y border-slate-100 dark:border-slate-800 py-3">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
              Ordered Items
            </span>
            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
              {order.items.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between text-xs py-1.5 border-b border-slate-50 dark:border-slate-800/50 last:border-0"
                >
                  <div className="space-y-0.5">
                    <span className="font-semibold text-slate-900 dark:text-white block">
                      {item.book?.title || "Academic Book"}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Format: {item.copyType} • Qty: {item.quantity}
                    </span>
                  </div>
                  <span className="font-bold text-slate-900 dark:text-white">
                    TK {item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing Summary */}
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between text-slate-500 dark:text-slate-400">
              <span>Paid Amount ({order.paymentMethod})</span>
              <span className="font-semibold text-slate-900 dark:text-white">
                TK {order.paidAmount}
              </span>
            </div>
            {order.dueAmount > 0 && (
              <div className="flex justify-between text-amber-600 font-semibold">
                <span>Due on Delivery</span>
                <span>TK {order.dueAmount}</span>
              </div>
            )}
            <div className="flex justify-between text-sm font-bold pt-1 border-t border-slate-100 dark:border-slate-800 text-slate-900 dark:text-white">
              <span>Total Amount</span>
              <span className="text-sky-600 dark:text-sky-400">TK {order.totalAmount}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-2">
            <button
              type="button"
              onClick={handleDownloadInvoice}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-md transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF Invoice</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}

