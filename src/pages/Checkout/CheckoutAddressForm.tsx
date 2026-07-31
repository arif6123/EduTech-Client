import { useState, useEffect } from "react";
import { MapPin, Info, PlusCircle, CheckCircle2, Home, Building2, Bookmark } from "lucide-react";
import { useGetMyAddressesQuery } from "@/redux/features/address/address.api";
import type { IUserAddress } from "@/redux/features/address/address.types";

export interface INewAddressState {
  title: string;
  recipientName: string;
  phone: string;
  city: "dhaka" | "outside";
  address: string;
  saveToAddressBook: boolean;
}

interface AddressFormProps {
  hasHardcopy: boolean;
  selectedAddressId: string | null;
  onSelectSavedAddress: (addressId: string | null) => void;
  newAddress: INewAddressState;
  onNewAddressChange: (field: keyof INewAddressState, value: any) => void;
}

export default function CheckoutAddressForm({
  hasHardcopy,
  selectedAddressId,
  onSelectSavedAddress,
  newAddress,
  onNewAddressChange,
}: AddressFormProps) {
  const { data: addressResponse, isLoading } = useGetMyAddressesQuery();
  const savedAddresses: IUserAddress[] = addressResponse?.data || [];

  const [useNewAddress, setUseNewAddress] = useState(false);

  // Auto-select default saved address if available
  useEffect(() => {
    if (!selectedAddressId && savedAddresses.length > 0 && !useNewAddress) {
      const defaultAddr = savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
      if (defaultAddr) {
        onSelectSavedAddress(defaultAddr.id);
        // Also auto sync city so shipping fee calculates accurately
        if (defaultAddr.city?.toLowerCase().includes("dhaka")) {
          onNewAddressChange("city", "dhaka");
        } else {
          onNewAddressChange("city", "outside");
        }
      }
    } else if (savedAddresses.length === 0) {
      setUseNewAddress(true);
      onSelectSavedAddress(null);
    }
  }, [savedAddresses, selectedAddressId, useNewAddress]);

  if (!hasHardcopy) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <MapPin className="w-5 h-5 text-gray-900 dark:text-white" />
          <h3 className="font-bold text-gray-900 dark:text-white text-lg">Delivery Address</h3>
        </div>
        <div className="p-3.5 bg-blue-50/80 dark:bg-sky-950/40 border border-blue-200/70 dark:border-sky-900/60 rounded-xl flex items-center gap-2.5 text-xs text-blue-900 dark:text-sky-300">
          <Info className="w-4 h-4 text-blue-600 dark:text-sky-400 shrink-0" />
          <p className="leading-relaxed">
            <strong className="font-semibold text-blue-950 dark:text-white">No shipping address required:</strong> Your cart contains digital eBooks only. Access will be unlocked immediately in your library.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-6 shadow-sm space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-gray-900 dark:text-white" />
          <h3 className="font-bold text-gray-900 dark:text-white text-lg">Delivery Address</h3>
        </div>
        {savedAddresses.length > 0 && (
          <button
            type="button"
            onClick={() => {
              const nextState = !useNewAddress;
              setUseNewAddress(nextState);
              if (nextState) {
                onSelectSavedAddress(null);
              } else {
                const defaultAddr = savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
                onSelectSavedAddress(defaultAddr?.id || null);
              }
            }}
            className="text-xs text-blue-600 dark:text-sky-400 font-semibold hover:underline flex items-center gap-1 cursor-pointer"
          >
            {useNewAddress ? (
              <>
                <Bookmark className="w-3.5 h-3.5" />
                <span>Choose Saved Address</span>
              </>
            ) : (
              <>
                <PlusCircle className="w-3.5 h-3.5" />
                <span>Use New Address</span>
              </>
            )}
          </button>
        )}
      </div>

      {/* 1. Saved Addresses List (if available and not creating new) */}
      {!useNewAddress && savedAddresses.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {savedAddresses.map((addr) => {
            const isSelected = selectedAddressId === addr.id;
            return (
              <div
                key={addr.id}
                onClick={() => {
                  onSelectSavedAddress(addr.id);
                  if (addr.city?.toLowerCase().includes("dhaka")) {
                    onNewAddressChange("city", "dhaka");
                  } else {
                    onNewAddressChange("city", "outside");
                  }
                }}
                className={`p-4 rounded-xl border-2 transition-all cursor-pointer relative ${
                  isSelected
                    ? "border-blue-600 dark:border-sky-500 bg-blue-50/30 dark:bg-sky-950/30 shadow-xs"
                    : "border-gray-200 dark:border-slate-800 hover:border-gray-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900"
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-1.5">
                    {addr.title?.toLowerCase().includes("office") ? (
                      <Building2 className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                    ) : (
                      <Home className="w-4 h-4 text-blue-600 dark:text-sky-400" />
                    )}
                    <span className="font-bold text-xs text-gray-900 dark:text-white uppercase tracking-wider">
                      {addr.title || "Address"}
                    </span>
                  </div>
                  {addr.isDefault && (
                    <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 rounded-full font-semibold">
                      Default
                    </span>
                  )}
                </div>

                <p className="font-semibold text-xs text-gray-800 dark:text-slate-200">
                  {addr.recipientName || "Recipient"}
                </p>
                <p className="text-xs text-gray-500 dark:text-slate-400 font-mono mt-0.5">
                  {addr.phone}
                </p>
                <p className="text-xs text-gray-600 dark:text-slate-300 mt-1 line-clamp-2">
                  {addr.address}{addr.city ? `, ${addr.city}` : ""}
                </p>

                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-sky-400 absolute top-3 right-3" />
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* 2. New Address Input Form */
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div>
            <label className="block font-semibold text-gray-700 dark:text-slate-300 mb-1.5">
              Address Label / Title
            </label>
            <input
              type="text"
              value={newAddress.title}
              onChange={(e) => onNewAddressChange("title", e.target.value)}
              placeholder="e.g. Home, Office, Mess"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors"
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 dark:text-slate-300 mb-1.5">
              Recipient Full Name *
            </label>
            <input
              type="text"
              value={newAddress.recipientName}
              onChange={(e) => onNewAddressChange("recipientName", e.target.value)}
              placeholder="e.g. Arif Hassan"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 dark:text-slate-300 mb-1.5">
              Phone Number (For Courier SMS) *
            </label>
            <input
              type="tel"
              value={newAddress.phone}
              onChange={(e) => onNewAddressChange("phone", e.target.value)}
              placeholder="017XXXXXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors"
              required
            />
          </div>

          <div>
            <label className="block font-semibold text-gray-700 dark:text-slate-300 mb-1.5">
              City / Delivery Zone *
            </label>
            <select
              value={newAddress.city}
              onChange={(e) => onNewAddressChange("city", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 cursor-pointer transition-colors"
            >
              <option value="dhaka">Inside Dhaka (৳60 Courier Fee • 24 to 48 Hours)</option>
              <option value="outside">Outside Dhaka (৳120 Courier Fee • 48 to 72 Hours)</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className="block font-semibold text-gray-700 dark:text-slate-300 mb-1.5">
              Full Street Address *
            </label>
            <textarea
              rows={2}
              value={newAddress.address}
              onChange={(e) => onNewAddressChange("address", e.target.value)}
              placeholder="House #, Road #, Sector/Area, Landmark..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900 text-gray-900 dark:text-white text-xs outline-none focus:border-blue-600 focus:bg-white dark:focus:bg-slate-900 transition-colors"
              required
            />
          </div>

          <div className="sm:col-span-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={newAddress.saveToAddressBook}
                onChange={(e) => onNewAddressChange("saveToAddressBook", e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer"
              />
              <span className="text-xs text-gray-600 dark:text-slate-400">
                Save this shipping address to my address book for faster checkout next time
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
