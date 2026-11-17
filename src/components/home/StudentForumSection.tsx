import { useState } from "react"
import { Link } from "react-router"
import { motion, AnimatePresence, useReducedMotion } from "motion/react"
import {
  MessageSquarePlus,
  CheckCircle2,
  Clock,
  ThumbsUp,
  MessageCircle,
  Eye,
  ArrowRight,
  HelpCircle,
} from "lucide-react"

interface ForumQuestion {
  id: string
  title: string
  description: string
  author: {
    name: string
    avatar: string
    role: string
  }
  category: string
  repliesCount: number
  upvotesCount: number
  viewsCount: number
  isSolved: boolean
  createdAt: string
  tags: string[]
}

const mockQuestions: ForumQuestion[] = [
  {
    id: "q-1",
    title: "How do useActionState and Server Actions work together in React 19?",
    description: "What is the correct pattern for form submission, state synchronization, and error handling with useActionState in Next.js or modern React?",
    author: {
      name: "Tanvir Ahmed",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
      role: "Web Development Student",
    },
    category: "Web Development",
    repliesCount: 14,
    upvotesCount: 38,
    viewsCount: 420,
    isSolved: true,
    createdAt: "2 hours ago",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: "q-2",
    title: "What are the best practices for PostgreSQL indexing and query optimization?",
    description: "How do B-Tree and GIN indexes differ on large databases, and how can EXPLAIN ANALYZE help identify slow queries?",
    author: {
      name: "Rafi Hasan",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
      role: "Backend Development Student",
    },
    category: "Database",
    repliesCount: 9,
    upvotesCount: 27,
    viewsCount: 310,
    isSolved: true,
    createdAt: "5 hours ago",
    tags: ["PostgreSQL", "Database", "Backend"],
  },
  {
    id: "q-3",
    title: "How can I start learning machine learning without a strong mathematics background?",
    description: "Which fundamentals of linear algebra and calculus should I learn before starting practical machine learning with Python?",
    author: {
      name: "Nusrat Jahan",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
      role: "Data Science Student",
    },
    category: "Machine Learning",
    repliesCount: 22,
    upvotesCount: 54,
    viewsCount: 780,
    isSolved: false,
    createdAt: "1 day ago",
    tags: ["Python", "Machine Learning", "Math"],
  },
  {
    id: "q-4",
    title: "How can I understand memoization and tabulation in dynamic programming?",
    description: "I need guidance on identifying subproblems with recursive trees and applying a practical framework for space optimization.",
    author: {
      name: "Mahmudul Hasan",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
      role: "Algorithms Student",
    },
    category: "Algorithms",
    repliesCount: 18,
    upvotesCount: 46,
    viewsCount: 650,
    isSolved: true,
    createdAt: "2 days ago",
    tags: ["DP", "Algorithms", "Problem Solving"],
  },
]

const categories = [
  { label: "All Questions", value: "all" },
  { label: "Web Development", value: "Web Development" },
  { label: "Database", value: "Database" },
  { label: "Machine Learning", value: "Machine Learning" },
  { label: "Algorithms", value: "Algorithms" },
]

