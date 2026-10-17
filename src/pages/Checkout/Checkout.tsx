import { useState, useMemo } from "react";
import { useNavigate, Link } from "react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { useGetBookCartQuery } from "@/redux/features/cart/cart.api";
import CheckoutAddressForm from "./CheckoutAddressForm";
import CheckoutPaymentOptions from "./CheckoutPaymentOptions";
import CheckoutOrderSummary from "./CheckoutOrderSummary";
import BookPaymentModal from "./BookPaymentModal";

export default function Checkout() {
  const navigate = useNavigate();
  const { data: cartData, isLoading: isCartLoading } = useGetBookCartQuery(undefined);

  const [address, setAddress] = useState({
    fullName: "",
    phone: "",
    city: "dhaka" as "dhaka" | "outside",
    streetAddress: "",
  });

  const [selectedOption, setSelectedOption] = useState<"full" | "hybrid" | "cod">("full");
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddressChange = (field: string, value: string) => {
    setAddress((prev) => ({ ...prev, [field]: value }));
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

  const shippingFee = hasHardcopy ? (address.city === "dhaka" ? 60 : 120) : 0;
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

  const handleProceedOrder = () => {
    if (hasHardcopy) {
      if (!address.fullName.trim()) {
        toast.error("Please enter recipient's full name");
        return;
      }
      if (!address.phone.trim()) {
        toast.error("Please enter a valid phone number for courier delivery");
        return;
      }
      if (!address.streetAddress.trim()) {
        toast.error("Please enter delivery street address");
        return;
      }
    }

    if (payNow > 0) {
      setIsPaymentModalOpen(true);
      return;
    }

    finalizeOrder({ method: "COD" });
  };

  const finalizeOrder = (paymentInfo: { method: string; transactionId?: string }) => {
    setIsSubmitting(true);
    const generatedOrderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);

    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Order placed successfully!");
      navigate(`/order-success/${generatedOrderId}`, {
        state: {
          orderId: generatedOrderId,
          totalAmount: totalOrder,
          paidAmount: payNow,
          dueAmount: payLater,
          paymentMethod: selectedOption,
          items,
          shippingAddress: hasHardcopy ? address : null,
          paymentInfo,
        },
      });
    }, 600);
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
        <div className="bg-white rounded-2xl border border-gray-100 p-12 max-w-md mx-auto shadow-sm">
          <ShoppingBag className="w-12 h-12 text-blue-600 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-gray-900 mb-1">Your Cart is Empty</h3>
          <p className="text-xs text-gray-500 mb-6">Add books to your cart to proceed with checkout.</p>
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
      {/* Header section matching Cart.tsx pattern */}
      <div>
        <Link
          to="/cart"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-blue-600 transition-colors mb-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Checkout & Payment</h1>
        <p className="text-sm text-gray-500 mt-1">
          Confirm your delivery details and choose your preferred payment option.
        </p>
      </div>

      {/* Main 2-Column Grid matching Cart.tsx */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column */}
        <div className="lg:col-span-8 space-y-6">
          <CheckoutAddressForm
            hasHardcopy={hasHardcopy}
            address={address}
            onChange={handleAddressChange}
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

        {/* Right Column (Sticky) */}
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
            isLoading={isSubmitting}
          />
        </div>
      </div>

      {/* Online Payment Modal */}
      <BookPaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        payAmount={payNow}
        onPaymentSuccess={(paymentInfo) => {
          setIsPaymentModalOpen(false);
          finalizeOrder(paymentInfo);
        }}
      />
    </div>
  );
}
