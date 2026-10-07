import { useState } from "react";
import { Link } from "react-router";
import {
  Heart,
  MessageSquare,
  Eye,
  Share2,
  Bookmark,
  Pin,
  Clock,
  Send,
  Trash2,
  Check,
  ChevronRight,
} from "lucide-react";
import { toast } from "sonner";

interface IComment {
  id: string;
  author: {
    name: string;
    picture?: string | null;
  };
  content: string;
  createdAt: string;
}

// Sample static details matching the 9-endpoint backend API schema
const SAMPLE_BLOG_DETAILS = {
  id: "blog-1",
  title: "A Beginner’s Roadmap to Web Development in 2024",
  coverImage:
    "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  category: "Web Development",
  tags: ["react", "javascript", "career", "frontend"],
  visibility: "PUBLIC" as const,
  isPinned: true,
  viewsCount: 1241,
  readTime: "6 min read",
  author: {
    name: "Daniel Kim",
    picture:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    role: "Senior Instructor & Tech Lead",
    bio: "Passionate educator with 8+ years building enterprise full-stack web applications. Passionate about React, TypeScript, and developer tooling.",
  },
  _count: {
    likes: 78,
    comments: 3,
  },
  isLikedByMe: false,
  createdAt: "2024-01-12T10:00:00.000Z",
  content: `
    <p class="lead text-lg text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-medium">
      Starting your web development journey in 2024 can feel overwhelming with the massive amount of technologies, frameworks, and conflicting advice out there. This guide strips away the noise and provides a pragmatic, battle-tested learning path.
    </p>

    <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-8 mb-4">
      Phase 1: The Core Web Fundamentals
    </h2>
    <p class="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
      Before touching React, Next.js, or any state management library, ensure you have a resilient foundation in standard web primitives:
    </p>
    <ul class="list-disc pl-6 space-y-2 text-slate-600 dark:text-slate-300 mb-6">
      <li><strong>Semantic HTML5:</strong> Accessibility (a11y), clean document outlines, and proper SEO structure.</li>
      <li><strong>Modern CSS:</strong> Flexbox, CSS Grid, custom properties (variables), and Tailwind CSS utility workflows.</li>
      <li><strong>JavaScript Deep Dive:</strong> ES6+ syntax, asynchronous programming (Promises, async/await), DOM manipulation, and Fetch API.</li>
    </ul>

    <div class="p-4 bg-sky-50 dark:bg-sky-950/40 border-l-4 border-sky-500 rounded-r-xl my-6">
      <p class="text-sm font-medium text-sky-900 dark:text-sky-200">
        💡 <strong>Pro Tip:</strong> Spend at least 3 weeks building pure Vanilla JS projects (calculators, todo apps, interactive quizzes) before jumping into React. Frameworks come and go, but JS primitives stay.
      </div>

    <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-8 mb-4">
      Phase 2: Modern Frontend with React 19 & TypeScript
    </h2>
    <p class="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
      Once comfortable with vanilla JavaScript, modern web development relies heavily on component-driven architectures. TypeScript is no longer optional—it is the industry standard for production-grade web apps.
    </p>
    <p class="text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
      Focus on state management (Redux Toolkit or Zustand), custom hooks, routing with React Router, and data fetching with RTK Query or Axios.
    </p>

    <h2 class="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-8 mb-4">
      Phase 3: Backend Fundamentals & APIs
    </h2>
    <p class="text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
      Understanding backend architectures turns you from a UI coder into an indispensable engineer. Learn Express/Node.js, relational databases with PostgreSQL + Prisma ORM, and JWT authentication.
    </p>
  `,
};

const INITIAL_COMMENTS: IComment[] = [
  {
    id: "c-1",
    author: {
      name: "Arifur Rahman",
      picture: null,
    },
    content:
      "This is spot on! Focusing on Vanilla JS before diving into React saved me so much confusion when learning state lifecycles.",
    createdAt: "2024-01-13T14:20:00.000Z",
  },
  {
    id: "c-2",
    author: {
      name: "Sadia Afrin",
      picture: null,
    },
    content:
      "Great breakdown! Would love to see a follow-up article discussing deployment setups with Docker and Vercel.",
    createdAt: "2024-01-14T09:15:00.000Z",
  },
];

const RELATED_POSTS = [
  {
    id: "blog-7",
    title: "5 In-Demand Tech Skills to Learn in 2024",
    date: "Jan 10, 2024",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "blog-2",
    title: "10 Study Habits That Actually Make a Difference",
    date: "Jan 08, 2024",
    image:
      "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "blog-5",
    title: "7 Must-Read Programming Books for Every Developer",
    date: "Dec 14, 2023",
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=300&q=80",
  },
];

