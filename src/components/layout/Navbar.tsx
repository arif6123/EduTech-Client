import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Link, NavLink, useNavigate } from "react-router";
import {
  Coins,
  Search,
  ChevronDown,
  BookOpen,
  CalendarCheck,
  Sparkles,
  MessageSquare,
  FolderArchive,
  Newspaper,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  authApi,
  useLogoutMutation,
  useUserInfoQuery,
} from "@/redux/features/auth/auth.api";
import Notifications from "../Notifications";
import { ModeToggle } from "./ModeToggler";
import ProfileSidebar from "./ProfileSideBar";
import NavbarSearchModal from "./NavbarSearchModal";
import { useGetMyWalletQuery } from "@/redux/features/credit/credit.api";
import DailyRewardToast from "@/components/credits/DailyRewardToast";

// Rich "More" dropdown items matching design mockup
const MORE_NAV_ITEMS = [
  {
    title: "Books",
    desc: "Access our digital library resources",
    href: "/books",
    icon: BookOpen,
    cardBg:
      "bg-purple-50/70 hover:bg-purple-100/80 dark:bg-purple-950/30 dark:hover:bg-purple-950/50 border border-purple-100 dark:border-purple-900/40",
    iconColor: "text-purple-600 dark:text-purple-400",
  },
  {
    title: "Scheduled Exams",
    desc: "Join live and upcoming competitions",
    href: "/exams",
    icon: CalendarCheck,
    cardBg:
      "bg-rose-50/70 hover:bg-rose-100/80 dark:bg-rose-950/30 dark:hover:bg-rose-950/50 border border-rose-100 dark:border-rose-900/40",
    iconColor: "text-rose-600 dark:text-rose-400",
  },
  {
    title: "AI Exam",
    desc: "Create personalized AI practice exams",
    href: "/exams/ai-practice",
    icon: Sparkles,
    cardBg:
      "bg-cyan-50/70 hover:bg-cyan-100/80 dark:bg-cyan-950/30 dark:hover:bg-cyan-950/50 border border-cyan-100 dark:border-cyan-900/40",
    iconColor: "text-cyan-600 dark:text-cyan-400",
  },
  {
    title: "Forum",
    desc: "Join discussions and connect with...",
    href: "/forum",
    icon: MessageSquare,
    cardBg:
      "bg-amber-50/70 hover:bg-amber-100/80 dark:bg-amber-950/30 dark:hover:bg-amber-950/50 border border-amber-100 dark:border-amber-900/40",
    iconColor: "text-amber-600 dark:text-amber-400",
  },
  {
    title: "Resources",
    desc: "Learning materials and study guides",
    href: "/resources",
    icon: FolderArchive,
    cardBg:
      "bg-indigo-50/70 hover:bg-indigo-100/80 dark:bg-indigo-950/30 dark:hover:bg-indigo-950/50 border border-indigo-100 dark:border-indigo-900/40",
    iconColor: "text-indigo-600 dark:text-indigo-400",
  },
  {
    title: "Blogs",
    desc: "Articles and insights from education...",
    href: "/blogs",
    icon: Newspaper,
    cardBg:
      "bg-pink-50/70 hover:bg-pink-100/80 dark:bg-pink-950/30 dark:hover:bg-pink-950/50 border border-pink-100 dark:border-pink-900/40",
    iconColor: "text-pink-600 dark:text-pink-400",
  },
];

// Fallback flat links for mobile drawer
const MOBILE_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/books", label: "Books" },
  { href: "/exams", label: "Scheduled Exams" },
  { href: "/exams/ai-practice", label: "AI Exam" },
  { href: "/forum", label: "Forum" },
  { href: "/resources", label: "Resources" },
  { href: "/blogs", label: "Blogs" },
  { href: "/credits", label: "Credits" },
  { href: "/#about", label: "About" },
];

