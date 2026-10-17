import { Lock, Receipt, Truck, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SummaryProps {
  totalOrder: number;
  payNow: number;
  payLater: number;
  selectedOption: "full" | "hybrid" | "cod";
  hasHardcopy: boolean;
  hasSoftcopy: boolean;
  softcopySubtotal: number;
  hardcopySubtotal: number;
  shippingFee: number;
  onSubmit: () => void;
  isLoading?: boolean;
}

export default function CheckoutOrderSummary({
  totalOrder,
  payNow,
  payLater,
  selectedOption,
  hasHardcopy,
  hasSoftcopy,
  softcopySubtotal,
  hardcopySubtotal,
  shippingFee,
  onSubmit,
  isLoading,
}: SummaryProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm lg:sticky lg:top-24 self-start">
      {/* Card Header (Matches BookCart & CourseCart 1:1) */}
      <div className="flex items-center gap-2 mb-4">
        <Receipt className="w-5 h-5 text-gray-900" />
        <h3 className="font-bold text-gray-900 text-lg">Order Summary</h3>
      </div>

      {/* Breakdown Rows */}
      <div className="space-y-3 mb-4 text-sm text-gray-600">
        {hasSoftcopy && hasHardcopy ? (
          <>
            <div className="flex justify-between">
              <span>Subtotal (Softcopies)</span>
              <span className="font-medium text-gray-900">৳{softcopySubtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Subtotal (Hardcopies)</span>
              <span className="font-medium text-gray-900">৳{hardcopySubtotal}</span>
            </div>
          </>
        ) : (
          <div className="flex justify-between">
            <span>Items Subtotal</span>
            <span className="font-medium text-gray-900">
              ৳{hasHardcopy ? hardcopySubtotal : softcopySubtotal}
            </span>
          </div>
        )}

        {/* Shipping Fee */}
        <div className="flex justify-between">
          <span>Shipping Fee (Courier)</span>
          <span className="font-medium text-gray-900">
            {hasHardcopy ? `৳${shippingFee}` : "৳0 (Free)"}
          </span>
        </div>

        {/* Payment Split info when Hybrid */}
        {selectedOption === "hybrid" && (
          <div className="pt-2 border-t border-gray-100 space-y-2 text-xs">
            <div className="flex justify-between font-semibold text-blue-600">
              <span>Pay Online Now</span>
              <span>৳{payNow}</span>
            </div>
            <div className="flex justify-between font-semibold text-amber-700">
              <span>Due on Delivery (Cash)</span>
              <span>৳{payLater}</span>
            </div>
          </div>
        )}
      </div>

      {/* Prominent Total Amount Row */}
      <div className="border-t border-gray-100 pt-4 mb-4">
        <div className="flex justify-between items-center">
          <span className="font-bold text-gray-900 text-base">Total Amount</span>
          <span className="font-bold text-2xl text-blue-600">৳{totalOrder}</span>
        </div>
      </div>

      {/* Smart Delivery Notice (1:1 with BookCart) */}
      {payLater > 0 ? (
        <div className="mb-5 p-3 rounded-xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-900 flex items-start gap-2.5">
          <Truck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-amber-950">Cash on Delivery:</strong> Please keep exact cash of ৳{payLater} ready for the courier agent.
          </p>
        </div>
      ) : (
        <div className="mb-5 p-3 rounded-xl bg-blue-50/80 border border-blue-200/70 text-xs text-blue-900 flex items-start gap-2.5">
          <ShieldCheck className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-blue-950">100% Online Payment:</strong> No cash will be collected on delivery.
          </p>
        </div>
      )}

      {/* Action Button (1:1 with BookCart & CourseCart) */}
      <Button
        onClick={onSubmit}
        disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 text-base h-auto cursor-pointer transition-all"
      >
        <Lock className="w-4 h-4" />
        <span>
          {payNow > 0
            ? `Pay ৳${payNow} & Place Order`
            : `Place Order (৳${payLater} Cash Due)`}
        </span>
      </Button>

      <p className="text-xs text-gray-400 text-center mt-3">
        By proceeding, you agree to our{" "}
        <span className="text-blue-600 cursor-pointer hover:underline">Terms of Service</span>.
      </p>
    </div>
  );
}