export default function BlogDetails() {
  const blog = SAMPLE_BLOG_DETAILS;

  // Interactive static state
  const [isLiked, setIsLiked] = useState(blog.isLikedByMe);
  const [likesCount, setLikesCount] = useState(blog._count.likes);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [copied, setCopied] = useState(false);

  // Comments state
  const [comments, setComments] = useState<IComment[]>(INITIAL_COMMENTS);
  const [commentText, setCommentText] = useState("");

  const handleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikesCount((prev) => Math.max(0, prev - 1));
      toast.info("Blog unliked");
    } else {
      setIsLiked(true);
      setLikesCount((prev) => prev + 1);
      toast.success("Blog liked!");
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    toast.success("Article link copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    const newComment: IComment = {
      id: `c-${Date.now()}`,
      author: {
        name: "Current User",
        picture: null,
      },
      content: commentText.trim(),
      createdAt: new Date().toISOString(),
    };

    setComments((prev) => [newComment, ...prev]);
    setCommentText("");
    toast.success("Comment posted successfully!");
  };

  const handleDeleteComment = (commentId: string) => {
    setComments((prev) => prev.filter((c) => c.id !== commentId));
    toast.success("Comment deleted");
  };

  const formattedDate = new Date(blog.createdAt).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="max-w-[1256px] mx-auto px-4 py-8">
      {/* 1. BREADCRUMBS */}
      <nav className="flex items-center gap-2 text-xs font-semibold text-slate-500 mb-6 flex-wrap">
        <Link to="/" className="hover:text-sky-500 transition-colors">
          Home
        </Link>
        <ChevronRight size={14} className="text-slate-400" />
        <Link to="/blogs" className="hover:text-sky-500 transition-colors">
          Blog
        </Link>
        <ChevronRight size={14} className="text-slate-400" />
        <span className="text-sky-600 dark:text-sky-400 font-bold">
          {blog.category}
        </span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* LEFT / CENTER: MAIN ARTICLE CONTENT (8 COLS) */}
        <article className="lg:col-span-8">
          {/* Category & Pinned Badges */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sky-500 text-xs font-bold uppercase tracking-wider">
              {blog.category}
            </span>
            {blog.isPinned && (
              <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full shadow-xs">
                <Pin size={10} className="fill-current" /> Pinned
              </span>
            )}
          </div>

          {/* Main Title */}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-slate-100 leading-tight mb-5">
            {blog.title}
          </h1>

          {/* Author Meta Row */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-6 border-b border-slate-100 dark:border-border/60">
            <div className="flex items-center gap-3">
              {blog.author.picture ? (
                <img
                  src={blog.author.picture}
                  alt={blog.author.name}
                  className="w-11 h-11 rounded-full object-cover border border-slate-200 dark:border-border"
                />
              ) : (
                <div className="w-11 h-11 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center justify-center font-bold text-sm">
                  {blog.author.name.charAt(0)}
                </div>
              )}
              <div>
                <p className="font-bold text-sm text-slate-800 dark:text-slate-200">
                  {blog.author.name}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span>{formattedDate}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Clock size={12} /> {blog.readTime}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1">
                    <Eye size={12} /> {blog.viewsCount} views
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="p-2 rounded-xl border border-slate-200 dark:border-border hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
                title="Share link"
              >
                {copied ? <Check size={16} className="text-emerald-500" /> : <Share2 size={16} />}
              </button>
              <button
                onClick={() => {
                  setIsBookmarked(!isBookmarked);
                  toast.success(
                    isBookmarked ? "Removed from bookmarks" : "Bookmarked for later!"
                  );
                }}
                className={`p-2 rounded-xl border border-slate-200 dark:border-border transition-colors ${
                  isBookmarked
                    ? "bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400 border-sky-300"
                    : "hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
                }`}
                title="Bookmark"
              >
                <Bookmark size={16} className={isBookmarked ? "fill-current" : ""} />
              </button>
            </div>
          </div>

          {/* Featured Cover Image */}
          <div className="w-full aspect-16/9 rounded-2xl overflow-hidden mb-8 shadow-xs bg-slate-100 dark:bg-slate-800">
            <img
              src={blog.coverImage}
              alt={blog.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Article HTML Content */}
          <div
            className="article-content text-slate-700 dark:text-slate-200"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Tags */}
          <div className="flex flex-wrap items-center gap-2 pt-6 mt-8 border-t border-slate-100 dark:border-border/60">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1">
              Tags:
            </span>
            {blog.tags.map((tag) => (
              <Link
                key={tag}
                to={`/blogs?searchTerm=${tag}`}
                className="bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-sky-950/40 text-slate-600 dark:text-slate-300 hover:text-sky-500 text-xs px-3 py-1 rounded-full transition-colors font-medium"
              >
                #{tag}
              </Link>
            ))}
          </div>

          {/* Engagement Bar (Like button & stats) */}
          <div className="flex items-center justify-between p-4 my-8 bg-slate-50 dark:bg-card border border-slate-200 dark:border-border rounded-2xl">
            <div className="flex items-center gap-3">
              <button
                onClick={handleLike}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                  isLiked
                    ? "bg-rose-500 text-white shadow-xs"
                    : "bg-white dark:bg-slate-800 border border-slate-200 dark:border-border text-slate-700 dark:text-slate-200 hover:text-rose-500"
                }`}
              >
                <Heart size={16} className={isLiked ? "fill-white" : ""} />
                <span>{isLiked ? "Liked" : "Like"}</span>
                <span className="opacity-80">({likesCount})</span>
              </button>

              <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 font-medium ml-2">
                <MessageSquare size={16} />
                <span>{comments.length} Comments</span>
              </div>
            </div>

            <button
              onClick={handleShare}
              className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-sky-500 transition-colors"
            >
              <Share2 size={15} />
              <span>Share</span>
            </button>
          </div>

          {/* Author Box */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 p-6 bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl mb-12 shadow-xs">
            {blog.author.picture ? (
              <img
                src={blog.author.picture}
                alt={blog.author.name}
                className="w-16 h-16 rounded-full object-cover shrink-0"
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-sky-100 dark:bg-sky-950 text-sky-600 dark:text-sky-300 flex items-center justify-center font-bold text-xl shrink-0">
                {blog.author.name.charAt(0)}
              </div>
            )}
            <div className="text-center sm:text-left flex-1">
              <span className="text-xs font-bold text-sky-500 uppercase tracking-wider">
                Written by
              </span>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                {blog.author.name}
              </h3>
              <p className="text-xs text-slate-400 mb-2">{blog.author.role}</p>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                {blog.author.bio}
              </p>
            </div>
          </div>

          {/* 3. COMMENTS SECTION */}
          <section className="pt-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100 mb-6 flex items-center gap-2">
              <MessageSquare size={20} className="text-sky-500" />
              Comments ({comments.length})
            </h3>

            {/* Add Comment Form */}
            <form onSubmit={handleAddComment} className="mb-8">
              <div className="bg-white dark:bg-card border border-slate-200 dark:border-border rounded-2xl p-4 shadow-xs">
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Join the discussion... Share your thoughts or ask a question."
                  rows={3}
                  className="w-full text-sm bg-transparent outline-none resize-none placeholder:text-slate-400 text-slate-800 dark:text-slate-200"
                />
                <div className="flex justify-between items-center pt-3 border-t border-slate-100 dark:border-border/60 mt-2">
                  <span className="text-xs text-slate-400">
                    Be respectful & follow community rules.
                  </span>
                  <button
                    type="submit"
                    disabled={!commentText.trim()}
                    className="flex items-center gap-1.5 bg-sky-500 hover:bg-sky-600 disabled:opacity-40 text-white font-semibold text-xs px-4 py-2 rounded-xl transition-all shadow-xs"
                  >
                    <Send size={13} /> Post Comment
                  </button>
                </div>
              </div>
            </form>

            {/* Comment List */}
            <div className="flex flex-col gap-4">
              {comments.map((comment) => (
                <div
                  key={comment.id}
                  className="p-4 bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl shadow-xs"
                >
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-bold text-xs">
                        {comment.author.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">
                          {comment.author.name}
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          {new Date(comment.createdAt).toLocaleDateString(
                            "en-US",
                            {
                              month: "short",
                              day: "numeric",
                              year: "numeric",
                            }
                          )}
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleDeleteComment(comment.id)}
                      className="text-slate-400 hover:text-rose-500 transition-colors p-1"
                      title="Delete Comment"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 pl-10 leading-relaxed">
                    {comment.content}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>

        {/* RIGHT COLUMN: SIDEBAR (4 COLS) */}
        <aside className="lg:col-span-4 sticky top-20 flex flex-col gap-6">
          {/* Related Articles */}
          <div className="bg-white dark:bg-card border border-slate-100 dark:border-border rounded-2xl p-6 shadow-xs">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100 mb-4">
              Related Articles
            </h3>

            <div className="flex flex-col gap-4">
              {RELATED_POSTS.map((post) => (
                <Link
                  key={post.id}
                  to={`/blogs/${post.id}`}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-slate-100 dark:bg-slate-800">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 group-hover:text-sky-500 transition-colors line-clamp-2 leading-snug">
                      {post.title}
                    </h4>
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      {post.date}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Back to All Blogs Button */}
          <div className="bg-sky-50 dark:bg-sky-950/30 border border-sky-100 dark:border-sky-900/40 rounded-2xl p-5 text-center">
            <h4 className="text-sm font-bold text-sky-950 dark:text-sky-200 mb-1">
              Want more insights?
            </h4>
            <p className="text-xs text-sky-700/80 dark:text-sky-300/80 mb-4">
              Browse our full collection of tutorials, engineering articles, and study guides.
            </p>
            <Link
              to="/blogs"
              className="inline-block w-full bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs py-2.5 rounded-xl transition-colors shadow-xs"
            >
              Back to All Articles
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
