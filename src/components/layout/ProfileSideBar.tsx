import { NavLink } from "react-router"
import { Button } from "@/components/ui/button"
import { useUserInfoQuery } from "@/redux/features/auth/auth.api"
import {
  LayoutDashboard,
  ShoppingCart,
  User,
  BookOpen,
  FileText,
  Trophy,
  Calendar,
  ListOrdered,
  Settings,
  LogOut,
  Coins,
  X,
} from "lucide-react"
import { ModeToggle } from "./ModeToggler"
import { useEffect } from "react"

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
  onLogout: () => void
  user?: {
    name: string
    email: string
  }
}

export default function ProfileSidebar({
  isOpen,
  onClose,
  onLogout,
}: SidebarProps) {
  const { data } = useUserInfoQuery(undefined)
  const user = data?.data?.user
  const userRole = data?.data?.user?.role

  // Prevent background scroll when sidebar is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isOpen])

  const navigation = [
    { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
    { label: "Cart", href: "/cart", icon: ShoppingCart },
    { label: "My Profile", href: "/profile", icon: User },
    { label: "Enrolled Courses", href: "/courses/enrolled", icon: BookOpen },
    { label: "Purchased E-Books", href: "/books/purchased", icon: BookOpen },
    { label: "Saved Resources", href: "/resources/saved", icon: FileText },
    { label: "Participated Exams", href: "/exams/perticipated", icon: Trophy },
    { label: "Calendar", href: "/calendar", icon: Calendar },
    { label: "Order History", href: "/orders", icon: ListOrdered },
    { label: "Credit & Wallet", href: "/wallet", icon: Coins },
    { label: "Admin Panel", href: "/admin", icon: Settings },
  ]

  return (
    <>
      {/* Backdrop overlay covering the entire viewport including sticky header (z-[60] > navbar z-50) */}
      {isOpen && (
        <div
          onClick={onClose}
className="fixed inset-0 bg-black/40 backdrop-blur-xs z-[60] transition-opacity duration-300"
        />
      )}

      {/* Sidebar drawer placed above the backdrop (z-[70]) */}
      <div
        className={`fixed top-0 right-0 h-full w-80 bg-white dark:bg-black shadow-2xl z-[70] transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full pointer-events-none"
        }`}
      >
        {/* Sidebar header */}
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-lg font-semibold">Profile</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-900 dark:hover:text-white p-1 rounded-md transition-colors cursor-pointer"
            aria-label="Close Profile Sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Sidebar content */}
        <div className="p-4 space-y-4">
          {user && (
            <div className="flex justify-between w-full">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white font-bold">
                  {user.name?.charAt(0)}
                </div>
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-sm text-gray-500">{user.email}</p>
                </div>
              </div>
              <ModeToggle/>
            </div>
          )}

          {/* Navigation */}
          <nav className="space-y-2">
            {navigation.map((item) => {
              if (item.href === "/admin" && userRole !== "ADMIN") return null; // skip admin
              return (
                <NavLink
                  key={item.href}
                  to={item.href}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-3 py-2 rounded-md ${
                      isActive
                        ? "bg-gray-200 text-gray-900 font-medium"
                        : "text-gray-700 dark:text-white/90 hover:bg-gray-100 dark:hover:bg-gray-800"
                    }`
                  }
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          {/* Logout button */}
          <Button
            onClick={() => {
              onLogout()
              onClose()
            }}
            variant="outline"
            className="w-full py-2 px-4 bg-red-500 text-white rounded-md hover:bg-red-600 flex items-center gap-2 justify-start cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </Button>
        </div>
      </div>
    </>
  )
}
