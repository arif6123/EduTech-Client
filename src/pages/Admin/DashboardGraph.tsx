import { Card, CardContent } from "@/components/ui/card"
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts"
import { ChevronDown } from "lucide-react"

export default function DashboardGraph() {
  // Existing data
  const enrollmentData = [
    { month: "2025-Mar", enrolled: 0, signup: 0 },
    { month: "2025-Apr", enrolled: 0, signup: 0 },
    { month: "2025-May", enrolled: 0, signup: 0 },
    { month: "2025-Jun", enrolled: 0, signup: 0 },
    { month: "2025-Jul", enrolled: 0, signup: 0 },
    { month: "2025-Aug", enrolled: 0, signup: 0 },
    { month: "2025-Sep", enrolled: 1, signup: 1 },
  ]

  const coursePopularity = [
    { name: "Advanced JavaScript Programming", total: 35 },
  ]

  // Blog Posts Trend data (Last 6 months)
  const blogTrendData = [
    { month: "Mar 2025", studentPosts: 9, adminPosts: 3 },
    { month: "Apr 2025", studentPosts: 15, adminPosts: 6 },
    { month: "May 2025", studentPosts: 22, adminPosts: 9 },
    { month: "Jun 2025", studentPosts: 26, adminPosts: 15 },
    { month: "Jul 2025", studentPosts: 34, adminPosts: 20 },
    { month: "Aug 2025", studentPosts: 45, adminPosts: 28 },
  ]

  // Blog Categories data
  const blogCategoryData = [
    { name: "Technology", value: 14, percentage: 29, color: "#3b82f6" },
    { name: "Study Tips", value: 10, percentage: 21, color: "#6366f1" },
    { name: "Career & Future", value: 8, percentage: 17, color: "#14b8a6" },
    { name: "Education News", value: 7, percentage: 15, color: "#f97316" },
    { name: "Others", value: 9, percentage: 19, color: "#ec4899" },
  ]

  const totalBlogPosts = blogCategoryData.reduce((acc, curr) => acc + curr.value, 0)

  return (
    <div className="flex flex-col gap-6">
      {/* Existing: Enrollment Trend & Course Popularity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrollment Trend */}
        <Card className="shadow-xs rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <CardContent className="p-6">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-4">
              Student Enrollment Trend
            </h2>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={enrollmentData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.6} />
                <XAxis dataKey="month" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="enrolled" stroke="#6366f1" strokeWidth={2} name="enrolled" />
                <Line type="monotone" dataKey="signup" stroke="#a855f7" strokeWidth={2} name="signup" />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Course Popularity */}
        <Card className="shadow-xs rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <CardContent className="p-6">
            <h2 className="text-base font-bold text-slate-800 dark:text-slate-100 mb-4">
              Course Popularity
            </h2>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={coursePopularity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.6} />
                <XAxis dataKey="name" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <YAxis tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="total" fill="#34d399" radius={[6, 6, 0, 0]} name="total" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* New: Blog Posts Trend & Blog Categories (From Shared Image) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Blog Posts Trend */}
        <Card className="shadow-xs rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <CardContent className="p-6">
            {/* Header with Monthly Dropdown */}
            <div className="flex items-start justify-between mb-6">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white">
                  Blog Posts Trend
                </h2>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                  Total blog posts created over the last 6 months
                </p>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-750 transition-colors shadow-2xs">
                <span>Monthly</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </div>
            </div>

            {/* Line Chart */}
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={blogTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.6} vertical={true} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={{ stroke: "#e2e8f0" }}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                />
                <YAxis
                  domain={[0, 60]}
                  ticks={[0, 10, 20, 30, 40, 50, 60]}
                  tickLine={false}
                  axisLine={{ stroke: "#e2e8f0" }}
                  tick={{ fill: "#94a3b8", fontSize: 11 }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#ffffff",
                    borderRadius: "12px",
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                    fontSize: "12px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="studentPosts"
                  name="Student Posts"
                  stroke="#0ea5e9"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#0ea5e9", stroke: "#ffffff", strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="adminPosts"
                  name="Admin Posts"
                  stroke="#a855f7"
                  strokeWidth={2.5}
                  dot={{ r: 4, fill: "#a855f7", stroke: "#ffffff", strokeWidth: 2 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 mt-4 text-xs font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#0ea5e9]" />
                <span className="text-slate-600 dark:text-slate-400">Student Posts</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#a855f7]" />
                <span className="text-slate-600 dark:text-slate-400">Admin Posts</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Blog Categories */}
        <Card className="shadow-xs rounded-2xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900">
          <CardContent className="p-6">
            {/* Header */}
            <div className="mb-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Blog Categories
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Distribution of posts by category
              </p>
            </div>

            {/* Donut Chart & Category Breakdown */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
              {/* Donut Chart with Centered Total */}
              <div className="relative w-full sm:w-[50%] h-[230px] flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={blogCategoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={62}
                      outerRadius={88}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {blogCategoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} stroke="#ffffff" strokeWidth={1.5} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: any, name: any) => [`${value} posts`, name]}
                      contentStyle={{
                        backgroundColor: "#ffffff",
                        borderRadius: "12px",
                        border: "1px solid #e2e8f0",
                        boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>

                {/* Centered Total Indicator */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                  <span className="text-3xl font-bold text-slate-800 dark:text-white tracking-tight">
                    {totalBlogPosts}
                  </span>
                  <span className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                    Total Posts
                  </span>
                </div>
              </div>

              {/* Category Breakdown Legend on Right */}
              <div className="flex flex-col justify-center gap-3 w-full sm:w-[50%] pr-2">
                {blogCategoryData.map((cat) => (
                  <div key={cat.name} className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: cat.color }}
                      />
                      <span className="text-slate-600 dark:text-slate-300 font-medium truncate">
                        {cat.name}
                      </span>
                    </div>
                    <div className="flex items-center gap-5 shrink-0 pl-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {cat.value}
                      </span>
                      <span className="text-slate-400 dark:text-slate-500 w-8 text-right font-medium">
                        {cat.percentage}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
