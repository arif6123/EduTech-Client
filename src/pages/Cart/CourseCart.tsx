import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useDeleteCourseCartMutation, useGetCourseCartQuery } from "@/redux/features/cart/cart.api";
import CoursePayment from "./CoursePayment";
import { X, Minus, Plus, Ticket, Receipt, Lock, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import type { ICourseCartItem } from "@/type/type";

export default function CourseCart() {
  // Coupon state management
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);

  // Checkout modal visibility
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Track items actively animating out
  const [removingIds, setRemovingIds] = useState<string[]>([]);

  // Redux hooks for course cart actions and query
  const [deleteCourseCart, { isLoading }] = useDeleteCourseCartMutation();
  const { data } = useGetCourseCartQuery(undefined);
  const items: ICourseCartItem[] = data?.data?.items || [];

  // Filter out items that are currently animating out
  const visibleItems = items.filter((item) => {
    const id = item.courseId || item.course?.id || item.course?._id || item.id || item._id;
    return id && !removingIds.includes(id);
  });

  // Price calculations
  const totalItemsPrice = data?.data?.totalPrice || 0;
  const finalPrice = Math.max(0, totalItemsPrice - discount);

  // Handle course deletion with instant zoom-out motion animation
  const handleDelete = async (courseId: string) => {
    // 1. Instantly trigger zoom-out motion animation
    setRemovingIds((prev) => [...prev, courseId]);
    try {
      await deleteCourseCart(courseId).unwrap();
      toast.success("Course removed from cart");
    } catch (error) {
      // Revert if API request fails
      setRemovingIds((prev) => prev.filter((id) => id !== courseId));
      console.error("Failed to remove course:", error);
      toast.error("Failed to remove course");
    }
  };

  // Handle coupon validation and discount application
  const handleCouponApply = () => {
    if (!coupon.trim()) return;
    const cleanCoupon = coupon.trim().toUpperCase();
    if (cleanCoupon === "EDU10") {
      setDiscount(Math.round(totalItemsPrice * 0.1));
      toast.success("Coupon EDU10 applied! (10% discount)");
    } else if (cleanCoupon === "FLAT500") {
      setDiscount(Math.min(500, totalItemsPrice));
      toast.success("Coupon FLAT500 applied! (৳500 discount)");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const isEmpty = visibleItems.length === 0;

  return (
    <div className="py-6">
      <AnimatePresence mode="wait">
        {isEmpty ? (
          <motion.div
            key="empty-cart"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl border border-gray-100 p-12 text-center shadow-sm my-6"
          >
            <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">Your course cart is empty</h3>
            <p className="text-sm text-gray-500 mb-6">Looks like you haven't added any courses to your cart yet.</p>
            <Link to="/courses">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl">
                Browse Courses
              </Button>
            </Link>
          </motion.div>
        ) : (
          <motion.div
            key="cart-layout"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
          >
            {/* Left Column: Course Item Cards */}
            <div className="lg:col-span-8 space-y-4">
              <AnimatePresence mode="popLayout">
                {visibleItems.map((item) => {
                  // Resolves the course ID from Prisma SQL (courseId, course.id) or legacy MongoDB (_id)
                  const courseId =
                    item.courseId || item.course?.id || item.course?._id || item.id || item._id || "";
                  const thumbnail =
                    item.course?.thumbnail ||
                    item.thumbnail ||
                    "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=300";
                  const title = item.course?.title || item.title || "Course";
                  const price = item.course?.price ?? item.price ?? 0;
                  const uniqueKey = item.id || item._id || courseId;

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
                      {/* Upper Section: Thumbnail, Badge, Title, Price, Delete */}
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex gap-4 sm:gap-6 items-start">
                          <img
                            src={thumbnail}
                            alt={title}
                            className="w-24 h-24 sm:w-28 sm:h-24 rounded-xl object-cover flex-shrink-0"
                          />
                          <div className="space-y-1">
                            <span className="inline-block bg-blue-50 text-blue-600 font-semibold text-xs px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                              Course
                            </span>
                            <h3 className="font-semibold text-gray-900 text-base sm:text-lg line-clamp-2">
                              {title}
                            </h3>
                            <p className="font-bold text-lg text-gray-900">
                              ৳{price}
                            </p>
                          </div>
                        </div>

                        {/* Soft Red Round Close/Delete Button */}
                        <button
                          onClick={() => !isLoading && courseId && handleDelete(courseId)}
                          disabled={isLoading}
                          aria-label="Remove course"
                          className="w-8 h-8 rounded-full bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center transition-colors flex-shrink-0 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Divider Line */}
                      <div className="border-t border-gray-100 my-4" />

                      {/* Bottom Section: QTY & Subtotal */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-gray-400">QTY</span>
                          <div className="inline-flex items-center border border-gray-200 rounded-lg overflow-hidden bg-white">
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 cursor-not-allowed"
                              disabled
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-sm font-semibold text-gray-800">
                              1
                            </span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center text-gray-400 hover:bg-gray-50 cursor-not-allowed"
                              disabled
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className="text-sm text-gray-500 mr-2">Subtotal</span>
                          <span className="font-bold text-xl text-gray-900">
                            ৳{price}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

        {/* Right Column: Coupon & Order Summary (Sticky under navbar on scroll) */}
        <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-24 self-start">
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

            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm text-gray-600">
                <span>Items ({visibleItems.length})</span>
                <span className="font-medium text-gray-900">৳{totalItemsPrice}</span>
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
                if (visibleItems.length > 0) {
                  setIsModalOpen(true);
                }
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

  {/* Checkout Modal */}
  {isModalOpen && (
    <CoursePayment
      setIsModalOpen={setIsModalOpen}
      totalAmount={finalPrice}
    />
  )}
</div>
  );
}
