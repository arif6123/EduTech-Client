import App from "@/App";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { role } from "@/constants/role";
import BookDetails from "@/pages/Book/BookDetails";
import Books from "@/pages/Book/Books";
import PurchasedEBooks from "@/pages/Book/PurchasedEBooks";
import Course from "@/pages/Course/Course";
import CourseDetails from "@/pages/Course/CourseDetails";
import Dashboard from "@/pages/Dashboard/Dashboard";
import HomePage from "@/pages/HomePage";
import Login from "@/pages/Login/Login";
import Profile from "@/pages/Profile/Profile";
import Register from "@/pages/Register/Register";
import type { TRole } from "@/type/type";
import { generateRoutes } from "@/utils/generateRoutes";
import { withAuth } from "@/utils/withAuth";
import { createBrowserRouter } from "react-router";
import { adminSidebarItems } from "./adminSidebarItems";
import Cart from "@/pages/Cart/Cart";
import Checkout from "@/pages/Checkout/Checkout";
import OrderSuccess from "@/pages/Checkout/OrderSuccess";
import Blogs from "@/pages/Blogs/Blogs";
import BlogDetails from "@/pages/Blogs/BlogDetails";
import Resources from "@/pages/Resources/Resources";
import SavedResources from "@/pages/Resources/SavedResources";
import ScheduledExamsPage from "@/pages/Exams/ScheduledExamsPage";
import ScheduledExamDetailsPage from "@/pages/Exams/ScheduledExamDetailsPage";
import AIExamPage from "@/pages/Exams/AIExamPage";
import ExamSessionPage from "@/pages/Exams/ExamSessionPage";
import ExamResultPage from "@/pages/Exams/ExamResultPage";
import ParticipatedExams from "@/pages/Exams/ParticipatedExams";
import ExamCalendar from "@/pages/Calendar/ExamCalendar";
import OrderHistory from "@/pages/Order/OrderHistory";
import EnrolledCourse from "@/pages/EnrolledCourse/EnrolledCourse";
import CoursePlayer from "@/pages/CoursePlayer/CoursePlayer";
import CreditStore from "@/pages/Credits/CreditStore";
import StudentWallet from "@/pages/Credits/StudentWallet";
import Forum from "@/pages/Forum/Forum";
import ForumDetails from "@/pages/Forum/ForumDetails";

export const router = createBrowserRouter([
    {
        Component: App,
        path: "/",
        children: [
            {
                Component: HomePage,
                path: "/"
            },
            {
                Component: Course,
                path: "/courses"
            },
            {
                Component: CourseDetails,
                path: "/courses/:id"
            },
            {
                Component: Books,
                path: "/books"
            },
            {
                Component: BookDetails,
                path: "/books/:id"
            },
            {
                Component: Dashboard,
                path: "/dashboard"
            },
            {
                Component: Profile,
                path: "/profile"
            },
            {
                Component: Cart,
                path: "/cart"
            },
            {
                Component: Checkout,
                path: "/checkout"
            },
            {
                Component: OrderSuccess,
                path: "/order-success/:orderId"
            },
            {
                Component: EnrolledCourse,
                path: "/courses/enrolled"
            },
            {
                Component: EnrolledCourse,
                path: "/my-courses"
            },
            {
                Component: PurchasedEBooks,
                path: "/books/purchased"
            },
            {
                Component: SavedResources,
                path: "/resources/saved"
            },
            {
                Component: ParticipatedExams,
                path: "/exams/perticipated"
            },
            {
                Component: ExamCalendar,
                path: "/calendar"
            },
            {
                Component: OrderHistory,
                path: "/orders"
            },
            {
                Component: ScheduledExamsPage,
                path: "/exams"
            },
            {
                Component: ScheduledExamDetailsPage,
                path: "/exams/:id"
            },
            {
                Component: ScheduledExamDetailsPage,
                path: "/exams/details/:id"
            },
            {
                Component: AIExamPage,
                path: "/exams/ai-practice"
            },
            {
                Component: Resources,
                path: "/resources"
            },
            {
                Component: Blogs,
                path: "/blogs"
            },
            {
                Component: BlogDetails,
                path: "/blogs/:id"
            },
            {
                Component: CreditStore,
                path: "/credits"
            },
            {
                Component: StudentWallet,
                path: "/wallet"
            },
            {
                Component: Forum,
                path: "/forum"
            },
            {
                Component: ForumDetails,
                path: "/forum/:id"
            }
        ]
    },
    {
        Component: withAuth(DashboardLayout, role.admin as TRole),
        path: "/admin",
        children: [...generateRoutes(adminSidebarItems)]
    },
    {
        Component: Login,
        path: "/login"
    },
    {
        Component: Register,
        path: "/register"
    },
    {
        Component: CoursePlayer,
        path: "/courses/enrolled/:id"
    },
    {
        Component: ExamSessionPage,
        path: "/exams/session/:id"
    },
    {
        Component: ExamResultPage,
        path: "/exams/result/:id"
    },
])
