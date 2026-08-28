import { useState, useMemo } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  GraduationCap,
  Calendar,
  Package,
  ArrowRight,
  Receipt,
  Search,
  Book,
} from "lucide-react";
import type { IBookOrder } from "@/redux/features/order/order.types";
import OrderInvoiceModal from "./components/OrderInvoiceModal";
import PublicPageBanner from "@/components/layout/PublicPageBanner";

// Realistic Mock Book Orders for Student
const MOCK_BOOK_ORDERS: IBookOrder[] = [
  {
    id: "ord-892104",
    userId: "usr-1",
    totalAmount: 540,
    paidAmount: 540,
    dueAmount: 0,
    paymentMethod: "ONLINE",
    paymentStatus: "completed",
    deliveryStatus: "DELIVERED",
    createdAt: "2026-10-18T14:30:00Z",
    updatedAt: "2026-10-21T10:00:00Z",
    shippingAddress: "House 24, Road 5, Dhanmondi, Dhaka",
    phone: "01711223344",
    courierPartner: "Steadfast Courier",
    trackingCode: "STDF-992144",
    items: [
      {
        id: "item-1",
        orderId: "ord-892104",
        bookId: "b-1",
        copyType: "Hardcopy",
        price: 380,
        quantity: 1,
        book: {
          title: "HSC Physics 1st Paper: Concept & Mathematical Solved Manual",
          author: "Dr. Shahjahan Tapan",
          image: "https://images.unsplash.com/photo-1532012164546-f432f2e37b73?w=300",
        },
      },
      {
        id: "item-2",
        orderId: "ord-892104",
        bookId: "b-2",
        copyType: "Softcopy",
        price: 160,
        quantity: 1,
        book: {
          title: "Organic Chemistry Made Easy: Reaction Mechanisms",
          author: "Prof. Sanjit Kumar Guha",
          image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300",
        },
      },
    ],
  },
  {
    id: "ord-892019",
    userId: "usr-1",
    totalAmount: 420,
    paidAmount: 100,
    dueAmount: 320,
    paymentMethod: "HYBRID",
    paymentStatus: "partially_paid",
    deliveryStatus: "SHIPPED",
    createdAt: "2026-10-22T09:15:00Z",
    updatedAt: "2026-10-23T11:00:00Z",
    shippingAddress: "House 12, Mirpur 10, Dhaka",
    phone: "01811223344",
    courierPartner: "Pathao Logistics",
    trackingCode: "PTH-882103",
    items: [
      {
        id: "item-3",
        orderId: "ord-892019",
        bookId: "b-3",
        copyType: "Hardcopy",
        price: 420,
        quantity: 1,
        book: {
          title: "Higher Mathematics Calculus: Differentiation & Integration",
          author: "A. F. M. Khodadad Khan",
          image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=300",
        },
      },
    ],
  },
];

// Realistic Mock Enrolled Courses for Student
const MOCK_COURSE_ENROLLMENTS = [
  {
    id: "enr-701",
    courseId: "c-101",
    title: "HSC 2026 Complete Physics Masterclass (1st & 2nd Paper)",
    instructor: "Dr. Mahmud Hasan",
    thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=500",
    enrolledAt: "October 14, 2026",
    pricePaid: 2999,
    paymentMethod: "Stripe Card",
    status: "Active",
    completedLectures: 14,
    totalLectures: 48,
  },
  {
    id: "enr-702",
    courseId: "c-102",
    title: "Engineering & BUET Admission Mathematics Crash Course",
    instructor: "Engr. Tanvir Ahmed",
    thumbnail: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=500",
    enrolledAt: "October 08, 2026",
    pricePaid: 3499,
    paymentMethod: "Stripe Card",
    status: "Active",
    completedLectures: 22,
    totalLectures: 60,
  },
  {
    id: "enr-703",
    courseId: "c-103",
    title: "Organic Chemistry Mechanism & Problem Solving Bootcamp",
    instructor: "Afsana Kabir",
    thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=500",
    enrolledAt: "September 25, 2026",
    pricePaid: 1800,
    paymentMethod: "bKash Online",
    status: "Active",
    completedLectures: 35,
    totalLectures: 35,
  },
];

