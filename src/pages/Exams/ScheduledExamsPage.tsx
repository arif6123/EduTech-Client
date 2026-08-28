import { useState, useMemo, useEffect } from "react";
import { useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  ChevronDown,
  Clock,
  XCircle,
  Play,
  ArrowRight,
  RotateCcw,
  Calendar,
  Trophy,
  Search,
  Loader2,
  CheckCircle2,
} from "lucide-react";
import ExamLeaderboard from "./ExamLeaderboard";
import PublicPageBanner from "@/components/layout/PublicPageBanner";
import { Checkbox } from "@/components/ui/checkbox";
import AppPagination from "@/components/ui/app-pagination";
import { useGetScheduledExamsQuery } from "@/redux/features/exam/exam.api";
import type { IGetScheduledExamsArgs } from "@/redux/features/exam/exam.types";

const EXAM_VIEWS = [
  { id: "scheduled", label: "Scheduled Exams", icon: Calendar },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
] as const;

type ExamView = (typeof EXAM_VIEWS)[number]["id"];

export interface IScheduledExamDisplay {
  id: string;
  title: string;
  subject: string;
  classLevel: string;
  type: "Mcq" | "Mixed";
  durationMinutes: number;
  status: "Ended" | "Anytime" | "Ongoing" | "Upcoming";
  startTime?: string;
  endTime?: string;
  progressPercent?: number;
  totalQuestions?: number;
  totalRegistrations?: number;
}

const FALLBACK_EXAMS_DATA: IScheduledExamDisplay[] = [
  {
    id: "ex-1",
    title: "Class 8 Eid Salami Test",
    subject: "Information and Communication Technology",
    classLevel: "Class 8",
    type: "Mcq",
    durationMinutes: 12,
    status: "Ended",
    startTime: "06 Jun, 3:00pm",
    endTime: "06 Jun, 10:59pm",
    progressPercent: 100,
    totalQuestions: 20,
  },
  {
    id: "ex-2",
    title: "Class 9-10 Eid Salami Test",
    subject: "Physics",
    classLevel: "Class 9-10",
    type: "Mcq",
    durationMinutes: 12,
    status: "Ended",
    startTime: "06 Jun, 3:00pm",
    endTime: "06 Jun, 10:59pm",
    progressPercent: 100,
    totalQuestions: 20,
  },
  {
    id: "ex-3",
    title: "Ch 01: Exam-01 (HSC)",
    subject: "Physics",
    classLevel: "Class 11-12",
    type: "Mcq",
    durationMinutes: 20,
    status: "Anytime",
    totalQuestions: 20,
  },
  {
    id: "ex-4",
    title: "Chapter 06: Exam-05",
    subject: "Chemistry",
    classLevel: "Class 9-10",
    type: "Mcq",
    durationMinutes: 10,
    status: "Anytime",
    totalQuestions: 15,
  },
  {
    id: "ex-5",
    title: "Chapter 04: Exam-03",
    subject: "Higher Mathematics",
    classLevel: "Class 11-12",
    type: "Mixed",
    durationMinutes: 10,
    status: "Anytime",
    totalQuestions: 15,
  },
  {
    id: "ex-6",
    title: "Chapter 5: Exam 4",
    subject: "Biology",
    classLevel: "Class 9-10",
    type: "Mcq",
    durationMinutes: 10,
    status: "Anytime",
    totalQuestions: 20,
  },
  {
    id: "ex-7",
    title: "ICT: World and Bangladesh Perspective (Class: 11-12)",
    subject: "Information and Communication Technology",
    classLevel: "Class 11-12",
    type: "Mcq",
    durationMinutes: 15,
    status: "Ongoing",
    startTime: "07 Jun, 10:00am",
    endTime: "07 Jun, 11:59pm",
    progressPercent: 45,
    totalQuestions: 25,
  },
  {
    id: "ex-8",
    title: "Chapter 3: Exam 4",
    subject: "Physics",
    classLevel: "Class 8",
    type: "Mcq",
    durationMinutes: 15,
    status: "Anytime",
    totalQuestions: 20,
  },
];

const DEFAULT_FILTER_SUBJECTS = [
  "Information and Communication Technology",
  "Physics",
  "Chemistry",
  "Higher Mathematics",
  "Biology",
];