export default function StudentForumSection() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const shouldReduceMotion = useReducedMotion()

  const filteredQuestions = mockQuestions.filter(
    (question) =>
      selectedCategory === "all" || question.category === selectedCategory
  )

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.06,
        delayChildren: shouldReduceMotion ? 0 : 0.03,
      },
    },
    exit: {
      opacity: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.12 },
    },
  }

  const cardVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 14 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduceMotion ? 0 : 0.32 },
    },
  }

  return (
    <section className="py-16">
      <div className="max-w-[1256px] mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="mb-6">
          <h2 className="text-3xl font-bold tracking-[-0.04em] text-slate-900 sm:text-4xl lg:text-[42px] dark:text-white">
            Student <span className="text-sky-500">Questions &amp; Answers</span>
          </h2>
        </div>

        {/* Category tabs and actions */}
        <div className="mb-5 flex items-center gap-3">
          <div className="flex min-w-0 flex-1 items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((category) => (
              <button
                type="button"
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`shrink-0 cursor-pointer whitespace-nowrap rounded-[9px] border px-[13px] py-2 text-xs font-bold transition-colors ${
                  selectedCategory === category.value
                    ? "border-sky-500 bg-sky-500 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:border-sky-300 hover:text-sky-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-sky-700 dark:hover:text-sky-400"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              to="/forum"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-sky-500 px-3 text-xs font-semibold text-white shadow-md shadow-sky-500/20 transition-all hover:-translate-y-0.5 hover:bg-sky-600 hover:shadow-lg hover:shadow-sky-500/20 active:translate-y-0 active:scale-[0.98] sm:px-3.5 sm:text-sm"
            >
              <MessageSquarePlus className="size-4" />
              <span className="hidden sm:inline">Ask a Question</span>
              <span className="sm:hidden">Ask</span>
            </Link>
            <Link
              to="/forum"
              className="inline-flex h-10 items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 text-xs font-semibold text-slate-700 transition-all hover:-translate-y-0.5 hover:border-sky-300 hover:text-sky-600 active:translate-y-0 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:text-sky-400 sm:px-3.5 sm:text-sm"
            >
              <span className="hidden md:inline">View All Discussions</span>
              <span className="md:hidden">View All</span>
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>

        {/* Question Cards Grid */}
        <AnimatePresence mode="wait">
          {filteredQuestions.length > 0 ? (
            <motion.div
              key={selectedCategory}
              variants={containerVariants}
              initial={shouldReduceMotion ? false : "hidden"}
              animate="visible"
              exit="exit"
              className="grid grid-cols-1 gap-4 md:grid-cols-2"
            >
              {filteredQuestions.map((q) => (
              <motion.article
                key={q.id}
                layout
                variants={cardVariants}
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xs transition-[border-color,box-shadow] duration-300 hover:border-sky-300 hover:shadow-[0_15px_32px_rgba(15,23,42,0.07)] dark:border-slate-800 dark:bg-slate-900 dark:hover:border-sky-700/60 md:p-5"
              >
                <div>
                  {/* Top Meta: Category, Solved Status, Time */}
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-300 border border-sky-100 dark:border-sky-900/60">
                        {q.category}
                      </span>
                      {q.isSolved ? (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/60">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>Solved</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60">
                          <Clock className="w-3.5 h-3.5" />
                          <span>Awaiting Answer</span>
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-slate-400 dark:text-slate-500 whitespace-nowrap">
                      {q.createdAt}
                    </span>
                  </div>

                  {/* Question Title */}
                  <Link
                    to={`/forum/${q.id}`}
                    className="block font-bold text-base md:text-lg text-slate-900 dark:text-white group-hover:text-sky-500 transition-colors line-clamp-2 mb-2"
                  >
                    {q.title}
                  </Link>

                  {/* Question Body Excerpt */}
                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 leading-relaxed">
                    {q.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {q.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Row: Author and Stats */}
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  {/* Author */}
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={q.author.avatar}
                      alt={q.author.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-white dark:ring-slate-800"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                        {q.author.name}
                      </p>
                      <p className="text-[11px] text-slate-400 truncate">
                        {q.author.role}
                      </p>
                    </div>
                  </div>

                  {/* Engagement Counters */}
                  <div className="flex items-center gap-3.5 text-xs text-slate-500 dark:text-slate-400 shrink-0">
                    <span className="flex items-center gap-1 hover:text-sky-500 transition-colors">
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{q.upvotesCount}</span>
                    </span>
                    <span className="flex items-center gap-1 hover:text-sky-500 transition-colors">
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>{q.repliesCount}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5" />
                      <span>{q.viewsCount}</span>
                    </span>
                  </div>
                </div>
              </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="rounded-2xl border border-slate-200 bg-white py-12 text-center dark:border-slate-800 dark:bg-slate-900"
            >
              <HelpCircle className="mx-auto mb-3 h-10 w-10 text-slate-400" />
              <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
                No questions found
              </h3>
              <p className="mt-1 text-xs text-slate-500 md:text-sm">
                Try another category or start a new discussion.
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  )
}
