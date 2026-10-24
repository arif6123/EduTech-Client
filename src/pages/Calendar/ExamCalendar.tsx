import { useState, useMemo } from "react";
import { Link } from "react-router";
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  ArrowLeft,
  Grid,
  List,
  Clock,
} from "lucide-react";
import { toast } from "sonner";
import ExamEventModal, {
  type ICalendarExamEvent,
} from "./components/ExamEventModal";

// Realistic Mock Registered Exam Schedule for Student
const MOCK_CALENDAR_EVENTS: ICalendarExamEvent[] = [
  {
    id: "evt-1",
    title: "HSC Physics 1st Paper: Mechanics Live Model Test",
    subject: "Physics",
    classLevel: "Class 11-12",
    date: "2026-10-25",
    formattedDate: "Sunday, October 25th, 2026",
    startTime: "5:00 PM",
    endTime: "7:00 PM",
    isLive: true,
    meetingUrl: "https://edutech.app/exam/live/hsc-phy-101",
    totalQuestions: 30,
    durationMinutes: 45,
    registeredStudentsCount: 320,
    syllabus: "অধ্যায় ২: ভেক্টর ও অধ্যায় ৪: নিউটনিয়ান বলবিদ্যা",
    colorScheme: {
      bg: "bg-sky-50 dark:bg-sky-950/40",
      border: "border-sky-200 dark:border-sky-800/60",
      text: "text-sky-800 dark:text-sky-200",
      badge: "bg-sky-500",
    },
  },
  {
    id: "evt-2",
    title: "Organic Chemistry: Hydrocarbons & Reaction Mechanism",
    subject: "Chemistry",
    classLevel: "Class 11-12",
    date: "2026-10-27",
    formattedDate: "Tuesday, October 27th, 2026",
    startTime: "7:30 PM",
    endTime: "9:00 PM",
    isLive: false,
    meetingUrl: "https://edutech.app/exam/live/hsc-chem-204",
    totalQuestions: 25,
    durationMinutes: 35,
    registeredStudentsCount: 245,
    syllabus: "অধ্যায় ২: জৈব রসায়ন (জৈব যৌগের নামকরণ ও হাইড্রোকার্বন)",
    colorScheme: {
      bg: "bg-emerald-50 dark:bg-emerald-950/40",
      border: "border-emerald-200 dark:border-emerald-800/60",
      text: "text-emerald-800 dark:text-emerald-200",
      badge: "bg-emerald-500",
    },
  },
  {
    id: "evt-3",
    title: "Higher Mathematics: Calculus Board Revision Exam",
    subject: "Higher Math",
    classLevel: "Class 11-12",
    date: "2026-10-29",
    formattedDate: "Thursday, October 29th, 2026",
    startTime: "8:00 PM",
    endTime: "9:30 PM",
    isLive: false,
    meetingUrl: "https://edutech.app/exam/live/hsc-math-301",
    totalQuestions: 30,
    durationMinutes: 40,
    registeredStudentsCount: 410,
    syllabus: "অন্তরীকরণ ও যোগজীকরণ বোর্ড প্রশ্ন সমাধান",
    colorScheme: {
      bg: "bg-purple-50 dark:bg-purple-950/40",
      border: "border-purple-200 dark:border-purple-800/60",
      text: "text-purple-800 dark:text-purple-200",
      badge: "bg-purple-500",
    },
  },
  {
    id: "evt-4",
    title: "National Engineering Admission Simulation Model Test",
    subject: "Physics & Math",
    classLevel: "Admission",
    date: "2026-11-04",
    formattedDate: "Wednesday, November 4th, 2026",
    startTime: "10:00 AM",
    endTime: "12:00 PM",
    isLive: false,
    meetingUrl: "https://edutech.app/exam/live/admission-eng-01",
    totalQuestions: 50,
    durationMinutes: 90,
    registeredStudentsCount: 650,
    syllabus: "BUET ও ইঞ্জিনিয়ারিং এডমিশন স্ট্যান্ডার্ড ফুল মডেল টেস্ট",
    colorScheme: {
      bg: "bg-amber-50 dark:bg-amber-950/40",
      border: "border-amber-200 dark:border-amber-800/60",
      text: "text-amber-800 dark:text-amber-200",
      badge: "bg-amber-500",
    },
  },
  {
    id: "evt-5",
    title: "Biology 1st Paper: Genetics & Plant Physiology",
    subject: "Biology",
    classLevel: "Class 11-12",
    date: "2026-11-08",
    formattedDate: "Sunday, November 8th, 2026",
    startTime: "06:00 PM",
    endTime: "07:30 PM",
    isLive: false,
    meetingUrl: "https://edutech.app/exam/live/bio-hsc-102",
    totalQuestions: 25,
    durationMinutes: 30,
    registeredStudentsCount: 180,
    syllabus: "অধ্যায় ৯: উদ্ভিদ শারীরতত্ত্ব ও অধ্যায় ১২: জিনতত্ত্ব",
    colorScheme: {
      bg: "bg-teal-50 dark:bg-teal-950/40",
      border: "border-teal-200 dark:border-teal-800/60",
      text: "text-teal-800 dark:text-teal-200",
      badge: "bg-teal-500",
    },
  },
];

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function ExamCalendar() {
  // Current active date view (default October 2026)
  const [currentDate, setCurrentDate] = useState(new Date(2026, 9, 24));
  const [viewMode, setViewMode] = useState<"MONTH" | "AGENDA">("MONTH");
  const [selectedEvent, setSelectedEvent] = useState<ICalendarExamEvent | null>(null);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthName = currentDate.toLocaleString("default", { month: "long" });

  // Generate Month Grid Days
  const calendarDays = useMemo(() => {
    const firstDayIndex = new Date(year, month, 1).getDay();
    const daysInCurrentMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    const days = [];

    // Prev month overflow days
    for (let i = firstDayIndex - 1; i >= 0; i--) {
      days.push({
        dayNumber: daysInPrevMonth - i,
        isCurrentMonth: false,
        dateString: `${year}-${String(month).padStart(2, "0")}-${String(
          daysInPrevMonth - i
        ).padStart(2, "0")}`,
      });
    }

    // Current month days
    for (let i = 1; i <= daysInCurrentMonth; i++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(i).padStart(
        2,
        "0"
      )}`;
      days.push({
        dayNumber: i,
        isCurrentMonth: true,
        dateString: dateStr,
      });
    }

    // Next month overflow days to complete 35 or 42 grid cells
    const remainingCells = 35 - days.length > 0 ? 35 - days.length : 42 - days.length;
    for (let i = 1; i <= remainingCells; i++) {
      days.push({
        dayNumber: i,
        isCurrentMonth: false,
        dateString: `${year}-${String(month + 2).padStart(2, "0")}-${String(i).padStart(
          2,
          "0"
        )}`,
      });
    }

    return days;
  }, [year, month]);

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date(2026, 9, 24));
  };

  const handleEnterExam = (event: ICalendarExamEvent) => {
    toast.info(`Entering exam room for "${event.title}"`);
  };

  return (
    <div className="py-6 space-y-6 px-4 max-w-7xl mx-auto">
      {/* Header and Back Link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <Link
            to="/exams"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go to Live Exams</span>
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Student Exam Calendar
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/60 dark:border-sky-800/60">
              <CalendarIcon className="w-3 h-3" />
              <span>{MOCK_CALENDAR_EVENTS.length} Scheduled</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            View your upcoming registered model tests, live exam sessions, and board exam dates.
          </p>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center gap-1 p-1 bg-white dark:bg-slate-900 rounded-xl border border-slate-200/80 dark:border-slate-800 shadow-2xs self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setViewMode("MONTH")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              viewMode === "MONTH"
                ? "bg-sky-500 text-white font-bold"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <Grid className="w-3.5 h-3.5" />
            <span>Month Grid</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("AGENDA")}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
              viewMode === "AGENDA"
                ? "bg-sky-500 text-white font-bold"
                : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
            }`}
          >
            <List className="w-3.5 h-3.5" />
            <span>Agenda List</span>
          </button>
        </div>
      </div>

      {/* Calendar Navigation Bar (Matching uploaded screenshot) */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrevMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
            {monthName} <span className="font-black text-sky-500">{year}</span>
          </h2>

          <button
            type="button"
            onClick={handleNextMonth}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={handleToday}
          className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
        >
          Today
        </button>
      </div>

      {/* View Mode: Month Grid (Matching Screenshot) */}
      {viewMode === "MONTH" ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs overflow-hidden">
          {/* Weekday Table Header */}
          <div className="grid grid-cols-7 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/40 text-center py-2.5">
            {WEEKDAYS.map((day) => (
              <span
                key={day}
                className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Calendar 7-Column Days Grid */}
          <div className="grid grid-cols-7 divide-x divide-y divide-slate-100 dark:divide-slate-800">
            {calendarDays.map((cell, index) => {
              const dayEvents = MOCK_CALENDAR_EVENTS.filter(
                (evt) => evt.date === cell.dateString
              );
              const isToday = cell.dateString === "2026-10-24";

              return (
                <div
                  key={index}
                  className={`min-h-[110px] sm:min-h-[130px] p-1.5 sm:p-2 flex flex-col justify-between transition-colors ${
                    cell.isCurrentMonth
                      ? "bg-white dark:bg-slate-900 hover:bg-slate-50/40 dark:hover:bg-slate-800/30"
                      : "bg-slate-50/40 dark:bg-slate-950/40 text-slate-300 dark:text-slate-600"
                  }`}
                >
                  {/* Day Number Header */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center ${
                        isToday
                          ? "bg-sky-500 text-white font-black"
                          : cell.isCurrentMonth
                          ? "text-slate-700 dark:text-slate-300"
                          : "text-slate-400 dark:text-slate-600"
                      }`}
                    >
                      {cell.dayNumber}
                    </span>

                    {dayEvents.length > 0 && (
                      <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                    )}
                  </div>

                  {/* Exam Event Badges Inside Day Cell */}
                  <div className="space-y-1 mt-1 flex-1">
                    {dayEvents.map((event) => (
                      <div
                        key={event.id}
                        onClick={() => setSelectedEvent(event)}
                        className={`p-1.5 sm:p-2 rounded-xl border ${event.colorScheme.bg} ${event.colorScheme.border} cursor-pointer hover:shadow-md transition-all group`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span
                            className={`text-[9px] sm:text-[10px] font-bold ${event.colorScheme.text} truncate block`}
                          >
                            {event.title}
                          </span>
                          {event.isLive && (
                            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 animate-ping"></span>
                          )}
                        </div>

                        <div className="flex items-center justify-between text-[9px] text-slate-500 dark:text-slate-400 mt-1">
                          <span>{event.startTime}</span>
                          <span className="font-semibold text-slate-600 dark:text-slate-300">
                            {event.subject}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* View Mode: Agenda List */
        <div className="space-y-4">
          {MOCK_CALENDAR_EVENTS.map((event) => (
            <div
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-xs hover:shadow-md hover:border-sky-200 dark:hover:border-sky-800 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
            >
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-lg text-xs font-bold bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300 border border-sky-200/60 dark:border-sky-800/60">
                    {event.classLevel} • {event.subject}
                  </span>
                  {event.isLive && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-rose-500 text-white animate-pulse">
                      Live Now
                    </span>
                  )}
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {event.title}
                </h3>

                <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5">
                    <CalendarIcon className="w-3.5 h-3.5 text-slate-400" />
                    <span>{event.formattedDate}</span>
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>
                      {event.startTime} - {event.endTime} ({event.durationMinutes} mins)
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedEvent(event);
                  }}
                  className="px-4 py-2 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer shadow-xs"
                >
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Event Details Popup Modal (Matching Screenshot) */}
      <ExamEventModal
        isOpen={!!selectedEvent}
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onEnterExam={handleEnterExam}
      />
    </div>
  );
}

