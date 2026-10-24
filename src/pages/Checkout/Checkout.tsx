import { useState, useMemo } from "react";
import { useNavigate, Link } from "react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useGetBookCartQuery } from "@/redux/features/cart/cart.api";
import { useCheckoutOrderMutation } from "@/redux/features/order/order.api";
import type { ICheckoutPayload } from "@/redux/features/order/order.types";
import CheckoutAddressForm, { type INewAddressState } from "./CheckoutAddressForm";
import CheckoutPaymentOptions from "./CheckoutPaymentOptions";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import BookPaymentModal from "./BookPaymentModal";

export default function Checkout() {
  const navigate = useNavigate();
  const { data: cartData, isLoading: isCartLoading } = useGetBookCartQuery(undefined);
  const [checkoutOrder, { isLoading: isPlacingOrder }] = useCheckoutOrderMutation();

  // Address state
  const [selectedAddressId, setSelectedAddressId] = useState<string | null>(null);
  const [newAddress, setNewAddress] = useState<INewAddressState>({
    title: "Home",
    recipientName: "",
    phone: "",
    city: "dhaka",
    address: "",
    saveToAddressBook: false,
  });

  const [selectedOption, setSelectedOption] = useState<"full" | "hybrid" | "cod">("full");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleNewAddressChange = (field: keyof INewAddressState, value: any) => {
    setNewAddress((prev) => ({ ...prev, [field]: value }));
  };

  const items = useMemo(() => {
    return cartData?.data?.items || cartData?.items || [];
  }, [cartData]);

  const isSoftcopyItem = (item: any) => {
    const type = item?.copyType || item?.book?.copyType || "";
    return type.toLowerCase().includes("soft") || type.toLowerCase().includes("ebook");
  };

  const softcopySubtotal = useMemo(() => {
    return items
      .filter((item: any) => isSoftcopyItem(item))
      .reduce((acc: number, curr: any) => {
        const price = curr.price || curr.book?.price || curr.book?.softPrice || 0;
        const qty = curr.quantity || 1;
        return acc + price * qty;
      }, 0);
  }, [items]);

  const hardcopySubtotal = useMemo(() => {
    return items
      .filter((item: any) => !isSoftcopyItem(item))
      .reduce((acc: number, curr: any) => {
        const price = curr.price || curr.book?.price || curr.book?.hardPrice || 0;
        const qty = curr.quantity || 1;
        return acc + price * qty;
      }, 0);
  }, [items]);

  const hasHardcopy = items.some((item: any) => !isSoftcopyItem(item));
  const hasSoftcopy = items.some(isSoftcopyItem);
  const isMixed = hasHardcopy && hasSoftcopy;

  const shippingFee = hasHardcopy ? (newAddress.city === "dhaka" ? 60 : 120) : 0;
  const hardcopyTotalWithShipping = hardcopySubtotal + shippingFee;
  const totalOrder = softcopySubtotal + hardcopyTotalWithShipping;

  const payNow = useMemo(() => {
    if (selectedOption === "full") return totalOrder;
    if (selectedOption === "hybrid") return softcopySubtotal;
    return 0;
  }, [selectedOption, totalOrder, softcopySubtotal]);

  const payLater = useMemo(() => {
    if (selectedOption === "full") return 0;
    if (selectedOption === "hybrid") return hardcopyTotalWithShipping;
    return totalOrder;
  }, [selectedOption, hardcopyTotalWithShipping, totalOrder]);

  const paymentMethodEnum: "ONLINE" | "HYBRID" | "COD" =
    selectedOption === "full" ? "ONLINE" : selectedOption === "hybrid" ? "HYBRID" : "COD";

  const handleProceedOrder = () => {
    if (hasHardcopy) {
      if (!selectedAddressId) {
        if (!newAddress.recipientName.trim()) {
          toast.error("Please enter recipient's full name");
          return;
        }
        if (!newAddress.phone.trim()) {
          toast.error("Please enter a valid phone number for courier delivery");
          return;
        }
        if (!newAddress.address.trim()) {
          toast.error("Please enter delivery street address");
          return;
        }
      }
    }

    if (payNow > 0) {
      setIsPaymentModalOpen(true);
      return;
    }

    finalizeOrder({ method: "COD" });
  };

  const finalizeOrder = async (paymentInfo: { method: string; transactionId?: string }) => {
    try {
      setIsSubmitting(true);

      const payload: ICheckoutPayload = {
        paymentMethod: paymentMethodEnum,
        addressId: selectedAddressId || undefined,
        newAddress: !selectedAddressId && hasHardcopy
          ? {
              title: newAddress.title || "Home",
              recipientName: newAddress.recipientName,
              phone: newAddress.phone,
              city: newAddress.city,
              address: newAddress.address,
              saveToAddressBook: newAddress.saveToAddressBook,
            }
          : undefined,
      };

      const res = await checkoutOrder(payload).unwrap();

      toast.success(res.message || "Order placed successfully!");
      navigate(`/order-success/${res.data.id}`, {
        state: {
          orderId: res.data.id,
          totalAmount: res.data.totalAmount,
          paidAmount: res.data.paidAmount,
          dueAmount: res.data.dueAmount,
          paymentMethod: res.data.paymentMethod,
          items: res.data.items,
          shippingAddress: res.data.shippingAddress,
          paymentInfo,
        },
      });
    } catch (err: any) {
      console.error("Order placement failed:", err);
      const errMsg = err?.data?.message || err?.message || "Failed to place order";
      toast.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCartLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="py-12 text-center">
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-gray-100 dark:border-slate-800 p-12 max-w-md mx-auto shadow-sm">
          <ShoppingBag className="w-12 h-12 text-blue-600 dark:text-sky-500 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Your Cart is Empty</h3>
          <p className="text-xs text-gray-500 dark:text-slate-400 mb-6">Add books to your cart to proceed with checkout.</p>
          <Link
            to="/books"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-xs rounded-xl transition-colors cursor-pointer"
          >
            Browse Books
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-6 space-y-6">
      {/* Header section */}
      <div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Checkout & Payment</h1>
        <p className="text-sm text-gray-500 dark:text-slate-400 mt-1">
          Confirm your delivery details and choose your preferred payment option.
        </p>
      </div>

      {/* Main 2-Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-6">
          <CheckoutAddressForm
            hasHardcopy={hasHardcopy}
            selectedAddressId={selectedAddressId}
            onSelectSavedAddress={setSelectedAddressId}
            newAddress={newAddress}
            onNewAddressChange={handleNewAddressChange}
          />

          <CheckoutPaymentOptions
            isMixed={isMixed}
            hasHardcopy={hasHardcopy}
            hasSoftcopy={hasSoftcopy}
            selectedOption={selectedOption}
            onSelect={setSelectedOption}
            softcopySubtotal={softcopySubtotal}
            hardcopyTotalWithShipping={hardcopyTotalWithShipping}
            totalOrder={totalOrder}
          />
        </div>

        {/* Right Column (Sticky Summary) */}
        <div className="lg:col-span-4">
          <CheckoutOrderSummary
            totalOrder={totalOrder}
            payNow={payNow}
            payLater={payLater}
            selectedOption={selectedOption}
            hasHardcopy={hasHardcopy}
            hasSoftcopy={hasSoftcopy}
            softcopySubtotal={softcopySubtotal}
            hardcopySubtotal={hardcopySubtotal}
            shippingFee={shippingFee}
            onSubmit={handleProceedOrder}
            isLoading={isSubmitting || isPlacingOrder}
          />
        </div>
      </div>

      {/* Online Payment Modal */}
      <BookPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        payAmount={payNow}
        paymentMethod={paymentMethodEnum === "HYBRID" ? "HYBRID" : "ONLINE"}
        onPaymentSuccess={(paymentInfo) => {
          setIsPaymentModalOpen(false);
          finalizeOrder(paymentInfo);
        }}
      />
    </div>
  );
}