export default function Navbar() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isDailyRewardModalOpen, setIsDailyRewardModalOpen] = useState(false);

  const dispatch = useDispatch();
  const [logout] = useLogoutMutation();
  const { data } = useUserInfoQuery(undefined);
  const userInfo = data?.data?.user;
  const email = userInfo?.email;
  const userName = userInfo?.name;
  const avatarLetter = userName?.charAt(0).toUpperCase() || "U";

  // Auto-fetch user's wallet & daily login reward if logged in
  const { data: walletResponse } = useGetMyWalletQuery(undefined, {
    skip: !email,
  });
  const walletData = walletResponse?.data;

  // Auto-detect daily login reward and trigger celebratory popup once per day
  useEffect(() => {
    if (walletData?.dailyReward?.awarded) {
      const claimTimestamp =
        walletData.lastDailyClaimAt || new Date().toISOString().slice(0, 10);
      const storageKey = `edutech_daily_reward_seen_${claimTimestamp}`;
      const alreadySeen = sessionStorage.getItem(storageKey);

      if (!alreadySeen) {
        setIsDailyRewardModalOpen(true);
      }
    }
  }, [walletData]);

  const handleCloseDailyReward = () => {
    if (walletData) {
      const claimTimestamp =
        walletData.lastDailyClaimAt || new Date().toISOString().slice(0, 10);
      sessionStorage.setItem(`edutech_daily_reward_seen_${claimTimestamp}`, "true");
    }
    setIsDailyRewardModalOpen(false);
  };

  // Global Ctrl+K / Cmd+K keyboard shortcut to open search modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Clear authentication state after logout
  const handleLogout = async () => {
    try {
      await logout(undefined).unwrap();
      dispatch(authApi.util.resetApiState());
      setIsSidebarOpen(false);
      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // Restrained elevation after scrolling
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 mx-auto h-16 w-full border-b bg-white/95 backdrop-blur-md transition-all duration-300 dark:bg-slate-950/95 md:h-20 ${
          isScrolled
            ? "border-slate-200 shadow-md dark:border-slate-800"
            : "border-slate-200/60 dark:border-slate-800/60"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1256px] items-center justify-between gap-2 px-3 sm:px-4 md:h-20 md:gap-4 md:px-6">
          {/* Brand & Search Bar Left Section */}
          <div className="flex min-w-0 items-center gap-2 sm:gap-3 md:flex-1 md:gap-5">
            {/* Mobile menu trigger */}
            <Popover open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label="Toggle navigation menu"
                  className="group ml-0 h-9 w-9 shrink-0 cursor-pointer border sm:h-10 sm:w-10 xl:hidden"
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
                    aria-hidden="true"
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

              <PopoverContent
                align="start"
                sideOffset={10}
                className="max-h-[calc(100svh-5rem)] w-[calc(100vw-1.5rem)] max-w-80 overflow-y-auto border p-2 xl:hidden"
              >
                <nav aria-label="Mobile navigation">
                  <ul className="flex flex-col gap-1">
                    {MOBILE_NAV_LINKS.map((link) => (
                      <li key={link.href}>
                        <NavLink
                          to={link.href}
                          end={link.href === "/"}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className={({ isActive }) =>
                            `flex w-full items-center rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                              isActive
                                ? "bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400"
                                : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                            }`
                          }
                        >
                          {link.label}
                        </NavLink>
                      </li>
                    ))}
                  </ul>
                </nav>
              </PopoverContent>
            </Popover>

            {/* Brand Logo */}
            <Link
              to="/"
              aria-label="EduTech home"
              className="shrink-0 text-xl font-extrabold tracking-tight text-sky-500 transition-colors hover:text-sky-600 sm:text-2xl md:text-3xl"
            >
              EduTech
            </Link>

            {/* Larger Interactive Search Trigger Pill with Rightward Offset */}
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="group hidden h-10 w-44 shrink-0 cursor-pointer items-center justify-between gap-2.5 rounded-full border border-slate-200 bg-slate-50/90 py-1.5 pl-3.5 pr-1.5 text-xs text-slate-400 shadow-2xs transition-all hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700 md:flex lg:w-56 xl:w-64"
              title="Search courses, books, exams (Ctrl+K)"
            >
              <span className="text-xs sm:text-sm text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300">
                Search...
              </span>
              <div className="flex items-center gap-1.5">
                <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-500 dark:border-slate-700 dark:bg-slate-800 lg:inline">
                  Ctrl+K
                </kbd>
                <span className="w-7 h-7 rounded-full bg-sky-500 text-white flex items-center justify-center shrink-0 shadow-2xs group-hover:bg-sky-600 transition-colors">
                  <Search className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          </div>

          {/* Right Group: Navigation Links Aligned to the Right + User Profile / Wallet */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2 md:gap-4 xl:gap-6">
            {/* Desktop Navigation Links */}
            <nav className="hidden xl:flex items-center gap-1">
              <NavLink
                to="/courses"
                className={({ isActive }) =>
                  `px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors ${
                    isActive
                      ? "text-sky-600 dark:text-sky-400 font-bold"
                      : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                  }`
                }
              >
                Courses
              </NavLink>

              {/* Rich "More" Mega Dropdown */}
              <Popover open={isMoreMenuOpen} onOpenChange={setIsMoreMenuOpen}>
                <PopoverTrigger asChild>
                  <button
                    type="button"
                    className={`flex items-center gap-1 px-3.5 py-2 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                      isMoreMenuOpen
                        ? "text-sky-600 dark:text-sky-400 bg-sky-50/80 dark:bg-sky-950/50"
                        : "text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white"
                    }`}
                  >
                    <span>More</span>
                    <ChevronDown
                      className={`w-4 h-4 text-sky-500 transition-transform duration-200 ${
                        isMoreMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </PopoverTrigger>

                <PopoverContent
                  align="end"
                  sideOffset={10}
                  className="w-[580px] max-w-[95vw] p-3.5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 shadow-xl"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {MORE_NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          to={item.href}
                          onClick={() => setIsMoreMenuOpen(false)}
                          className={`flex items-start gap-3 p-3 rounded-xl transition-all ${item.cardBg} group cursor-pointer`}
                        >
                          <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${item.iconColor}`} />
                          <div className="min-w-0">
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white leading-tight">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </PopoverContent>
              </Popover>

              <NavLink
                to="/#about"
                className="px-3.5 py-2 text-sm font-semibold rounded-lg text-slate-600 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white transition-colors"
              >
                About
              </NavLink>
            </nav>

            {/* Right Section: Wallet, Profile & Actions */}
            <div className="flex shrink-0 items-center justify-end gap-2">
              {/* Compact search action for phones */}
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search courses, books, and exams"
                className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-sky-300 hover:bg-sky-50 hover:text-sky-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-800 dark:hover:bg-sky-950 dark:hover:text-sky-400 md:hidden"
              >
                <Search className="h-4 w-4" />
              </button>

              {/* Credit Wallet Button */}
              <Link
                to="/wallet"
                title="View Credit Balance & Wallet"
                className="group hidden h-10 items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 text-sky-700 shadow-2xs transition-colors hover:bg-sky-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900/60 sm:flex sm:px-3"
              >
                <Coins className="h-4 w-4 text-sky-500 transition-transform group-hover:scale-110" />
                <span className="text-xs font-bold text-sky-600 dark:text-sky-400">
                  {walletData?.balance ?? 0}
                </span>
                <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:inline">
                  Credits
                </span>
              </Link>

              {email ? (
                <div className="flex items-center justify-end gap-2">
                  <Notifications />
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(true)}
                    aria-label={`Open profile for ${userName || "user"}`}
                    className="flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-1 text-slate-700 transition-colors hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/30 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 sm:h-10 sm:px-1.5"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-500 text-xs font-bold text-white sm:h-8 sm:w-8 sm:text-sm">
                      {avatarLetter}
                    </span>
                    <span className="hidden max-w-28 truncate pr-1 text-sm font-semibold 2xl:block">
                      {userName}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Button asChild className="h-9 px-3 text-xs font-semibold sm:h-10 sm:px-5 sm:text-sm">
                    <Link to="/login">Login</Link>
                  </Button>
                  <ModeToggle className="h-9 w-9 sm:h-10 sm:w-10" />
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Profile Sidebar */}
      <ProfileSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onLogout={handleLogout}
      />

      {/* Global Command Search Modal */}
      <NavbarSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
      />

      {/* Auto Daily 2 Free Credits Reward Toast (LeetCode-style top notification) */}
      <DailyRewardToast
        isOpen={isDailyRewardModalOpen}
        onClose={handleCloseDailyReward}
        credits={walletData?.dailyReward?.credits ?? 2}
      />
    </>
  );
}
