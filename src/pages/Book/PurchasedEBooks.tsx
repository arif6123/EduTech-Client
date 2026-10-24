import { useState, useMemo } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import {
  BookOpen,
  Search,
  ArrowLeft,
  Sparkles,
  Layers,
  GraduationCap,
  BookmarkCheck,
  BookMarked,
} from "lucide-react";
import { toast } from "sonner";
import type { IBookItem } from "@/redux/features/book/book.type";
import EBookCard from "./components/EBookCard";
import EBookReaderModal from "./components/EBookReaderModal";

// Category Tabs
const CATEGORY_TABS = [
  { id: "ALL", label: "All E-Books", icon: Layers },
  { id: "Physics", label: "Physics", icon: BookMarked },
  { id: "Chemistry", label: "Chemistry", icon: BookOpen },
  { id: "Mathematics", label: "Higher Math", icon: GraduationCap },
  { id: "Admission", label: "Admission", icon: BookmarkCheck },
];

// Realistic mock purchased e-books for visualization
const MOCK_PURCHASED_EBOOKS: IBookItem[] = [
  {
    id: "eb-1",
    title: "HSC Physics 1st Paper: Concept & Mathematical Solved Manual",
    author: "Dr. Shahjahan Tapan",
    image: "https://images.unsplash.com/photo-1532012164546-f432f2e37b73?w=500&auto=format&fit=crop&q=60",
    softPrice: 180,
    hardPrice: 380,
    details: "Complete digital copy covering HSC Vector, Dynamics, and Work Power Energy.",
    copyType: "Softcopy",
    category: "Physics",
    language: "Bangla",
    stock: 999,
    rating: 4.9,
  },
  {
    id: "eb-2",
    title: "Organic Chemistry Made Easy: Reaction Mechanisms & Short Tricks",
    author: "Prof. Sanjit Kumar Guha",
    image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&auto=format&fit=crop&q=60",
    softPrice: 160,
    hardPrice: 350,
    details: "Comprehensive digital guide for HSC 2nd Paper Organic Chemistry.",
    copyType: "Softcopy",
    category: "Chemistry",
    language: "Bangla",
    stock: 999,
    rating: 4.8,
  },
  {
    id: "eb-3",
    title: "Higher Mathematics Calculus: Differentiation & Integration Masterclass",
    author: "A. F. M. Khodadad Khan",
    image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?w=500&auto=format&fit=crop&q=60",
    softPrice: 200,
    hardPrice: 420,
    details: "Step-by-step solved engineering and board math problems.",
    copyType: "Softcopy",
    category: "Mathematics",
    language: "Bangla",
    stock: 999,
    rating: 5.0,
  },
  {
    id: "eb-4",
    title: "BUET & Engineering Admission Question Bank with Analytical Solutions",
    author: "EduTech Faculty Panel",
    image: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=500&auto=format&fit=crop&q=60",
    softPrice: 250,
    hardPrice: 520,
    details: "Last 20 years engineering question bank with clear explanations.",
    copyType: "Softcopy",
    category: "Admission",
    language: "Bangla",
    stock: 999,
    rating: 4.9,
  },
];

export default function PurchasedEBooks() {
  const [eBooks] = useState<IBookItem[]>(MOCK_PURCHASED_EBOOKS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [activeReaderBook, setActiveReaderBook] = useState<IBookItem | null>(null);

  // Filter eBooks by search and category
  const filteredEBooks = useMemo(() => {
    return eBooks.filter((book) => {
      if (selectedCategory !== "ALL" && book.category !== selectedCategory) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = book.title.toLowerCase().includes(q);
        const matchAuthor = book.author.toLowerCase().includes(q);
        const matchCategory = book.category.toLowerCase().includes(q);
        if (!matchTitle && !matchAuthor && !matchCategory) return false;
      }
      return true;
    });
  }, [eBooks, selectedCategory, searchQuery]);

  const handleDownload = (book: IBookItem) => {
    toast.success(`Starting download for "${book.title}" (PDF)`);
  };

  return (
    <div className="py-6 space-y-6 px-4 max-w-7xl mx-auto">
      {/* Header and Back Link */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
        <div className="space-y-1">
          <Link
            to="/books"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-600 hover:text-sky-700 dark:text-sky-400 transition-colors mb-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Explore All Books</span>
          </Link>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              My Purchased E-Books
            </h1>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 border border-sky-200/60 dark:border-sky-800/60">
              <BookOpen className="w-3 h-3" />
              <span>{eBooks.length} E-Books</span>
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Read your purchased digital books online anytime or download offline PDF copies.
          </p>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-4 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-1">
          {CATEGORY_TABS.map((tab) => {
            const isActive = selectedCategory === tab.id;
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id)}
                className={`relative px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 rounded-lg ${
                  isActive
                    ? "text-sky-600 dark:text-sky-400"
                    : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeEBookCategoryTab"
                    className="absolute bottom-0 inset-x-2 h-0.5 bg-sky-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title or author..."
            className="w-full pl-9 pr-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-800/60 text-slate-900 dark:text-white focus:outline-none focus:border-sky-500 transition-colors"
          />
        </div>
      </div>

      {/* E-Books Shelf Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`${selectedCategory}-${searchQuery}`}
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
          transition={{ duration: 0.18 }}
        >
          {filteredEBooks.length === 0 ? (
            <div className="border border-dashed border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 rounded-2xl p-12 text-center my-4 shadow-xs space-y-3">
              <div className="w-14 h-14 bg-sky-50 dark:bg-sky-950/60 text-sky-600 dark:text-sky-400 rounded-full flex items-center justify-center mx-auto mb-2">
                <BookOpen className="w-7 h-7" />
              </div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                {eBooks.length === 0
                  ? "No Purchased E-Books Found"
                  : "No Matching E-Books"}
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto">
                {eBooks.length === 0
                  ? "You haven't purchased any e-books yet. Purchase softcopy books from our bookstore to read and download them here."
                  : "Try clearing your search query or switching categories."}
              </p>
              <div className="pt-2">
                <Link
                  to="/books"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold bg-sky-500 hover:bg-sky-600 text-white transition-colors cursor-pointer shadow-2xs"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Browse Book Store</span>
                </Link>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
              {filteredEBooks.map((book) => (
                <EBookCard
                  key={book.id}
                  book={book}
                  onRead={(b) => setActiveReaderBook(b)}
                  onDownload={handleDownload}
                />
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* In-App E-Book Reader Modal */}
      <EBookReaderModal
        book={activeReaderBook}
        onClose={() => setActiveReaderBook(null)}
        onDownload={handleDownload}
      />
    </div>
  );
}

