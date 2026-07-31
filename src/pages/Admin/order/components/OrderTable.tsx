import { Eye, Truck, Printer, Copy, CheckCircle2, XCircle, Clock, PackageOpen, Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import type { IBookOrder } from "@/redux/features/order/order.types";

interface OrderTableProps {
  orders: IBookOrder[];
  isLoading?: boolean;
  onViewDetails: (order: IBookOrder) => void;
  onDispatchCourier: (order: IBookOrder) => void;
  onPrintInvoice: (order: IBookOrder) => void;
}

export default function OrderTable({
  orders,
  isLoading = false,
  onViewDetails,
  onDispatchCourier,
  onPrintInvoice,
}: OrderTableProps) {
  const copyId = (id: string) => {
    navigator.clipboard.writeText(id);
    toast.success("Order ID copied to clipboard");
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              <th className="py-3.5 px-4">Order ID & Date</th>
              <th className="py-3.5 px-4">Customer Info</th>
              <th className="py-3.5 px-4">Items Breakdown</th>
              <th className="py-3.5 px-4">Payment & COD Due</th>
              <th className="py-3.5 px-4">Delivery Status</th>
              <th className="py-3.5 px-4">Courier Tracking</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            {isLoading ? (
              <tr>
                <td colSpan={7} className="py-16 text-center text-slate-400">
                  <div className="flex flex-col items-center justify-center gap-2">
                    <Loader2 className="w-8 h-8 text-sky-500 animate-spin" />
                    <p className="font-medium text-sm text-slate-500 dark:text-slate-400">
                      Loading orders...
                    </p>
                  </div>
                </td>
              </tr>
            ) : orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="py-16 text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                    className="flex flex-col items-center justify-center gap-2"
                  >
                    <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 dark:text-slate-500">
                      <PackageOpen className="w-6 h-6" />
                    </div>
                    <p className="font-semibold text-base text-slate-700 dark:text-slate-200">
                      No orders available
                    </p>
                    <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm">
                      When students place book orders, they will appear here in real-time.
                    </p>
                  </motion.div>
                </td>
              </tr>
            ) : (
              orders.map((order) => {
                const shortId = `#ORD-${order.id.slice(0, 8).toUpperCase()}`;
                const hasHardcopy = order.items.some((i) => (i.copyType || "").toLowerCase().includes("hard"));

                return (
                  <tr
                    key={order.id}
                    className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40 transition-colors group"
                  >
                    {/* Order ID & Date */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-slate-900 dark:text-white group-hover:text-sky-600 transition-colors">
                          {shortId}
                        </span>
                        <button
                          type="button"
                          onClick={() => copyId(order.id)}
                          className="text-slate-300 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
                          title="Copy Full ID"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                        })}
                      </p>
                    </td>

                    {/* Customer */}
                    <td className="py-4 px-4">
                      <p className="font-semibold text-slate-900 dark:text-white leading-tight">
                        {order.user?.name || "Customer"}
                      </p>
                      <p className="text-xs text-slate-500 font-mono mt-0.5">
                        {order.phone || order.user?.phone || "N/A"}
                      </p>
                      <p
                        className="text-[11px] text-slate-400 truncate max-w-[180px] mt-0.5"
                        title={order.shippingAddress || ""}
                      >
                        {order.shippingAddress ? `📍 ${order.shippingAddress}` : "Digital eBook delivery"}
                      </p>
                    </td>

                    {/* Items */}
                    <td className="py-4 px-4 max-w-xs">
                      <div className="space-y-1">
                        {order.items.slice(0, 2).map((item, idx) => (
                          <div key={idx} className="flex items-center gap-1.5 truncate">
                            <span
                              className={`inline-block px-1.5 py-0.2 rounded text-[10px] font-bold ${
                                (item.copyType || "").toLowerCase().includes("soft")
                                  ? "bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300 border border-blue-200"
                                  : "bg-amber-50 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300 border border-amber-200"
                              }`}
                            >
                              {(item.copyType || "").toLowerCase().includes("soft") ? "💻 eBook" : "📦 Hard"}
                            </span>
                            <span className="text-xs text-slate-700 dark:text-slate-300 truncate">
                              {item.book?.title || `Item #${idx + 1}`} (x{item.quantity})
                            </span>
                          </div>
                        ))}
                        {order.items.length > 2 && (
                          <span className="text-[10px] text-slate-400 font-medium">
                            +{order.items.length - 2} more items
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Financials & COD Due */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <div>
                        <span className="font-extrabold text-slate-900 dark:text-white text-base">
                          ৳{order.totalAmount}
                        </span>
                        <div className="mt-0.5 flex items-center gap-1.5 flex-wrap">
                          <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            {order.paymentMethod}
                          </span>
                          {order.dueAmount > 0 ? (
                            <span className="text-[11px] font-bold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/50 px-1.5 py-0.2 rounded border border-amber-200 dark:border-amber-900">
                              Due: ৳{order.dueAmount}
                            </span>
                          ) : (
                            <span className="text-[11px] font-semibold text-emerald-600">
                              Paid
                            </span>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Delivery Status */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                          order.deliveryStatus === "DELIVERED"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/50 dark:text-emerald-300"
                            : order.deliveryStatus === "SHIPPED"
                            ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/50 dark:text-blue-300"
                            : order.deliveryStatus === "CANCELLED"
                            ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/50 dark:text-rose-300"
                            : "bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-950/50 dark:text-amber-300"
                        }`}
                      >
                        {order.deliveryStatus === "DELIVERED" ? (
                          <CheckCircle2 className="w-3 h-3" />
                        ) : order.deliveryStatus === "CANCELLED" ? (
                          <XCircle className="w-3 h-3" />
                        ) : (
                          <Clock className="w-3 h-3" />
                        )}
                        <span>{order.deliveryStatus}</span>
                      </span>
                    </td>

                    {/* Courier Tracking */}
                    <td className="py-4 px-4 whitespace-nowrap">
                      {order.trackingCode ? (
                        <div>
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-200">
                            {order.courierPartner || "Steadfast"}
                          </span>
                          <span className="block text-[11px] font-mono text-sky-600">
                            {order.trackingCode}
                          </span>
                        </div>
                      ) : hasHardcopy ? (
                        <button
                          type="button"
                          onClick={() => onDispatchCourier(order)}
                          className="text-xs font-bold text-sky-600 hover:text-sky-700 bg-sky-50 dark:bg-sky-950/40 px-2.5 py-1 rounded-lg border border-sky-200 dark:border-sky-800 transition-colors flex items-center gap-1 cursor-pointer"
                        >
                          <Truck className="w-3 h-3" />
                          <span>Assign</span>
                        </button>
                      ) : (
                        <span className="text-xs text-slate-400">Instant eBook</span>
                      )}
                    </td>

                    {/* Actions */}
                    <td className="py-4 px-4 text-right whitespace-nowrap">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => onViewDetails(order)}
                          className="p-1.5 text-slate-500 hover:text-sky-600 hover:bg-sky-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title="View Full Invoice"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        {hasHardcopy && (
                          <button
                            type="button"
                            onClick={() => onDispatchCourier(order)}
                            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                            title="Courier Dispatch"
                          >
                            <Truck className="w-4 h-4" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onPrintInvoice(order)}
                          className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
                          title="Print Invoice"
                        >
                          <Printer className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

