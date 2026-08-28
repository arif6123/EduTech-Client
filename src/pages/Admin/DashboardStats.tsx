import type { ReactNode } from "react";
import {
  Activity,
  Book,
  Clock,
  DollarSign,
  FileText,
  GraduationCap,
  Star,
  Users,
} from "lucide-react";
import CardCornerWave from "@/components/ui/card-corner-wave";
import { Card, CardContent } from "@/components/ui/card";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  iconClassName: string;
  iconSurfaceClassName: string;
  waveClassName: string;
}

// Reusable dashboard KPI card.
const StatCard = ({
  title,
  value,
  icon,
  iconClassName,
  iconSurfaceClassName,
  waveClassName,
}: StatCardProps) => {
  return (
    <Card className="relative min-h-[120px] gap-0 overflow-hidden rounded-2xl border-slate-200/80 bg-white py-0 shadow-xs dark:border-slate-800 dark:bg-slate-900">
      <CardContent className="relative z-10 flex min-h-[120px] items-center justify-between gap-4 p-5">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            {title}
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900 dark:text-white">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${iconClassName} ${iconSurfaceClassName}`}
        >
          {icon}
        </div>
      </CardContent>

      <CardCornerWave accentClass={waveClassName} />
    </Card>
  );
};

export default function DashboardStats() {
  // Dashboard metric definitions and semantic accents.
  const stats = [
    {
      title: "Active Courses",
      value: 9,
      icon: <GraduationCap size={22} />,
      iconClassName: "text-emerald-600 dark:text-emerald-400",
      iconSurfaceClassName:
        "border-emerald-100 bg-emerald-50 dark:border-emerald-900/60 dark:bg-emerald-950/60",
      waveClassName: "text-emerald-500 dark:text-emerald-400",
    },
    {
      title: "Total Revenue",
      value: 0,
      icon: <DollarSign size={22} />,
      iconClassName: "text-purple-600 dark:text-purple-400",
      iconSurfaceClassName:
        "border-purple-100 bg-purple-50 dark:border-purple-900/60 dark:bg-purple-950/60",
      waveClassName: "text-purple-500 dark:text-purple-400",
    },
    {
      title: "Enrolled Students",
      value: 35,
      icon: <Users size={22} />,
      iconClassName: "text-blue-600 dark:text-blue-400",
      iconSurfaceClassName:
        "border-blue-100 bg-blue-50 dark:border-blue-900/60 dark:bg-blue-950/60",
      waveClassName: "text-blue-500 dark:text-blue-400",
    },
    {
      title: "Exams Conducted",
      value: 1,
      icon: <FileText size={22} />,
      iconClassName: "text-rose-600 dark:text-rose-400",
      iconSurfaceClassName:
        "border-rose-100 bg-rose-50 dark:border-rose-900/60 dark:bg-rose-950/60",
      waveClassName: "text-rose-500 dark:text-rose-400",
    },
    {
      title: "Total Books",
      value: 2,
      icon: <Book size={22} />,
      iconClassName: "text-amber-600 dark:text-amber-400",
      iconSurfaceClassName:
        "border-amber-100 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/60",
      waveClassName: "text-amber-500 dark:text-amber-400",
    },
    {
      title: "Avg. Course Rating",
      value: 0,
      icon: <Star size={22} />,
      iconClassName: "text-indigo-600 dark:text-indigo-400",
      iconSurfaceClassName:
        "border-indigo-100 bg-indigo-50 dark:border-indigo-900/60 dark:bg-indigo-950/60",
      waveClassName: "text-indigo-500 dark:text-indigo-400",
    },
    {
      title: "Completion Rate",
      value: "90.19",
      icon: <Clock size={22} />,
      iconClassName: "text-pink-600 dark:text-pink-400",
      iconSurfaceClassName:
        "border-pink-100 bg-pink-50 dark:border-pink-900/60 dark:bg-pink-950/60",
      waveClassName: "text-pink-500 dark:text-pink-400",
    },
    {
      title: "Total Students",
      value: 41,
      icon: <Activity size={22} />,
      iconClassName: "text-teal-600 dark:text-teal-400",
      iconSurfaceClassName:
        "border-teal-100 bg-teal-50 dark:border-teal-900/60 dark:bg-teal-950/60",
      waveClassName: "text-teal-500 dark:text-teal-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