const DEFAULT_FILTER_CLASSES = [
  "Class 11-12",
  "Class 9-10",
  "Class 8",
];

const STATUS_OPTIONS = [
  { id: "all", label: "All Statuses" },
  { id: "live", label: "Live / Ongoing" },
  { id: "upcoming", label: "Upcoming" },
  { id: "anytime", label: "Anytime Access" },
  { id: "ended", label: "Ended" },
] as const;

export default function ScheduledExamsPage() {
  const navigate = useNavigate();
  const [activeView, setActiveView] = useState<ExamView>("scheduled");

  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<string>("createdAt_desc");

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9;

  // Filter section collapse states
  const [isStatusOpen, setIsStatusOpen] = useState(true);
  const [isSubjectOpen, setIsSubjectOpen] = useState(true);
  const [isClassOpen, setIsClassOpen] = useState(true);

  // Debounce search input
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Translate sort option to sortBy and sortOrder
  const { sortBy, sortOrder } = useMemo(() => {
    const [by, order] = sortOption.split("_");
    return {
      sortBy: by || "createdAt",
      sortOrder: (order as "asc" | "desc") || "desc",
    };
  }, [sortOption]);

  // Construct API Query Args
  const queryArgs: IGetScheduledExamsArgs = useMemo(() => {
    const args: IGetScheduledExamsArgs = {
      page: currentPage,
      limit: itemsPerPage,
      sortBy,
      sortOrder,
    };

    if (debouncedSearch.trim()) {
      args.searchTerm = debouncedSearch.trim();
    }

    if (selectedStatus && selectedStatus !== "all") {
      args.status = selectedStatus;
    }

    if (selectedSubjects.length > 0) {
      args.subject = selectedSubjects.join(",");
    }

    if (selectedClasses.length > 0) {
      args.classLevel = selectedClasses.join(",");
    }

    return args;
  }, [
    currentPage,
    itemsPerPage,
    debouncedSearch,
    selectedStatus,
    selectedSubjects,
    selectedClasses,
    sortBy,
    sortOrder,
  ]);

  // Fetch real data from backend API
  const {
    data: apiResponse,
    isLoading,
    isFetching,
  } = useGetScheduledExamsQuery(queryArgs);

  const toggleFilter = (
    setList: React.Dispatch<React.SetStateAction<string[]>>,
    item: string
  ) => {
    setList((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item]
    );
    setCurrentPage(1);
  };

  const handleStatusChange = (statusId: string) => {
    setSelectedStatus(statusId);
    setCurrentPage(1);
  };

  const clearAllFilters = () => {
    setSelectedSubjects([]);
    setSelectedClasses([]);
    setSelectedStatus("all");
    setSearchQuery("");
    setDebouncedSearch("");
    setSortOption("createdAt_desc");
    setCurrentPage(1);
  };

  const hasActiveFilters =
    selectedSubjects.length > 0 ||
    selectedClasses.length > 0 ||
    selectedStatus !== "all" ||
    Boolean(searchQuery.trim());

  // Dynamically extract distinct subjects and classes
  const dynamicSubjects = useMemo(() => {
    const set = new Set(DEFAULT_FILTER_SUBJECTS);
    if (apiResponse?.data) {
      apiResponse.data.forEach((e) => {
        if (e.subject) set.add(e.subject);
      });
    }
    return Array.from(set);
  }, [apiResponse]);

  const dynamicClasses = useMemo(() => {
    const set = new Set(DEFAULT_FILTER_CLASSES);
    if (apiResponse?.data) {
      apiResponse.data.forEach((e) => {
        if (e.classLevel) {
          const cls =
            typeof e.classLevel === "number"
              ? `Class ${e.classLevel}`
              : String(e.classLevel);
          set.add(cls);
        }
      });
    }
    return Array.from(set);
  }, [apiResponse]);

  // Map server exams with fallback for initial offline development
  const exams: IScheduledExamDisplay[] = useMemo(() => {
    if (apiResponse?.data && apiResponse.data.length > 0) {
      return apiResponse.data.map((item) => {
        let normalizedStatus: "Ended" | "Anytime" | "Ongoing" | "Upcoming" = "Anytime";
        const rawStatus = (item.status || "").toLowerCase();

        if (rawStatus.includes("ongoing") || rawStatus.includes("live")) {
          normalizedStatus = "Ongoing";
        } else if (rawStatus.includes("ended") || rawStatus.includes("completed")) {
          normalizedStatus = "Ended";
        } else if (rawStatus.includes("upcoming") || rawStatus.includes("scheduled")) {
          normalizedStatus = "Upcoming";
        } else {
          normalizedStatus = "Anytime";
        }

        const startFormatted = item.startTime
          ? new Date(item.startTime).toLocaleString([], {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : undefined;

        const endFormatted = item.endTime
          ? new Date(item.endTime).toLocaleString([], {
              month: "short",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })
          : undefined;

        return {
          id: item.id,
          title: item.title,
          subject: item.subject,
          classLevel:
            typeof item.classLevel === "number"
              ? `Class ${item.classLevel}`
              : String(item.classLevel || "Class 11-12"),
          type: (item.type || "Mcq") as "Mcq" | "Mixed",
          durationMinutes: item.durationMinutes,
          status: normalizedStatus,
          startTime: startFormatted,
          endTime: endFormatted,
          progressPercent: item.progressPercent,
          totalQuestions: item.totalQuestions,
          totalRegistrations: item.totalRegistrations,
        };
      });
    }

    // Fallback if no server records and no active filters
    if (!hasActiveFilters && (!apiResponse?.data || apiResponse.data.length === 0)) {
      return FALLBACK_EXAMS_DATA;
    }

    return [];
  }, [apiResponse, hasActiveFilters]);

  // Total pages and items from meta
  const totalItems = apiResponse?.meta?.total ?? exams.length;
  const totalPages = apiResponse?.meta?.totalPage ?? Math.max(1, Math.ceil(totalItems / itemsPerPage));

  return (
    <div>
      {/* Full-width Top Blue Banner */}
      <PublicPageBanner title="Discover Exams" />

      <div className="py-6 max-w-[1256px] mx-auto px-4 md:px-6 space-y-6">
        {/* Scheduled exams and leaderboard switch */}
        <div className="flex border-b border-slate-200 pb-3 dark:border-slate-800">
          <div className="flex max-w-full items-center gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1 dark:bg-slate-800/80">
            {EXAM_VIEWS.map((view) => {
              const isActive = activeView === view.id;
              const Icon = view.icon;

              return (
                <button
                  key={view.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setActiveView(view.id)}
                  className={`relative shrink-0 cursor-pointer select-none rounded-lg px-3.5 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500/40 ${
                    isActive
                      ? "text-sky-600 dark:text-sky-400"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeScheduledExamViewPill"
                      className="absolute inset-0 rounded-lg border border-slate-200/60 bg-white shadow-2xs dark:border-slate-700/60 dark:bg-slate-900"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-1.5">
                    <Icon className="h-3.5 w-3.5" />
                    <span>{view.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {activeView === "scheduled" ? (
            <motion.div
              key="scheduled-exams-view"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              {/* Main Grid: Left Filter Sidebar + Right Cards Area */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Left Filter Sidebar (3 cols) */}
                <aside className="lg:col-span-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-2xs space-y-5">
                  {/* Header */}
                  <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      Filter
                    </h2>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline cursor-pointer"
                      >
                        Clear All
                      </button>
                    )}
                  </div>

                  {/* Polished Quick Search */}
                  <div className="relative">
                    <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search exam name or subject..."
                      className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-500 focus:bg-white dark:focus:bg-slate-900 transition-colors shadow-2xs"
                    />
                  </div>

                  {/* 1. Exam Status Filter */}
                  <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setIsStatusOpen(!isStatusOpen)}
                      className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
                    >
                      <span>Exam Status</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isStatusOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isStatusOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-1.5 pt-1.5">
                            {STATUS_OPTIONS.map((opt) => {
                              const isSelected = selectedStatus === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => handleStatusChange(opt.id)}
                                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer text-left ${
                                    isSelected
                                      ? "bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 font-bold"
                                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800"
                                  }`}
                                >
                                  <span>{opt.label}</span>
                                  {isSelected && (
                                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-500" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* 2. Subject Filter */}
                  <div className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setIsSubjectOpen(!isSubjectOpen)}
                      className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
                    >
                      <span>Subject</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isSubjectOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isSubjectOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2.5 pt-1.5 pl-1 max-h-56 overflow-y-auto">
                            {dynamicSubjects.map((sub) => {
                              const isChecked = selectedSubjects.includes(sub);
                              return (
                                <label
                                  key={sub}
                                  className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                                >
                                  <Checkbox
                                    checked={isChecked}
                                    onCheckedChange={() =>
                                      toggleFilter(setSelectedSubjects, sub)
                                    }
                                    className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                                  />
                                  <span className="leading-tight text-xs">{sub}</span>
                                </label>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* 3. Class Filter */}
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => setIsClassOpen(!isClassOpen)}
                      className="w-full flex items-center justify-between text-sm font-semibold text-slate-900 dark:text-white cursor-pointer select-none"
                    >
                      <span>Class</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                          isClassOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isClassOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="space-y-2.5 pt-1.5 pl-1 max-h-48 overflow-y-auto">
                            {dynamicClasses.map((cls) => {
                              const isChecked = selectedClasses.includes(cls);
                              return (
                                <label
                                  key={cls}
                                  className="flex items-center gap-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white cursor-pointer select-none transition-colors"
                                >
                                  <Checkbox
                                    checked={isChecked}
                                    onCheckedChange={() =>
                                      toggleFilter(setSelectedClasses, cls)
                                    }
                                    className="border-slate-300 data-[state=checked]:border-sky-500 data-[state=checked]:bg-sky-500 data-[state=checked]:text-white dark:border-slate-600"
                                  />
                                  <span className="leading-none text-xs">{cls}</span>
                                </label>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </aside>

                {/* Right Content Area (9 cols) */}
                <main className="lg:col-span-9 space-y-4">
                  {/* Top Bar: Counter, Refresh Indicator & Sorter */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                        Showing {exams.length} of {totalItems} exams
                      </span>
                      {isFetching && (
                        <Loader2 className="w-3.5 h-3.5 text-sky-500 animate-spin" />
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-xs text-slate-400 font-medium">Sort by:</span>
                      <select
                        value={sortOption}
                        onChange={(e) => {
                          setSortOption(e.target.value);
                          setCurrentPage(1);
                        }}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 outline-none cursor-pointer"
                      >
                        <option value="createdAt_desc">Release Date (newest first)</option>
                        <option value="startTime_asc">Schedule (earliest first)</option>
                        <option value="title_asc">Exam Title (A-Z)</option>
                        <option value="durationMinutes_asc">Duration (Short to Long)</option>
                        <option value="durationMinutes_desc">Duration (Long to Short)</option>
                      </select>
                    </div>
                  </div>

                  {/* Loading Skeleton */}
                  {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {Array.from({ length: 6 }).map((_, i) => (
                        <div
                          key={i}
                          className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-2xs space-y-4 animate-pulse"
                        >
                          <div className="flex justify-between items-start">
                            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-md w-3/4" />
                            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-full w-16" />
                          </div>
                          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-1/3" />
                          <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-md w-1/2" />
                          <div className="h-8 bg-slate-100 dark:bg-slate-800 rounded-xl w-full" />
                        </div>
                      ))}
                    </div>
                  ) : exams.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      <AnimatePresence mode="popLayout">
                        {exams.map((exam) => {
                          const isEnded = exam.status === "Ended";
                          const isOngoing = exam.status === "Ongoing";
                          const isUpcoming = exam.status === "Upcoming";

                          return (
                            <motion.div
                              key={exam.id}
                              layout
                              initial={{ opacity: 0, scale: 0.96 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.96 }}
                              transition={{ duration: 0.2 }}
                              onClick={() => navigate(`/exams/${exam.id}`)}
                              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-2xs hover:shadow-md hover:border-sky-300 dark:hover:border-sky-700/60 transition-all flex flex-col justify-between gap-4 group cursor-pointer"
                            >
                              <div className="space-y-3">
                                {/* Top Row: Title + Status Pill */}
                                <div className="flex items-start justify-between gap-2">
                                  <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 leading-snug grow group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
                                    {exam.title}
                                  </h3>

                                  {/* Status Badge */}
                                  {isEnded ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-600 border border-rose-200 dark:bg-rose-950/50 dark:border-rose-900/60 shrink-0">
                                      <XCircle className="w-3 h-3" />
                                      <span>Ended</span>
                                    </span>
                                  ) : isOngoing ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-sky-50 text-sky-600 border border-sky-200 dark:bg-sky-950/50 dark:border-sky-900/60 shrink-0">
                                      <Play className="w-3 h-3 fill-sky-600" />
                                      <span>Ongoing</span>
                                    </span>
                                  ) : isUpcoming ? (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-amber-50 text-amber-600 border border-amber-200 dark:bg-amber-950/50 dark:border-amber-900/60 shrink-0">
                                      <Calendar className="w-3 h-3" />
                                      <span>Upcoming</span>
                                    </span>
                                  ) : (
                                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600 border border-emerald-200 dark:bg-emerald-950/50 dark:border-emerald-900/60 shrink-0">
                                      <Clock className="w-3 h-3" />
                                      <span>Anytime</span>
                                    </span>
                                  )}
                                </div>

                                {/* Class & Subject Badges */}
                                <div className="flex flex-wrap items-center gap-1.5">
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/60">
                                    {exam.classLevel}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                                    {exam.type}
                                  </span>
                                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate block max-w-[180px]">
                                    {exam.subject}
                                  </span>
                                </div>

                                {/* Duration & Question Count */}
                                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 pt-1">
                                  <div className="flex items-center gap-1.5">
                                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                                    <span>{exam.durationMinutes} mins</span>
                                  </div>
                                  {exam.totalQuestions && (
                                    <span className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                                      {exam.totalQuestions} Questions
                                    </span>
                                  )}
                                </div>

                                {/* Schedule Timeline Bar */}
                                <div className="pt-2">
                                  {exam.startTime && exam.endTime ? (
                                    <div className="space-y-1">
                                      <div className="flex justify-between text-[10px] text-slate-400">
                                        <span>{exam.startTime}</span>
                                        <span>{exam.endTime}</span>
                                      </div>
                                      <div className="w-full h-1 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                                        <div
                                          className={`h-full ${
                                            isEnded
                                              ? "bg-rose-500"
                                              : isUpcoming
                                              ? "bg-amber-500"
                                              : "bg-sky-500"
                                          }`}
                                          style={{
                                            width: `${exam.progressPercent || (isEnded ? 100 : isUpcoming ? 0 : 50)}%`,
                                          }}
                                        />
                                      </div>
                                    </div>
                                  ) : (
                                    <div className="space-y-1 text-center">
                                      <span className="text-[10px] text-slate-400 block">
                                        Unlimited Access Period
                                      </span>
                                      <div className="w-full h-0.5 bg-slate-100 dark:bg-slate-800 rounded-full" />
                                    </div>
                                  )}
                                </div>
                              </div>

                              {/* Bottom Action Button */}
                              <div className="pt-2">
                                {isEnded ? (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigate(`/exams/${exam.id}`);
                                    }}
                                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-400 transition-colors cursor-pointer"
                                  >
                                    View Details (Ended)
                                  </button>
                                ) : isUpcoming ? (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigate(`/exams/${exam.id}`);
                                    }}
                                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-amber-50 hover:bg-amber-100 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:bg-amber-900/60 border border-amber-200 dark:border-amber-800 transition-colors cursor-pointer"
                                  >
                                    View Schedule & Details
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      navigate(`/exams/${exam.id}`);
                                    }}
                                    className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white flex items-center justify-center gap-1.5 shadow-xs shadow-sky-500/15 cursor-pointer transition-colors"
                                  >
                                    <span>Start Exam</span>
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                )}
                              </div>
                            </motion.div>
                          );
                        })}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <div className="py-16 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3 p-6">
                      <p className="text-xs text-slate-500">
                        No exams found matching your selected filters.
                      </p>
                      <button
                        type="button"
                        onClick={clearAllFilters}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Reset Filters</span>
                      </button>
                    </div>
                  )}

                  {/* Standardized Pagination */}
                  {totalPages > 1 && (
                    <div className="pt-4">
                      <AppPagination
                        currentPage={currentPage}
                        totalPages={totalPages}
                        onPageChange={(page) => setCurrentPage(page)}
                        ariaLabel="Scheduled exams pagination"
                      />
                    </div>
                  )}
                </main>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="scheduled-leaderboard-view"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18 }}
            >
              <ExamLeaderboard />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
