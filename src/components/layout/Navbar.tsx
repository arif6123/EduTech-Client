
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { ModeToggle } from "./ModeToggler"
import { useEffect, useState } from "react"
import { Link, NavLink } from "react-router"
import { authApi, useLogoutMutation, useUserInfoQuery } from "@/redux/features/auth/auth.api"
import { useDispatch } from "react-redux"
import ProfileSidebar from "./ProfileSideBar"
import Notifications from "../Notifications"
import { Coins } from "lucide-react"

// Navigation links array to be used in both desktop and mobile menus
const navigationLinks = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/books", label: "Books" },
  { href: "/exams", label: "Exams" },
  { href: "/credits", label: "Credits" },

  { href: "/resources", label: "Resources" },
  { href: "/blogs", label: "Blogs" },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const dispatch = useDispatch()
  const [logout] = useLogoutMutation()
  const {data} = useUserInfoQuery(undefined)
  const userInfo = data?.data?.user;
  const email = userInfo?.email
  const userName = userInfo?.name
  // console.log()

  // logout 
  const handleLogout = async () => {
    await logout(undefined)
    dispatch(authApi.util.resetApiState())
    setIsSidebarOpen(false)
  }

  // navbar scrolling 
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])
  return (
  <>
    <header className={`w-full sticky top-0 z-50 transition-all duration-300 mx-auto border-b bg-white/95 dark:bg-gray-900/95 backdrop-blur-md ${
      isScrolled
      ? "h-20 shadow-md border-slate-200 dark:border-slate-800"
      : "h-20 border-slate-200/60 dark:border-slate-800/60"
    }`}>

      <div className="max-w-[1256px] mx-auto px-4 md:px-6 flex h-20 items-center justify-between gap-4">
        {/*---------- Left side ----------- */}
        <div className="flex items-center gap-2">
          {/* Mobile menu trigger */}
          <Popover>
            <PopoverTrigger asChild>
              <Button
                className="group size-8 md:hidden border ml-2"
                variant="ghost"
                size="icon"
                >
                <svg
                  className="pointer-events-none"
                  width={16}
                  height={16}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                  >
                  <path
                    d="M4 12L20 12"
                    className="origin-center -translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-x-0 group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[315deg]"
                    />
                  <path
                    d="M4 12H20"
                    className="origin-center transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.8)] group-aria-expanded:rotate-45"
                    />
                  <path
                    d="M4 12H20"
                    className="origin-center translate-y-[7px] transition-all duration-300 ease-[cubic-bezier(.5,.85,.25,1.1)] group-aria-expanded:translate-y-0 group-aria-expanded:rotate-[135deg]"
                    />
                </svg>
              </Button>
            </PopoverTrigger>
            <PopoverContent align="start" className="border w-36 p-1 md:hidden">
              <NavigationMenu className="max-w-none *:w-full">
                <NavigationMenuList className="flex-col items-start gap-0 md:gap-2">
                  {navigationLinks.map((link, index) => (
                    <NavigationMenuItem key={index} className="w-full">
                      <NavigationMenuLink asChild
                        className="py-1.5"
                        >
                        <NavLink
                          to={link.href}
                          className={({ isActive }) =>
                            `py-1.5 font-medium transition-colors !text-black ${
                              isActive
                              ? "text-sky-600 border-b-2 border-sky-500"
                              : "text-muted-foreground hover:text-primary"
                            }`
                          }
                          >
                          {link.label}
                        </NavLink>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ))}
                </NavigationMenuList>
              </NavigationMenu>
            </PopoverContent>
          </Popover>
          <div className="text-primary hover:text-primary/90">
          <p className="text-3xl font-bold text-sky-500">EduTech</p>
          </div>

        </div>

        {/* ------------ Middle side ------- */}
        <div className="flex items-center gap-6">
          {/* Navigation menu */}
          <NavigationMenu className="max-md:hidden">
            <NavigationMenuList className="gap-6">
              {navigationLinks.map((link, index) => (
              <NavigationMenuItem key={index}>
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `py-1.5 transition-colors text-[14px] font-medium !text-black dark:!text-white ${
                      isActive
                        ? "text-sky-600 border-b-2 border-sky-500"
                        : "text-muted-foreground hover:text-primary"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

                {/* ---------- Right side ---------  */}
        <div className="flex items-center justify-end gap-3">
          {/* Credit Wallet Button on Navbar */}
          <Link
            to="/wallet"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 dark:bg-sky-950/60 dark:hover:bg-sky-900/60 border border-sky-200 dark:border-sky-800 text-sky-700 dark:text-sky-300 transition-all cursor-pointer shadow-2xs group"
            title="View Credit Balance & Wallet"
          >
            <Coins className="w-4 h-4 text-sky-500 group-hover:scale-110 transition-transform" />
            <span className="text-xs font-bold text-sky-600 dark:text-sky-400">450</span>
            <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 hidden sm:inline">Credits</span>
          </Link>

          {/* profile */}
          {email ? (
            <div className="flex gap-2 justify-end">
            <Notifications/>
            <div onClick={() => setIsSidebarOpen(true)} className="flex items-center gap-2 border py-1 px-2 rounded-md bg-slate-200">
              {/* Circle Avatar with First Letter */}
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-500 text-white font-bold">
                M
              </div>
              {/* Name */}
              <div className="font-semibold text-gray-700">
                {userName}
              </div>
            </div>
          </div>

          ) : (
            <div className="flex gap-4">
            <Button
            asChild
            className="text-sm font-semibold bg-primary hover:bg-primary/90 px-5"
            >
              <Link to="/login">Login</Link>
            </Button>
            <ModeToggle/>
            </div>
          )}
          
        </div>
      </div>

    </header>     

    <ProfileSidebar
      isOpen={isSidebarOpen}
      onClose={() => setIsSidebarOpen(false)}
      onLogout={handleLogout}
    />
</>
  )
}
