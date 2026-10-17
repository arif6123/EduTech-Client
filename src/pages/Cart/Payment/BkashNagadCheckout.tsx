import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface BkashNagadCheckoutProps {
  method: "Bkash" | "Nagad";
  totalAmount?: number;
  onClose: () => void;
  onSuccess?: (details: { contactNumber: string; transactionId: string }) => void;
}

export default function BkashNagadCheckout({
  method,
  totalAmount = 0,
  onClose,
  onSuccess,
}: BkashNagadCheckoutProps) {
  const [contactNumber, setContactNumber] = useState("");
  const [transactionId, setTransactionId] = useState("");

  // Handle manual mobile banking confirmation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactNumber.trim() || !transactionId.trim()) {
      toast.error("Please enter both contact number and transaction ID");
      return;
    }

    toast.success(`Payment request submitted for ${method}. Admin will verify shortly.`);
    if (onSuccess) {
      onSuccess({ contactNumber, transactionId });
    } else {
      onClose();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Instructions */}
      <div className="p-3 bg-blue-50 border border-blue-100 rounded-xl text-xs text-blue-900 leading-relaxed text-center">
        Send <strong>৳{totalAmount > 0 ? totalAmount : "Total"}</strong> via{" "}
        <strong className="text-blue-700">{method}</strong> (Send Money) to{" "}
        <strong className="text-blue-700 font-mono">+8801534115844</strong> and enter the transaction ID below.
      </div>

      {/* Contact Number */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
          * Your Contact Number
        </label>
        <div className="flex items-center gap-2 border border-gray-200 rounded-xl px-3 py-2 bg-gray-50/50">
          <span className="text-xs font-semibold text-gray-500">🇧🇩 +880</span>
          <input
            type="tel"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="1XXXXXXXXX"
            required
            className="flex-1 outline-none text-sm bg-transparent"
          />
        </div>
      </div>

      {/* Transaction ID */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
          * Transaction ID
        </label>
        <input
          type="text"
          value={transactionId}
          onChange={(e) => setTransactionId(e.target.value)}
          placeholder="e.g. 9J2K1L5M6N"
          required
          className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm outline-none bg-gray-50/50 focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2 pt-2">
        <Button
          type="button"
          onClick={onClose}
          className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-medium"
        >
          Confirm Payment
        </Button>
      </div>
    </form>
  );
}
