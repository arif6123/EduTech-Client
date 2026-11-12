import { useState } from "react"
import { Link } from "react-router"
import { motion, AnimatePresence } from "motion/react"
import {
  MessageSquarePlus,
  CheckCircle2,
  Clock,
  ThumbsUp,
  MessageCircle,
  Eye,
  Search,
  ArrowRight,
  Sparkles,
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
    title: "React 19 এ useActionState এবং Server Actions কীভাবে একসাথে কাজ করে?",
    description: "Next.js বা আধুনিক React এ ফর্ম সাবমিশন এবং স্টেট সিনক্রোনাইজেশনের জন্য useActionState হুকের সঠিক প্যাটার্ন এবং এরর হ্যান্ডলিং কীভাবে করতে হয়?",
    author: {
      name: "তানভীর আহমেদ",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
      role: "ওয়েব ডেভেলপমেন্ট শিক্ষার্থী",
    },
    category: "ওয়েব ডেভেলপমেন্ট",
    repliesCount: 14,
    upvotesCount: 38,
    viewsCount: 420,
    isSolved: true,
    createdAt: "২ ঘন্টা আগে",
    tags: ["React", "JavaScript", "Frontend"],
  },
  {
    id: "q-2",
    title: "PostgreSQL ইনডেক্সিং এবং ক্যোয়ারী অপ্টিমাইজেশন করার সেরা উপায় কী?",
    description: "লক্ষণীয় ডেটাবেজ সাইজে B-Tree বনাম GIN ইনডেক্স ব্যবহারের পার্থক্য এবং EXPLAIN ANALYZE দিয়ে স্লো ক্যোয়ারী বের করার কৌশল জানতে চাই।",
    author: {
      name: "রাফি হাসান",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80",
      role: "ব্যাকএন্ড শিক্ষার্থী",
    },
    category: "ডাটাবেজ",
    repliesCount: 9,
    upvotesCount: 27,
    viewsCount: 310,
    isSolved: true,
    createdAt: "৫ ঘন্টা আগে",
    tags: ["PostgreSQL", "Database", "Backend"],
  },
  {
    id: "q-3",
    title: "ডাটা সাইন্সে ম্যাথমেটিকাল ব্যাকগ্রাউন্ড ছাড়া মেশিন লার্নিং শেখা শুরু করবো কীভাবে?",
    description: "লিনিয়ার অ্যালজেব্রা ও ক্যালকুলাসের কোন কোন ফান্ডামেন্টাল টপিকগুলো স্কিপ না করে পাইথন দিয়ে প্র্যাকটিক্যাল এমএল শুরু করা যুক্তিযুক্ত?",
    author: {
      name: "নুসরাত জাহান",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80",
      role: "ডাটা সাইন্স শিক্ষার্থী",
    },
    category: "মেশিন লার্নিং",
    repliesCount: 22,
    upvotesCount: 54,
    viewsCount: 780,
    isSolved: false,
    createdAt: "১ দিন আগে",
    tags: ["Python", "Machine Learning", "Math"],
  },
  {
    id: "q-4",
    title: "ডায়নামিক প্রোগ্রামিং (DP) এর মেমোজাইজেশন এবং ট্যাবুরেশন অ্যাপ্রোচ কীভাবে সহজে বোঝা যায়?",
    description: "রিকার্সিভ ট্রির মাধ্যমে সাব-প্রবলেম আইডেন্টিফাই করা এবং স্পেস অপ্টিমাইজেশনের ফ্রেমওয়ার্ক নিয়ে অভিজ্ঞদের পরামর্শ চাই।",
    author: {
      name: "মাহমুদুল হাসান",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80",
      role: "অ্যালগরিদম লার্নার",
    },
    category: "অ্যালগরিদম",
    repliesCount: 18,
    upvotesCount: 46,
    viewsCount: 650,
    isSolved: true,
    createdAt: "২ দিন আগে",
    tags: ["DP", "Algorithms", "Problem Solving"],
  },
]

const categories = [
  "সকল প্রশ্ন",
  "ওয়েব ডেভেলপমেন্ট",
  "ডাটাবেজ",
  "মেশিন লার্নিং",
  "অ্যালগরিদম",
]

export default function StudentForumSection() {
  const [selectedCategory, setSelectedCategory] = useState("সকল প্রশ্ন")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredQuestions = mockQuestions.filter((q) => {
    const matchesCategory =
      selectedCategory === "সকল প্রশ্ন" || q.category === selectedCategory
    const matchesSearch =
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
    return matchesCategory && matchesSearch
  })

  return (
    <section className="py-16 bg-slate-50/60 dark:bg-slate-950/40 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-[1256px] mx-auto px-4 md:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-50 dark:bg-sky-950/50 border border-sky-200/80 dark:border-sky-800/80 text-sky-600 dark:text-sky-400 text-xs font-semibold mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>লার্নিং কমিউনিটি ফোরাম</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-slate-900 dark:text-white tracking-tight">
              শিক্ষার্থীদের <span className="text-sky-500">প্রশ্ন ও উত্তর</span> সমূহ
            </h2>
            <p className="mt-2 text-sm md:text-base text-slate-600 dark:text-slate-400 max-w-2xl">
              শেখার পথে যে কোনো দ্বিধা দূর করুন। প্রশ্ন করুন, অভিজ্ঞ মেন্টর ও সহপাঠীদের সাথে সমাধান আলোচনা করুন।
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/forum"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-medium text-sm transition-all shadow-md shadow-sky-500/20 active:scale-95"
            >
              <MessageSquarePlus className="w-4 h-4" />
              <span>প্রশ্ন করুন</span>
            </Link>
            <Link
              to="/forum"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 font-medium text-sm transition-all"
            >
              <span>সকল আলোচনা</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Filter Bar & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {/* Categories Tab */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "bg-slate-900 text-white dark:bg-sky-500 dark:text-white shadow-sm"
                    : "bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative min-w-[260px] md:min-w-[320px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="প্রশ্ন বা টপিক খুঁজুন..."
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500/20 focus:border-sky-500 text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Question Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <AnimatePresence mode="popLayout">
            {filteredQuestions.map((q) => (
              <motion.div
                key={q.id}
                layout
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.25 }}
                className="group p-5 md:p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-sky-300 dark:hover:border-sky-700/60 shadow-xs hover:shadow-lg hover:shadow-sky-500/5 transition-all flex flex-col justify-between"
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
                          <span>সমাধান হয়েছে</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-medium bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/60">
                          <Clock className="w-3.5 h-3.5" />
                          <span>উত্তরের অপেক্ষায়</span>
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
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredQuestions.length === 0 && (
          <div className="py-12 text-center bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <HelpCircle className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-semibold text-slate-800 dark:text-slate-200">
              কোনো প্রশ্ন খুঁজে পাওয়া যায়নি
            </h3>
            <p className="text-xs md:text-sm text-slate-500 mt-1">
              অন্য কোনো কি-ওয়ার্ড দিয়ে খুঁজুন অথবা নতুন কোনো প্রশ্ন তৈরি করুন।
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
