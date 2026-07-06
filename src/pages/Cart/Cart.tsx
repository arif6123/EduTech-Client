
import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import CourseCart from "./CourseCart";
import BookCart from "./BookCart";
import { useGetCourseCartQuery, useGetBookCartQuery } from "@/redux/features/cart/cart.api";

// Tab options definition
const TABS = [
  { id: "tab-1", label: "Course Cart" },
  { id: "tab-2", label: "Book Cart" },
] as const;

export default function Cart() {
  // Track active tab: "tab-1" (Course) | "tab-2" (Book)
  const [activeTab, setActiveTab] = useState<"tab-1" | "tab-2">("tab-1");

  // Fetch cart data for course and book
  const { data: courseCartData } = useGetCourseCartQuery(undefined);
  const { data: bookCartData } = useGetBookCartQuery(undefined);

  // Compute item counts dynamically based on active tab
  const courseCount = courseCartData?.data?.items?.length || 0;
  const bookCount = bookCartData?.data?.items?.length || 0;
  const currentCount = activeTab === "tab-1" ? courseCount : bookCount;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      {/* Header section (kept unchanged per design requirements) */}
      <div>
        <h1 className="text-2xl font-bold">You want to buy</h1>
        <p className="text-gray-600 text-sm">
          Review and manage your selected items. Whenever sure, click on Checkout to proceed.
        </p>
        <p className="text-sm mt-2">
          {currentCount} item in your cart.{" "}
          <button className="text-blue-500 hover:underline">Clear Cart</button>
        </p>
      </div>

      {/* Tabs navigation with Motion gliding underline */}
      <div className="border-b border-gray-200">
        <div className="flex gap-8">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-3 text-sm font-medium transition-colors duration-200 cursor-pointer ${
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab.label}

                {/* Gliding underline indicator with fluid spring physics */}
                {isActive && (
                  <motion.div
                    layoutId="activeCartTabUnderline"
                    className="absolute bottom-0 inset-x-0 h-0.5 bg-blue-600 rounded-full"
                    transition={{
                      type: "spring",
                      stiffness: 450,
                      damping: 35,
                    }}
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content with AnimatePresence minimal in & out animation */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{
            duration: 0.22,
            ease: "easeInOut",
          }}
        >
          {activeTab === "tab-1" ? <CourseCart /> : <BookCart />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
