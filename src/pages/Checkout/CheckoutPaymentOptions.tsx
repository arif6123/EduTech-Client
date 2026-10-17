import { CreditCard } from "lucide-react";

interface PaymentOptionsProps {
  isMixed: boolean;
  hasHardcopy: boolean;
  hasSoftcopy: boolean;
  selectedOption: "full" | "hybrid" | "cod";
  onSelect: (option: "full" | "hybrid" | "cod") => void;
  softcopySubtotal: number;
  hardcopyTotalWithShipping: number;
  totalOrder: number;
}

export default function CheckoutPaymentOptions({
  isMixed,
  hasHardcopy,
  selectedOption,
  onSelect,
  softcopySubtotal,
  hardcopyTotalWithShipping,
  totalOrder,
}: PaymentOptionsProps) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <CreditCard className="w-5 h-5 text-gray-900" />
        <h3 className="font-bold text-gray-900 text-lg">Payment Method</h3>
      </div>

      <div className="space-y-3">
        {/* Option 1: Full Online Pay */}
        <label
          onClick={() => onSelect("full")}
          className={`block p-4 rounded-xl border-2 transition-all cursor-pointer ${
            selectedOption === "full"
              ? "border-blue-600 bg-blue-50/30"
              : "border-gray-200 hover:border-gray-300 bg-white"
          }`}
        >
          <div className="flex items-start gap-3">
            <input
              type="radio"
              name="pay_mode"
              checked={selectedOption === "full"}
              onChange={() => onSelect("full")}
              className="mt-1 text-blue-600 focus:ring-blue-500 cursor-pointer"
            />
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-gray-900">
                  Option 1: Pay Full Amount Online (Recommended)
                </span>
                <span className="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-0.5 rounded-lg font-semibold">
                  100% Online
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                Instant access to Softcopy in library & email. Hardcopy will be shipped with zero cash collection.
              </p>
              <div className="flex items-center gap-2 mt-2 text-xs font-semibold text-gray-700">
                <span className="text-blue-600">● Pay Now: ৳{totalOrder}</span>
                <span className="text-gray-300">•</span>
                <span>Due on Delivery: ৳0</span>
              </div>
            </div>
          </div>
        </label>

        {/* Option 2: Hybrid Payment (Visible on Mixed Cart) */}
        {isMixed && (
          <label
            onClick={() => onSelect("hybrid")}
            className={`block p-4 rounded-xl border-2 transition-all cursor-pointer ${
              selectedOption === "hybrid"
                ? "border-blue-600 bg-blue-50/30"
                : "border-gray-200 hover:border-gray-300 bg-white"
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="pay_mode"
                checked={selectedOption === "hybrid"}
                onChange={() => onSelect("hybrid")}
                className="mt-1 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-gray-900">
                    Option 2: Hybrid Payment (Softcopy Online + Hardcopy COD)
                  </span>
                  <span className="text-xs bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-0.5 rounded-lg font-semibold">
                    ⭐ Popular
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Pay <strong className="text-blue-600">৳{softcopySubtotal}</strong> online now for instant eBook access. Pay the remaining <strong className="text-amber-700">৳{hardcopyTotalWithShipping}</strong> in cash upon delivery.
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs font-semibold">
                  <span className="text-blue-600">● Pay Online Now: ৳{softcopySubtotal}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-amber-700">● Pay on Delivery (Cash): ৳{hardcopyTotalWithShipping}</span>
                </div>
              </div>
            </div>
          </label>
        )}

        {/* Option 3: Full Cash on Delivery */}
        {hasHardcopy && (
          <label
            onClick={() => onSelect("cod")}
            className={`block p-4 rounded-xl border-2 transition-all cursor-pointer ${
              selectedOption === "cod"
                ? "border-blue-600 bg-blue-50/30"
                : "border-gray-200 hover:border-gray-300 bg-white"
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="radio"
                name="pay_mode"
                checked={selectedOption === "cod"}
                onChange={() => onSelect("cod")}
                className="mt-1 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-sm text-gray-900">
                    Option 3: Full Cash on Delivery (COD)
                  </span>
                  <span className="text-xs bg-gray-100 text-gray-700 border border-gray-200 px-2.5 py-0.5 rounded-lg font-semibold">
                    Full Cash
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  Pay total bill upon delivery. Note: Softcopy eBooks will be unlocked after parcel delivery and payment verification.
                </p>
                <div className="flex items-center gap-2 mt-2 text-xs font-semibold text-gray-700">
                  <span>Pay Now: ৳0</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-amber-700">Due on Delivery: ৳{totalOrder}</span>
                </div>
              </div>
            </div>
          </label>
        )}
      </div>
    </div>
  );
}
