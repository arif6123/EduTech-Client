import { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Loader2, Lock, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useCreatePaymentIntentMutation } from "@/redux/features/payment/payment.api";

interface BookStripePaymentProps {
  totalAmount: number;
  paymentMethod: "ONLINE" | "HYBRID";
  onSuccess: (paymentIntentId: string) => void;
}

export default function BookStripePayment({
  totalAmount,
  paymentMethod,
  onSuccess,
}: BookStripePaymentProps) {
  const stripe = useStripe();
  const elements = useElements();
  const [createPaymentIntent] = useCreatePaymentIntentMutation();

  const [cardHolder, setCardHolder] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handlePay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stripe || !elements) {
      toast.error("Stripe is not initialized yet");
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      toast.error("Card input is not ready");
      return;
    }

    try {
      setIsProcessing(true);
      setErrorMsg(null);

      // 1. Create PaymentIntent on server for book cart
      const res = await createPaymentIntent({
        type: "book",
        paymentMethod,
      }).unwrap();

      if (!res.clientSecret) {
        throw new Error("Unable to obtain payment intent secret from server.");
      }

      // 2. Confirm card payment with Stripe
      const { paymentIntent, error } = await stripe.confirmCardPayment(
        res.clientSecret,
        {
          payment_method: {
            card: cardElement,
            billing_details: {
              name: cardHolder.trim() || "Student Customer",
            },
          },
        }
      );

      if (error) {
        setErrorMsg(error.message || "Payment verification failed.");
        toast.error(error.message || "Payment failed");
        return;
      }

      if (paymentIntent && paymentIntent.status === "succeeded") {
        toast.success("Card payment confirmed!");
        onSuccess(paymentIntent.id);
      }
    } catch (err: any) {
      const msg = err?.data?.message || err?.message || "Failed to process card payment";
      setErrorMsg(msg);
      toast.error(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handlePay} className="space-y-4">
      {errorMsg && (
        <div className="flex items-center gap-2 p-3 text-xs text-red-600 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5">
          Cardholder Name *
        </label>
        <input
          type="text"
          value={cardHolder}
          onChange={(e) => setCardHolder(e.target.value)}
          placeholder="Name on card"
          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:border-blue-600 transition-colors"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-gray-700 dark:text-slate-300 mb-1.5">
          Card Information *
        </label>
        <div className="p-3.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900">
          <CardElement
            options={{
              hidePostalCode: true,
              style: {
                base: {
                  fontSize: "14px",
                  color: "#1e293b",
                  "::placeholder": {
                    color: "#94a3b8",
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

      <button
        type="submit"
        disabled={isProcessing || !stripe}
        className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-xs"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Processing Payment...</span>
          </>
        ) : (
          <>
            <Lock className="w-4 h-4" />
            <span>Pay ৳{totalAmount} & Place Order</span>
          </>
        )}
      </button>
    </form>
  );
}

