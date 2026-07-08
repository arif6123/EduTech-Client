import { useState } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { Button } from "@/components/ui/button";
import { Lock, Loader2, ShieldCheck, AlertCircle } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router";
import {
  useCreatePaymentIntentMutation,
  useLazyVerifyPaymentQuery,
} from "@/redux/features/payment/payment.api";

interface StripeCardCheckoutProps {
  totalAmount?: number;
  onSuccess: () => void;
}

export default function StripeCardCheckout({ totalAmount = 0, onSuccess }: StripeCardCheckoutProps) {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();

  // Local form state
  const [cardHolderName, setCardHolderName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Redux hooks for payment intent and verification
  const [createPaymentIntent] = useCreatePaymentIntentMutation();
  const [verifyPayment] = useLazyVerifyPaymentQuery();

  // Form submit handler to process payment through custom UI
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!stripe || !elements) {
      toast.error("Stripe is not initialized yet. Please check your publishable key.");
      return;
    }

    const cardElement = elements.getElement(CardElement);
    if (!cardElement) {
      toast.error("Card input is not ready.");
      return;
    }

    try {
      setIsProcessing(true);

      // Step 1: Request clientSecret from backend API
      const intentRes = await createPaymentIntent().unwrap();
      const clientSecret = intentRes.clientSecret;

      if (!clientSecret) {
        throw new Error("Unable to create payment intent. Missing client secret.");
      }

      // Step 2: Confirm payment via Stripe using your custom CardElement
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

      // Step 3: Verify payment on backend to complete course enrollment & clear cart
      if (paymentIntent?.status === "succeeded") {
        await verifyPayment(paymentIntent.id).unwrap();
        toast.success("Payment completed! You are now enrolled in the course.");
        onSuccess();
        navigate("/courses/enrolled");
      } else {
        toast.info(`Payment status: ${paymentIntent?.status}`);
      }
    } catch (err: any) {
      console.error("Payment error:", err);
      const msg = err?.data?.message || err?.message || "Failed to process payment";
      setErrorMessage(msg);
      toast.error(msg);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Error alert if payment fails */}
      {errorMessage && (
        <div className="flex items-center gap-2 p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-xl">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Cardholder Name input */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
          Cardholder Name
        </label>
        <input
          type="text"
          value={cardHolderName}
          onChange={(e) => setCardHolderName(e.target.value)}
          placeholder="e.g. John Doe"
          required
          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50/50"
        />
      </div>

      {/* Custom styled Card Information box */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
          Card Information
        </label>
        <div className="p-3.5 rounded-xl border border-gray-200 bg-gray-50/50 focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
          <CardElement
            options={{
              hidePostalCode: true,
              style: {
                base: {
                  fontSize: "15px",
                  color: "#1e293b",
                  fontFamily: "Inter, sans-serif",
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

      {/* Security reassurance */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <ShieldCheck className="w-4 h-4 text-emerald-600 flex-shrink-0" />
        <span>Encrypted and secured by Stripe 256-bit SSL</span>
      </div>

      {/* Submit / Pay button */}
      <Button
        type="submit"
        disabled={!stripe || isProcessing}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md shadow-blue-500/20"
      >
        {isProcessing ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Processing Payment...</span>
          </>
        ) : (
          <>
            <Lock className="w-4 h-4" />
            <span>Pay ৳{totalAmount > 0 ? totalAmount : "Now"} & Enroll</span>
          </>
        )}
      </Button>
    </form>
  );
}
