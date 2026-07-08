import { useState } from "react";
import { Elements } from "@stripe/react-stripe-js";
import { stripePromise } from "@/lib/stripe";
import StripeCardCheckout from "./Payment/StripeCardCheckout";
import BkashNagadCheckout from "./Payment/BkashNagadCheckout";
import bkashImg from "@/assets/BKash.png";
import nagadImg from "@/assets/Nagad.png";
import { CreditCard, X } from "lucide-react";

interface CoursePaymentProps {
  setIsModalOpen: (open: boolean) => void;
  totalAmount?: number;
}

export default function CoursePayment({ setIsModalOpen, totalAmount = 0 }: CoursePaymentProps) {
  // Payment method selection: "Card" | "Bkash" | "Nagad"
  const [selectedMethod, setSelectedMethod] = useState<"Card" | "Bkash" | "Nagad">("Card");

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white max-w-lg w-full rounded-2xl shadow-2xl border border-gray-100 p-6 relative">
        {/* Modal Close Button */}
        <button
          onClick={() => setIsModalOpen(false)}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 w-8 h-8 rounded-full hover:bg-gray-100 flex items-center justify-center transition-colors"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-900">Course Checkout</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            Select your preferred payment method to complete enrollment
          </p>
        </div>

        {/* Method Selector Tabs */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {/* 1. Credit / Debit Card (Stripe) */}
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

          {/* 2. bKash */}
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

          {/* 3. Nagad */}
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
                <StripeCardCheckout
                  totalAmount={totalAmount}
                  onSuccess={() => setIsModalOpen(false)}
                />
              </Elements>
            ) : (
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800">
                <p className="font-semibold mb-1">Stripe Publishable Key Required</p>
                Please set <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">VITE_STRIPE_PUBLISHABLE_KEY</code> in your <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">.env</code> file to enable card payments.
              </div>
            )
          ) : (
            <BkashNagadCheckout
              method={selectedMethod}
              totalAmount={totalAmount}
              onClose={() => setIsModalOpen(false)}
            />
          )}
        </div>
      </div>
    </div>
  );
}
