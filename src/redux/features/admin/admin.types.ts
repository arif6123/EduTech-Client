export interface IDashboardStats {
  totalCourses: number;
  totalBooks: number;
  totalUsers: number;
  totalRevenue: number;
  enrolledStudents: number;
  avgCourseRating: number;
  enrollmentTrend: Array<{ year: number; month: number; enrolled: number }>;
  coursePopularity: Array<{ id: string; title: string; count: number }>;
}