export default function OrderHistory() {
  const [activeTab, setActiveTab] = useState<"BOOKS" | "COURSES">("BOOKS");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedInvoiceOrder, setSelectedInvoiceOrder] = useState<IBookOrder | null>(null);

  // Filter Book Orders
  const filteredBookOrders = useMemo(() => {
    return MOCK_BOOK_ORDERS.filter((order) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const matchId = order.id.toLowerCase().includes(q);
      const matchBook = order.items.some((it) =>
        (it.book?.title || "").toLowerCase().includes(q)
      );
      return matchId || matchBook;
    });
  }, [searchQuery]);

  // Filter Course Enrollments
  const filteredCourses = useMemo(() => {
    return MOCK_COURSE_ENROLLMENTS.filter((course) => {
      if (!searchQuery.trim()) return true;
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = course.title.toLowerCase().includes(q);
      const matchInstructor = course.instructor.toLowerCase().includes(q);
      return matchTitle || matchInstructor;
    });
  }, [searchQuery]);

  return (
    <div>
      {/* Full-width Standard Public Header Banner */}
      <PublicPageBanner title="Order & Enrollment History" />

      {/* Main Content Container */}
      <div className="py-6 space-y-6 max-w-[1256px] mx-auto px-4 md:px-6">
        {/* Segmented Filter Tabs and Search Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {/* Segmented Tab Buttons */}
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
            <button
              type="button"
              onClick={() => setActiveTab("BOOKS")}
              aria-pressed={activeTab === "BOOKS"}
              className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors flex items-center gap-2 ${
                activeTab === "BOOKS"
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {activeTab === "BOOKS" && (
                <motion.span
                  layoutId="activeOrderHistoryTabPill"
                  className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <Book className="relative z-10 w-4 h-4" />
              <span className="relative z-10">Book Orders</span>
              <span
                className={`relative z-10 px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                  activeTab === "BOOKS"
                    ? "bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                }`}
              >
                {MOCK_BOOK_ORDERS.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("COURSES")}
              aria-pressed={activeTab === "COURSES"}
              className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors flex items-center gap-2 ${
                activeTab === "COURSES"
                  ? "text-sky-600 dark:text-sky-400"
                  : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
              }`}
            >
              {activeTab === "COURSES" && (
                <motion.span
                  layoutId="activeOrderHistoryTabPill"
                  className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                  transition={{ type: "spring", stiffness: 450, damping: 35 }}
                />
              )}
              <GraduationCap className="relative z-10 w-4 h-4" />
              <span className="relative z-10">Course Enrollments</span>
              <span
                className={`relative z-10 px-1.5 py-0.5 rounded-md text-[10px] font-bold ${
                  activeTab === "COURSES"
                    ? "bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300"
                    : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                }`}
              >
                {MOCK_COURSE_ENROLLMENTS.length}
              </span>
            </button>
          </div>

          {/* Quick Search moved to right side of tabs */}
          <div className="relative w-full sm:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search orders or courses..."
              className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors shadow-2xs"
            />
          </div>
        </div>

      {/* Tab Content Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {activeTab === "BOOKS" ? (
            /* Book Orders List */
            <div className="space-y-4">
              {filteredBookOrders.length === 0 ? (
                <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                    <Book className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                    No book orders found
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Explore our book store to order printed hardcopies or instant softcopy e-books.
                  </p>
                  <Link
                    to="/books"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors"
                  >
                    Browse Books
                  </Link>
                </div>
              ) : (
                filteredBookOrders.map((order) => {
                  const isDelivered = order.deliveryStatus === "DELIVERED";
                  const isShipped = order.deliveryStatus === "SHIPPED";

                  return (
                    <div
                      key={order.id}
                      className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs hover:shadow-md transition-shadow space-y-4"
                    >
                      {/* Order Header */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-bold text-slate-900 dark:text-white text-sm">
                            Order #{order.id.slice(-6).toUpperCase()}
                          </span>
                          <span className="text-xs text-slate-400">•</span>
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{new Date(order.createdAt).toLocaleDateString()}</span>
                          </span>
                        </div>

                        {/* Status Badges */}
                        <div className="flex items-center gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border flex items-center gap-1 ${
                              isDelivered
                                ? "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/60"
                                : isShipped
                                ? "bg-sky-50 text-sky-700 border-sky-200/80 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/60"
                                : "bg-amber-50 text-amber-700 border-amber-200/80 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/60"
                            }`}
                          >
                            <Package className="w-3 h-3" />
                            <span>{order.deliveryStatus}</span>
                          </span>

                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                            {order.paymentMethod}
                          </span>
                        </div>
                      </div>

                      {/* Items Purchased in this order */}
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-3">
                              {item.book?.image && (
                                <img
                                  src={item.book.image}
                                  alt={item.book.title}
                                  className="w-10 h-14 object-cover rounded-md border border-slate-200 dark:border-slate-800"
                                />
                              )}
                              <div>
                                <h4 className="font-bold text-slate-900 dark:text-white line-clamp-1">
                                  {item.book?.title}
                                </h4>
                                <p className="text-slate-500 text-[11px]">
                                  Format:{" "}
                                  <span className="font-semibold text-slate-700 dark:text-slate-300">
                                    {item.copyType}
                                  </span>{" "}
                                  • Qty: {item.quantity}
                                </p>
                              </div>
                            </div>
                            <span className="font-bold text-slate-900 dark:text-white">
                              TK {item.price * item.quantity}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Order Footer & Actions */}
                      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                        <div className="text-slate-500">
                          {order.trackingCode && (
                            <span>
                              Tracking: <strong className="text-slate-700 dark:text-slate-300">{order.trackingCode}</strong> ({order.courierPartner})
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-auto">
                          <span className="font-bold text-slate-900 dark:text-white text-sm">
                            Total: <strong className="text-sky-600 dark:text-sky-400">TK {order.totalAmount}</strong>
                          </span>

                          <button
                            type="button"
                            onClick={() => setSelectedInvoiceOrder(order)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
                          >
                            <Receipt className="w-3.5 h-3.5 text-sky-500" />
                            <span>View Receipt</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          ) : (
            /* Course Enrollments List */
            <div className="space-y-4">
              {filteredCourses.length === 0 ? (
                <div className="p-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 space-y-3">
                  <div className="w-12 h-12 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
                    No course enrollments found
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Enroll in our top-rated academic and admission courses to start learning.
                  </p>
                  <Link
                    to="/courses"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors"
                  >
                    Browse Courses
                  </Link>
                </div>
              ) : (
                filteredCourses.map((course) => (
                  <div
                    key={course.id}
                    className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs hover:shadow-md transition-shadow flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-24 h-16 object-cover rounded-xl border border-slate-200 dark:border-slate-800 shrink-0"
                      />
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300 border border-emerald-200/60 dark:border-emerald-800/60">
                            Enrolled
                          </span>
                          <span className="text-xs text-slate-400">
                            Enrolled on {course.enrolledAt}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          Instructor: {course.instructor} • Fee Paid:{" "}
                          <strong className="text-slate-800 dark:text-slate-200">
                            TK {course.pricePaid}
                          </strong>{" "}
                          ({course.paymentMethod})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
                      <Link
                        to={`/courses/enrolled/${course.courseId}`}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white shadow-2xs transition-colors cursor-pointer"
                      >
                        <span>Go to Classroom</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Invoice Receipt Modal */}
      <OrderInvoiceModal
        isOpen={!!selectedInvoiceOrder}
        order={selectedInvoiceOrder}
        onClose={() => setSelectedInvoiceOrder(null)}
      />
    </div>
    </div>
  );
}

