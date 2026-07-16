import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useGetBookCartQuery, useRemoveBookFromCartMutation } from "@/redux/features/cart/cart.api";
import { X, Ticket, Receipt, Lock, ShoppingBag, Truck, ShieldCheck, Headphones } from "lucide-react";
import { toast } from "sonner";

interface CartItem {
  id?: string;
  _id?: string;
  bookId?: string;
  cartId?: string;
  title: string;
  category?: string;
  copyType?: string;
  image: string;
  price: number;
  quantity: number;
  book?: {
    id?: string;
    _id?: string;
    title: string;
    image: string;
    price: number;
  };
}

export default function BookCart() {
  // Coupon state management
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  // Track items actively animating out
  const [removingIds, setRemovingIds] = useState<string[]>([]);

  // Redux hooks for book cart query and removal mutation
  const { data } = useGetBookCartQuery(undefined);
  const [removeBookFromCart, { isLoading }] = useRemoveBookFromCartMutation();

  const books = data?.data;
  const items: CartItem[] = data?.data?.items || [];

  // Filter out items actively animating out
  const visibleItems = items.filter((item) => {
    const id = item?.bookId || item?.book?.id || item?.book?._id || item?.id || item?._id;
    return id && !removingIds.includes(id);
  });

  // Calculate pricing values
  const itemsTotalPrice = books?.totalPrice || visibleItems.reduce((acc: number, curr: CartItem) => {
    const itemPrice = curr.price || curr.book?.price || 0;
    const itemQuantity = curr.quantity || 1;
    return acc + itemPrice * itemQuantity;
  }, 0);

  const shippingFee = visibleItems.length > 0 ? 60 : 0;
  const finalPrice = Math.max(0, itemsTotalPrice + shippingFee - discount);

  // Handle book removal with instant zoom-out motion animation
  const handleDelete = async (bookId: string) => {
    setRemovingIds((prev) => [...prev, bookId]);
    try {
      await removeBookFromCart(bookId).unwrap();
      toast.success("Book removed from cart");
    } catch (error) {
      setRemovingIds((prev) => prev.filter((id) => id !== bookId));
      console.error("Failed to remove book:", error);
      toast.error("Failed to remove book");
    }
  };

  // Handle coupon application
  const handleCouponApply = () => {
    if (!coupon.trim()) return;
    const cleanCoupon = coupon.trim().toUpperCase();
    if (cleanCoupon === "EDU10") {
      setDiscount(Math.round(itemsTotalPrice * 0.1));
      toast.success("Coupon EDU10 applied! (10% discount)");
    } else if (cleanCoupon === "FLAT500") {
      setDiscount(Math.min(500, itemsTotalPrice));
      toast.success("Coupon FLAT500 applied! (৳500 discount)");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const isEmpty = visibleItems.length === 0;

  return (
    <div className="py-6 space-y-6">
      <AnimatePresence mode="wait">
        {isEmpty ? (
          <motion.div
            key="empty-book-cart"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm my-6"
          >
            <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Your book cart is empty</h3>
            <p className="text-sm text-gray-500 mb-6">Looks like you haven't added any books to your cart yet.</p>
            <Link to="/books">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                Browse Books
              </Button>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="book-cart-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{
              opacity: 0,
              scale: 0.8,
              transition: { duration: 0.28, ease: "easeInOut" },
            }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column: Book Item Cards & Trust Features */}
            <div className="lg:col-span-8 space-y-6">
              {/* Book item cards list */}
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {visibleItems.map((item) => {
                    const bookId =
                      item?.bookId || item?.book?.id || item?.book?._id || item?.id || item?._id || "";
                    const displayImage =
                      item.image || item.book?.image || "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300";
                    const displayTitle = item.title || item.book?.title || "Book";
                    const displayPrice = item.price || item.book?.price || 0;
                    const displayType = item.copyType ? item.copyType.toUpperCase() : "HARDCOPY";
                    const uniqueKey = item.id || item._id || bookId;

                    return (
                      <motion.div
                        layout
                        key={uniqueKey}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{
                          opacity: 0,
                          scale: 0.75,
                          transition: { duration: 0.28, ease: "easeInOut" },
                        }}
                        transition={{
                          layout: { duration: 0.3, ease: "easeOut" },
                          duration: 0.25,
                        }}
                        className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4 sm:gap-6 items-start">
                            <img
                              src={displayImage}
                              alt={displayTitle}
                              className="w-20 h-28 sm:w-24 sm:h-32 rounded-xl object-cover shadow-sm flex-shrink-0"
                            />
                            <div className="space-y-1">
                              <span className="inline-block bg-blue-50 text-blue-600 font-semibold text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-1">
                                {displayType}
                              </span>
                              <h3 className="font-semibold text-gray-900 text-base sm:text-lg line-clamp-2">
                                {displayTitle}
                              </h3>
                              <p className="font-bold text-lg text-gray-900 mt-1">
                                ৳{displayPrice}
                                {item.quantity && item.quantity > 1 && (
                                  <span className="text-sm font-normal text-gray-500 ml-2">
                                    × {item.quantity}
                                  </span>
                                )}
                              </p>
                            </div>
                          </div>

                          {/* Soft Red Round Close/Delete Button */}
                          <button
                            onClick={() => !isLoading && bookId && handleDelete(bookId)}
                            disabled={isLoading}
                            aria-label="Remove book"
                            className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

          {/* Trust Features Bar (Delivery, Shipping & Support) */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">
            {/* Feature 1: Estimated Delivery Time */}
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">Estimated Delivery Time</h4>
                <p className="text-xs text-gray-500 mt-0.5">2-4 Business Days</p>
              </div>
            </div>

            {/* Feature 2: Shipping Information */}
            <div className="flex items-start gap-3.5 md:pl-6 pt-4 md:pt-0">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">Shipping Information</h4>
                <p className="text-xs text-gray-500 mt-0.5">Standard Shipping (৳60)</p>
              </div>
            </div>

            {/* Feature 3: 24/7 Support */}
            <div className="flex items-start gap-3.5 md:pl-6 pt-4 md:pt-0">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                <Headphones className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-gray-900">24/7 Support</h4>
                <p className="text-xs text-gray-500 mt-0.5">We're here to help</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Coupon & Order Summary */}
        <div className="lg:col-span-4 space-y-6">
          {/* Coupon Code Card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-2">
              <Ticket className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-gray-900 text-lg">Coupon Code</h3>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed mb-4">
              Unlock amazing savings with our exclusive coupons! Enjoy instant
              discounts, whether it's a percentage off, flat reduction, or even
              free shipping.
            </p>

            {/* Quick Coupon Codes */}
            <div className="flex flex-wrap gap-2 mb-4">
              <button
                type="button"
                onClick={() => setCoupon("EDU10")}
                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-2.5 py-1 rounded-md font-medium transition-colors"
              >
                Coupon : EDU10
              </button>
              <button
                type="button"
                onClick={() => setCoupon("FLAT500")}
                className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-700 px-2.5 py-1 rounded-md font-medium transition-colors"
              >
                Coupon : FLAT500
              </button>
            </div>

            <div className="flex gap-2">
              <Input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Enter Coupon Code"
                className="rounded-xl border-gray-200 bg-gray-50/50 focus-visible:ring-blue-500"
              />
              <Button
                onClick={handleCouponApply}
                className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 font-medium"
              >
                Apply
              </Button>
            </div>
          </div>

          {/* Order Summary Card */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Receipt className="w-5 h-5 text-gray-900" />
              <h3 className="font-bold text-gray-900 text-lg">Order Summary</h3>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Items ({visibleItems.length})</span>
                <span className="font-medium text-gray-900">৳{itemsTotalPrice}</span>
              </div>

              <div className="flex justify-between text-sm text-gray-600">
                <span>Shipping Fee</span>
                <span className="font-medium text-gray-900">৳{shippingFee}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-sm text-emerald-600 font-medium">
                  <span>Discount</span>
                  <span>-৳{discount}</span>
                </div>
              )}
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900 text-base">Total Amount</span>
                <span className="font-bold text-2xl text-blue-600">৳{finalPrice}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <Button
              onClick={() => {
                toast.info("Proceeding to book checkout...");
              }}
              disabled={visibleItems.length === 0}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 text-base h-auto"
            >
              <Lock className="w-4 h-4" />
              Proceed to Checkout
            </Button>

            <p className="text-xs text-gray-400 text-center mt-3">
              By proceeding, you agree to our{" "}
              <span className="text-blue-600 cursor-pointer hover:underline">Terms of Service</span>.
            </p>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
</div>
  );
}
