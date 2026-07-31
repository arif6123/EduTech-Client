import { useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "@/lib/stripe";
import BookStripePayment from "./BookStripePayment";
import BkashNagadCheckout from "@/pages/Cart/Payment/BkashNagadCheckout";
import bkashImg from "@/assets/BKash.png";
import nagadImg from "@/assets/Nagad.png";
import { CreditCard, X, ShieldCheck } from "lucide-react";

interface BookPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  payAmount: number;
  paymentMethod?: "ONLINE" | "HYBRID";
  onPaymentSuccess: (details: { method: "Card" | "Bkash" | "Nagad"; transactionId?: string }) => void;
}

export default function BookPaymentModal({
  isOpen,
  onClose,
  payAmount,
  paymentMethod = "ONLINE",
  onPaymentSuccess,
}: BookPaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<"Card" | "Bkash" | "Nagad">("Card");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-gray-100 p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-5">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h2 className="text-xl font-bold text-gray-900">Complete Online Payment</h2>
          </div>
          <p className="text-xs text-gray-500">
            Amount to Pay Now: <strong className="text-blue-600 text-sm font-bold">৳{payAmount}</strong>
          </p>
        </div>

        {/* Method Selector Tabs */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {/* Card / Stripe */}
          <button
            type="button"
            onClick={() => setSelectedMethod("Card")}
            className={`flex flex-col items-center justify-center gap-1.5 p-3 rounded-xl border transition-all cursor-pointer ${
              selectedMethod === "Card"
                ? "border-blue-600 bg-blue-50/50 text-blue-600 font-semibold shadow-xs"
                : "border-gray-200 hover:border-gray-300 text-gray-600"
            }`}
          >
            <CreditCard className="w-5 h-5" />
            <span className="text-xs">Card / Stripe</span>
          </button>

          {/* bKash */}
          <button
            type="button"
            onClick={() => setSelectedMethod("Bkash")}
            className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all cursor-pointer ${
              selectedMethod === "Bkash"
                ? "border-pink-500 bg-pink-50/50 shadow-xs"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <img src={bkashImg} alt="bKash" className="h-8 object-contain" />
          </button>

          {/* Nagad */}
          <button
            type="button"
            onClick={() => setSelectedMethod("Nagad")}
            className={`flex flex-col items-center justify-center p-2 rounded-xl border transition-all cursor-pointer ${
              selectedMethod === "Nagad"
                ? "border-orange-500 bg-orange-50/50 shadow-xs"
                : "border-gray-200 hover:border-gray-300"
            }`}
          >
            <img src={nagadImg} alt="Nagad" className="h-8 object-contain" />
          </button>
        </div>

        {/* Form Container */}
        <div className="bg-white rounded-xl">
          {selectedMethod === "Card" ? (
            stripePromise ? (
              <Elements stripe={stripePromise}>
                <BookStripePayment
                  totalAmount={payAmount}
                  paymentMethod={paymentMethod}
                  onSuccess={(paymentIntentId) =>
                    onPaymentSuccess({ method: "Card", transactionId: paymentIntentId })
                  }
                />
              </Elements>
            ) : (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
                <p className="font-semibold mb-1">Stripe Publishable Key Required</p>
                Please set <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">VITE_STRIPE_PUBLISHABLE_KEY</code> in your environment.
              </div>
            )
          ) : (
            <BkashNagadCheckout
              method={selectedMethod}
              totalAmount={payAmount}
              onClose={onClose}
              onSuccess={(data) =>
                onPaymentSuccess({
                  method: selectedMethod,
                  transactionId: data.transactionId,
                })
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}

