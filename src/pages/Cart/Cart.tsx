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
    <div className="max-w-[1256px] mx-auto px-4 md:px-6 py-6 md:py-8 space-y-6">
      {/* Header section */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">You want to buy</h1>
        <p className="text-sm mt-1 text-slate-600 dark:text-slate-400">
          {currentCount} item in your cart.{" "}
          <button type="button" className="text-sky-500 hover:underline cursor-pointer">
            Clear Cart
          </button>
        </p>
      </div>

      {/* Segmented Tabs Navigation */}
      <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80 w-fit">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              aria-pressed={isActive}
              className={`relative shrink-0 cursor-pointer select-none rounded-lg px-4 py-2 text-xs font-bold transition-colors ${
                isActive
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="activeCartSegmentedTabPill"
                  className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Content with pure opacity fade */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 0.2,
            ease: "easeInOut",
          }}
        >
          {activeTab === "tab-1" ? <CourseCart /> : <BookCart />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
