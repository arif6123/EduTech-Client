import { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useTheme } from "next-themes";
import {
  ShieldCheck,
  Loader2,
  AlertCircle,
  ArrowRight,
  Lock,
} from "lucide-react";
import { toast } from "sonner";
import {
  useCreateCreditPurchaseIntentMutation,
  useConfirmCreditPurchaseMutation,
} from "@/redux/features/credit/credit.api";
import type { ICreditPackage } from "../credits.types";

interface CreditStripeCheckoutProps {
  pkg: ICreditPackage;
  onClose: () => void;
  isProcessing: boolean;
  setIsProcessing: (loading: boolean) => void;
}

export default function CreditStripeCheckout({
  pkg,
  onClose,
  isProcessing,
  setIsProcessing,
}: CreditStripeCheckoutProps) {
  const stripe = useStripe();
  const elements = useElements();
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === "dark";

  const [cardHolderName, setCardHolderName] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Redux Mutations for Credit Top-up
  const [createPurchaseIntent] = useCreateCreditPurchaseIntentMutation();
  const [confirmPurchase] = useConfirmCreditPurchaseMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!stripe || !elements) {
      toast.error("Stripe is not ready. Please verify your publishable key.");
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      toast.error("Card input is not loaded.");
      return;
    }

    let chargedIntentId: string | null = null;

    try {
      setIsProcessing(true);

      // Step 1: Request PaymentIntent clientSecret from backend API
      const intentRes = await createPurchaseIntent({
        packageId: pkg.id,
      }).unwrap();

      const clientSecret = intentRes?.data?.clientSecret;
      if (!clientSecret) {
        throw new Error("Unable to create credit purchase intent. Missing client secret.");
      }

      // Step 2: Confirm Payment with Stripe Gateway
      const { paymentIntent, error } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: cardHolderName.trim() || "Student Learner",
          },
        },
      });

      if (error) {
        setErrorMessage(error.message || "Payment verification failed.");
        toast.error(error.message || "Payment failed");
        setIsProcessing(false);
        return;
      }

      // Step 3: Confirm payment on backend & credit wallet balance
      if (paymentIntent?.status === "succeeded") {
        chargedIntentId = paymentIntent.id;

        const confirmRes = await confirmPurchase({
          paymentIntentId: chargedIntentId,
        }).unwrap();

        const credited = confirmRes?.data?.credited ?? pkg.credits;
        const newBalance = confirmRes?.data?.newBalance;

        toast.success(
          `Payment successful! +${credited} credits added to your wallet.${
            newBalance !== undefined ? ` New balance: ${newBalance} Cr.` : ""
          }`
        );
        onClose();
      } else {
        toast.info(`Payment status: ${paymentIntent?.status}`);
      }
    } catch (err: any) {
      // If Stripe charged successfully but backend confirmation encountered network drop
      if (chargedIntentId) {
        const errorText = `Your payment was completed on Stripe (ID: ${chargedIntentId}), but updating your wallet took longer than usual. Please check your wallet page in a moment or contact support.`;
        setErrorMessage(errorText);
        toast.warning("Payment charged. Syncing wallet status...");
      } else {
        const msg = err?.data?.message || err?.message || "Failed to complete credit purchase.";
        setErrorMessage(msg);
        toast.error(msg);
      }
    } finally {
      setIsProcessing(false);
    }
  };

  const priceNum = typeof pkg.price === "number" ? pkg.price : Number(pkg.price) || 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Error alert */}
      {errorMessage && (
        <div className="flex items-start gap-2 p-3 text-xs text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span className="leading-relaxed">{errorMessage}</span>
        </div>
      )}

      {/* Cardholder Name */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
          Cardholder Name
        </label>
        <input
          type="text"
          value={cardHolderName}
          onChange={(e) => setCardHolderName(e.target.value)}
          placeholder="e.g. John Doe"
          required
          disabled={isProcessing}
          className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 transition-all disabled:opacity-50"
        />
      </div>

      {/* Theme-Adaptive Stripe CardElement */}
      <div>
        <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
          Card Information
        </label>
        <div className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 focus-within:ring-2 focus-within:ring-sky-500/20 focus-within:border-sky-500 transition-all">
          <CardElement
            key={isDark ? "dark" : "light"}
            options={{
              hidePostalCode: true,
              style: {
                base: {
                  fontSize: "14px",
                  color: isDark ? "#f8fafc" : "#1e293b",
                  fontFamily: "Inter, sans-serif",
                  "::placeholder": {
                    color: isDark ? "#64748b" : "#94a3b8",
                  },
                },
                invalid: {
                  color: "#ef4444",
                },
              },
            }}
          />
        </div>
      </div>

      {/* Security Reassurance */}
      <div className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
        <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
        <span>Encrypted and secured by Stripe 256-bit SSL</span>
      </div>

      {/* Actions */}
      <div className="pt-2 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onClose}
          disabled={isProcessing}
          className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors disabled:opacity-50 cursor-pointer"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isProcessing || !stripe}
          className="px-5 py-2.5 rounded-xl text-xs font-bold text-white bg-sky-500 hover:bg-sky-600 disabled:bg-slate-300 dark:disabled:bg-slate-700 shadow-sm shadow-sky-500/25 transition-all cursor-pointer flex items-center gap-2"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Verifying & Crediting...</span>
            </>
          ) : (
            <>
              <Lock className="w-3.5 h-3.5" />
              <span>Pay ৳{priceNum} & Add +{pkg.credits} Credits</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
