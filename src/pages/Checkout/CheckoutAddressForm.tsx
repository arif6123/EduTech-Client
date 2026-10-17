import { MapPin, Info } from "lucide-react";

interface AddressFormProps {
  hasHardcopy: boolean;
  address: {
    fullName: string;
    phone: string;
    city: "dhaka" | "outside";
    streetAddress: string;
  };
  onChange: (field: string, value: string) => void;
}

export default function CheckoutAddressForm({
  hasHardcopy,
  address,
  onChange,
}: AddressFormProps) {
  if (!hasHardcopy) {
    return (
      <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-gray-900" />
          <h3 className="font-bold text-gray-900 text-lg">Delivery Address</h3>
        </div>
        <div className="p-3.5 bg-blue-50/80 border border-blue-200/70 rounded-xl flex items-center gap-2.5 text-xs text-blue-900">
          <Info className="w-4 h-4 text-blue-600 shrink-0" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-blue-950">No shipping address required:</strong> Your cart contains digital eBooks only. Access will be unlocked immediately in your library.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <MapPin className="w-5 h-5 text-gray-900" />
        <h3 className="font-bold text-gray-900 text-lg">Delivery Address</h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div>
          <label className="block font-semibold text-gray-700 mb-1.5">
            Recipient Full Name *
          </label>
          <input
            type="text"
            value={address.fullName}
            onChange={(e) => onChange("fullName", e.target.value)}
            placeholder="e.g. Arif Hassan"
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-blue-600 focus:bg-white transition-colors"
            required
          />
        </div>

        <div>
          <label className="block font-semibold text-gray-700 mb-1.5">
            Phone Number (For Courier SMS) *
          </label>
          <input
            type="tel"
            value={address.phone}
            onChange={(e) => onChange("phone", e.target.value)}
            placeholder="017XXXXXXXX"
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-blue-600 focus:bg-white transition-colors"
            required
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block font-semibold text-gray-700 mb-1.5">
            City / Delivery Zone *
          </label>
          <select
            value={address.city}
            onChange={(e) => onChange("city", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-blue-600 focus:bg-white cursor-pointer transition-colors"
          >
            <option value="dhaka">Inside Dhaka (৳60 Courier Fee • 24 to 48 Hours)</option>
            <option value="outside">Outside Dhaka (৳120 Courier Fee • 48 to 72 Hours)</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label className="block font-semibold text-gray-700 mb-1.5">
            Full Street Address *
          </label>
          <textarea
            rows={2}
            value={address.streetAddress}
            onChange={(e) => onChange("streetAddress", e.target.value)}
            placeholder="House #, Road #, Sector/Area, Landmark..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-xs outline-none focus:border-blue-600 focus:bg-white transition-colors"
            required
          />
        </div>
      </div>
    </div>
  );
}
