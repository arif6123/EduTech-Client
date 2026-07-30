import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  useGetBookCartQuery,
  useRemoveBookFromCartMutation,
  useUpdateBookCartMutation,
} from "@/redux/features/cart/cart.api";
import {
  X,
  Ticket,
  Receipt,
  Lock,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Headphones,
  Zap,
  Minus,
  Plus,
} from "lucide-react";
import { toast } from "sonner";

interface CartItem {
  id?: string;
  _id?: string;
  bookId?: string;
  cartId?: string;
  title?: string;
  author?: string;
  category?: string;
  copyType?: "Hardcopy" | "Softcopy" | string;
  image?: string;
  price?: number;
  quantity?: number;
  book?: {
    id?: string;
    _id?: string;
    title?: string;
    author?: string;
    image?: string;
    price?: number;
    copyType?: string;
  };
}

export default function BookCart() {
  const navigate = useNavigate();

  // Coupon state management
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  // Local quantity state for interactive responsiveness
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  // Track items actively animating out
  const [removingIds, setRemovingIds] = useState<string[]>([]);

  // Redux hooks for book cart query and removal mutation
  const { data } = useGetBookCartQuery(undefined);
  const [removeBookFromCart, { isLoading }] = useRemoveBookFromCartMutation();
  const [updateBookCart] = useUpdateBookCartMutation();

  const rawItems: CartItem[] = data?.data?.items || [];

  // Filter out items actively animating out
  const visibleItems = rawItems.filter((item) => {
    const itemKey = item?.id || item?._id || `${item?.bookId || item?.book?.id}-${item?.copyType}`;
    return itemKey && !removingIds.includes(itemKey);
  });

  // Helper to check copy type
  const isSoftcopyItem = (item: CartItem) => {
    const type = (item.copyType || item.book?.copyType || "").toLowerCase();
    return type.includes("soft") || type.includes("digital") || type.includes("ebook") || type.includes("pdf");
  };

  // Helper to get item quantity
  const getItemQty = (item: CartItem, key: string) => {
    return quantities[key] ?? item.quantity ?? 1;
  };

  // Update item quantity locally and persist to backend
  const handleUpdateQty = async (item: CartItem, delta: number) => {
    const itemKey = item?.id || item?._id || `${item?.bookId || item?.book?.id}-${item?.copyType}`;
    const current = quantities[itemKey] ?? item.quantity ?? 1;
    const next = Math.max(1, current + delta);
    setQuantities((prev) => ({ ...prev, [itemKey]: next }));

    try {
      await updateBookCart({
        cartItemId: item.id || item._id,
        bookId: item.bookId || item.book?.id,
        copyType: item.copyType,
        quantity: next,
      }).unwrap();
    } catch (err) {
      console.error("Failed to update cart quantity:", err);
    }
  };

  // Subtotals calculation
  const softcopySubtotal = visibleItems
    .filter(isSoftcopyItem)
    .reduce((acc, curr) => {
      const itemKey = curr?.id || curr?._id || `${curr?.bookId || curr?.book?.id}-${curr?.copyType}`;
      const price = curr.price || curr.book?.price || 0;
      const qty = getItemQty(curr, itemKey);
      return acc + price * qty;
    }, 0);

  const hardcopySubtotal = visibleItems
    .filter((item) => !isSoftcopyItem(item))
    .reduce((acc, curr) => {
      const itemKey = curr?.id || curr?._id || `${curr?.bookId || curr?.book?.id}-${curr?.copyType}`;
      const price = curr.price || curr.book?.price || 0;
      const qty = getItemQty(curr, itemKey);
      return acc + price * qty;
    }, 0);

  const itemsTotalPrice = softcopySubtotal + hardcopySubtotal;
  const hasHardcopy = visibleItems.some((item) => !isSoftcopyItem(item));
  const hasSoftcopy = visibleItems.some(isSoftcopyItem);

  // Business logic: Courier fee only if at least 1 Hardcopy exists
  const shippingFee = hasHardcopy ? 60 : 0;
  const finalPrice = Math.max(0, itemsTotalPrice + shippingFee - discount);

  // Handle book removal with instant zoom-out motion animation
  const handleDelete = async (item: CartItem) => {
    const itemKey = item?.id || item?._id || `${item?.bookId || item?.book?.id}-${item?.copyType}`;
    const idToDelete = item.id || item._id || item.bookId || item.book?.id || "";

    setRemovingIds((prev) => [...prev, itemKey]);
    try {
      await removeBookFromCart({
        id: idToDelete,
        copyType: item.copyType,
      }).unwrap();
      toast.success("Book removed from cart");
    } catch (error) {
      setRemovingIds((prev) => prev.filter((id) => id !== itemKey));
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
            <p className="text-sm text-gray-500 mb-6">
              Looks like you haven't added any books to your cart yet.
            </p>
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
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column: Book Item Cards & Trust Features (lg:col-span-8) */}
            <div className="lg:col-span-8 space-y-6">
              {/* Book item cards list */}
              <div className="space-y-4">
                <AnimatePresence mode="popLayout">
                  {visibleItems.map((item) => {
                    const bookId =
                      item?.bookId || item?.book?.id || item?.book?._id || "";
                    const cartItemId = item.id || item._id || "";
                    const uniqueKey = cartItemId || `${bookId}-${item.copyType}`;
                    const displayImage =
                      item.image ||
                      item.book?.image ||
                      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300";
                    const displayTitle = item.title || item.book?.title || "Book Title";
                    const displayAuthor = item.author || item.book?.author || "Author";
                    const displayPrice = item.price || item.book?.price || 0;
                    const isSoft = isSoftcopyItem(item);
                    const qty = getItemQty(item, uniqueKey);
                    const itemSubtotal = displayPrice * qty;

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
                        {/* Top Section: Thumbnail, Badges, Title, Price & Delete */}
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex gap-4 sm:gap-6 items-start">
                            <img
                              src={displayImage}
                              alt={displayTitle}
                              className="w-20 h-28 sm:w-24 sm:h-32 rounded-xl object-cover shadow-sm flex-shrink-0"
                            />
                            <div className="space-y-1">
                              {/* Copy Type Badge & Sleek Micro-Tag */}
                              <div className="flex items-center gap-2 flex-wrap mb-1">
                                {isSoft ? (
                                  <>
                                    <span className="inline-block bg-blue-50 text-blue-600 font-semibold text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                      💻 Digital eBook
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">
                                      <Zap className="w-3 h-3" /> Instant Access
                                    </span>
                                  </>
                                ) : (
                                  <>
                                    <span className="inline-block bg-amber-50 text-amber-700 font-semibold text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                                      📦 Hardcopy Book
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                                      <Truck className="w-3 h-3" /> 2-4 Days Courier
                                    </span>
                                  </>
                                )}
                              </div>

                              <h3 className="font-semibold text-gray-900 text-base sm:text-lg line-clamp-2">
                                {displayTitle}
                              </h3>
                              <p className="text-xs text-gray-500">
                                Author: {displayAuthor}
                              </p>
                              <p className="font-bold text-lg text-gray-900 mt-1">
                                ৳{displayPrice}
                              </p>
                            </div>
                          </div>

                          {/* Round Red Delete Button */}
                          <button
                            type="button"
                            onClick={() => !isLoading && handleDelete(item)}
                            disabled={isLoading}
                            aria-label="Remove book"
                            className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Divider */}
                        <div className="border-t border-gray-100 my-4" />

                        {/* Bottom Section: Format / Qty & Subtotal */}
                        <div className="flex items-center justify-between">
                          {isSoft ? (
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-medium text-gray-400">FORMAT:</span>
                              <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-2.5 py-1 rounded-md">
                                Digital License (1 User)
                              </span>
                            </div>
                          ) : (
                            <div className="flex items-center gap-3">
                              <span className="text-sm font-medium text-gray-400">QTY</span>
                              <div className="inline-flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                                <button
                                  type="button"
                                  onClick={() => handleUpdateQty(item, -1)}
                                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors"
                                  aria-label="Decrease quantity"
                                >
                                  <Minus className="w-3.5 h-3.5" />
                                </button>
                                <span className="w-8 text-center text-sm font-semibold text-gray-800">
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleUpdateQty(item, 1)}
                                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:bg-gray-50 cursor-pointer transition-colors"
                                  aria-label="Increase quantity"
                                >
                                  <Plus className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          )}

                          <div className="text-right">
                            <span className="text-sm text-gray-500 mr-2">Subtotal</span>
                            <span className="font-bold text-xl text-gray-900">৳{itemSubtotal}</span>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Trust Features Bar (Delivery, Shipping & Support) */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-100">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">Courier Shipping</h4>
                    <p className="text-xs text-gray-500 mt-0.5">2-4 Business Days with SMS tracking</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 md:pl-6 pt-4 md:pt-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">Instant Digital Delivery</h4>
                    <p className="text-xs text-gray-500 mt-0.5">eBooks unlocked in library right away</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 md:pl-6 pt-4 md:pt-0">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center flex-shrink-0">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-gray-900">Hybrid COD Support</h4>
                    <p className="text-xs text-gray-500 mt-0.5">Pay softcopy online & hardcopy COD</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Coupon & Order Summary (Sticky under navbar on scroll) */}
            <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 self-start">
              {/* Coupon Code Card (1:1 with User Screenshot) */}
              <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Ticket className="w-5 h-5 text-blue-600" />
                  <h3 className="font-bold text-gray-900 text-lg">Coupon Code</h3>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed mb-4">
                  Unlock amazing savings with our exclusive coupons! Enjoy instant
                  discounts, whether it's a percentage off, flat reduction, or even
                  free shipping.
                </p>

                {/* Quick Coupon Codes */}
                <div className="flex flex-wrap gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setCoupon("EDU10")}
                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer"
                  >
                    Coupon : EDU10
                  </button>
                  <button
                    type="button"
                    onClick={() => setCoupon("FLAT500")}
                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-lg font-semibold transition-colors cursor-pointer"
                  >
                    Coupon : FLAT500
                  </button>
                </div>

                <div className="flex gap-2">
                  <Input
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="ENTER COUPON CODE"
                    className="rounded-xl border-gray-200 bg-gray-50/50 uppercase font-semibold text-xs focus-visible:ring-blue-500"
                  />
                  <Button
                    onClick={handleCouponApply}
                    className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl px-6 font-medium text-xs cursor-pointer transition-colors"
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

                <div className="space-y-3 mb-4 text-sm text-gray-600">
                  {/* Dynamic subtotals breakdown for Mixed Cart */}
                  {hasSoftcopy && hasHardcopy ? (
                    <>
                      <div className="flex justify-between">
                        <span>Subtotal (Softcopies)</span>
                        <span className="font-medium text-gray-900">৳{softcopySubtotal}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Subtotal (Hardcopies)</span>
                        <span className="font-medium text-gray-900">৳{hardcopySubtotal}</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex justify-between">
                      <span>Items ({visibleItems.length})</span>
                      <span className="font-medium text-gray-900">৳{itemsTotalPrice}</span>
                    </div>
                  )}

                  {/* Shipping Fee (Free for softcopy only!) */}
                  <div className="flex justify-between">
                    <span>Shipping Fee (Courier)</span>
                    <span className="font-medium text-gray-900">
                      {hasHardcopy ? `৳${shippingFee}` : "৳0 (Free)"}
                    </span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-600 font-medium">
                      <span>Discount</span>
                      <span>-৳{discount}</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-100 pt-4 mb-4">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-gray-900 text-base">Total Amount</span>
                    <span className="font-bold text-2xl text-blue-600">৳{finalPrice}</span>
                  </div>
                </div>

                {/* Smart Cart-Level Delivery Notice */}
                {hasHardcopy ? (
                  <div className="mb-5 p-3 rounded-xl bg-amber-50/80 border border-amber-200/70 text-xs text-amber-900 flex items-start gap-2.5">
                    <Truck className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-amber-950">Shipping Notice:</strong> Contains physical books. Courier delivery address will be selected at checkout.
                    </p>
                  </div>
                ) : (
                  <div className="mb-5 p-3 rounded-xl bg-blue-50/80 border border-blue-200/70 text-xs text-blue-900 flex items-start gap-2.5">
                    <Zap className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong className="font-semibold text-blue-950">Instant Digital Access:</strong> Softcopy eBooks are unlocked immediately in your library upon checkout. No address needed!
                    </p>
                  </div>
                )}

                {/* Checkout Action Button */}
                <Button
                  onClick={() => {
                    navigate("/checkout?type=book");
                  }}
                  disabled={visibleItems.length === 0}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 rounded-xl shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 text-base h-auto cursor-pointer transition-all"
                >
                  <Lock className="w-4 h-4" />
                  Proceed to Checkout
                </Button>

                <p className="text-xs text-gray-400 text-center mt-3">
                  By proceeding, you agree to our{" "}
                  <span className="text-blue-600 cursor-pointer hover:underline">
                    Terms of Service
                  </span>.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
