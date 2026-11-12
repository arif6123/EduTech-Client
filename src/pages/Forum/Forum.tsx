import { useMemo, useState } from "react";
import { AnimatePresence } from "motion/react";
import { SearchX } from "lucide-react";
import PublicPageBanner from "@/components/layout/PublicPageBanner";
import AppPagination from "@/components/ui/app-pagination";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useUserInfoQuery } from "@/redux/features/auth/auth.api";
import AskQuestionDialog from "./components/AskQuestionDialog";
import ForumFilterSidebar from "./components/ForumFilterSidebar";
import ForumQuestionCard from "./components/ForumQuestionCard";
import ForumToolbar from "./components/ForumToolbar";
import { FORUM_TAGS, INITIAL_FORUM_QUESTIONS } from "./forum.constants";
import type {
  ForumQuestion,
  ForumSortOption,
  NewForumQuestion,
} from "./forum.types";

const FORUM_PAGE_SIZE = 5;

export default function Forum() {
  const [questions, setQuestions] = useState(INITIAL_FORUM_QUESTIONS);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sort, setSort] = useState<ForumSortOption>("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const [isAskDialogOpen, setIsAskDialogOpen] = useState(false);
  const [isFilterDialogOpen, setIsFilterDialogOpen] = useState(false);

  const { data } = useUserInfoQuery(undefined);
  const userName = data?.data?.user?.name?.trim() || "Student";
  const userInitial = userName
    .split(/\s+/)
    .slice(0, 2)
    .map((part: string) => part.charAt(0).toUpperCase())
    .join("");

  const filteredQuestions = useMemo(() => {
    const filtered =
      selectedTags.length === 0
        ? [...questions]
        : questions.filter((question) =>
            question.tags.some((tag) => selectedTags.includes(tag))
          );

    return filtered.sort((a, b) => {
      if (sort === "oldest") return a.createdAtTimestamp - b.createdAtTimestamp;
      if (sort === "viewed") return b.viewsCount - a.viewsCount;
      if (sort === "voted") return b.score - a.score;
      return b.createdAtTimestamp - a.createdAtTimestamp;
    });
  }, [questions, selectedTags, sort]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredQuestions.length / FORUM_PAGE_SIZE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const visibleQuestions = filteredQuestions.slice(
    (safeCurrentPage - 1) * FORUM_PAGE_SIZE,
    safeCurrentPage * FORUM_PAGE_SIZE
  );

  // Keep filtering and pagination changes predictable.
  const resetToFirstPage = () => setCurrentPage(1);

  const handleToggleTag = (tag: string) => {
    setSelectedTags((current) =>
      current.includes(tag) ? current.filter((item) => item !== tag) : [...current, tag]
    );
    resetToFirstPage();
  };

  const handleClearFilters = () => {
    setSelectedTags([]);
    resetToFirstPage();
  };

  const handleSortChange = (value: ForumSortOption) => {
    setSort(value);
    resetToFirstPage();
  };

  const handleVote = (questionId: string, delta: number) => {
    setQuestions((current) =>
      current.map((question) =>
        question.id === questionId
          ? { ...question, score: question.score + delta }
          : question
      )
    );
  };

  const handleCreateQuestion = (newQuestion: NewForumQuestion) => {
    const question: ForumQuestion = {
      id: `local-${Date.now()}`,
      title: newQuestion.title,
      description: newQuestion.description,
      authorName: userName,
      authorInitial: userInitial || "S",
      createdAt: "Just now",
      createdAtTimestamp: Date.now(),
      tags: [newQuestion.tag],
      score: 0,
      repliesCount: 0,
      viewsCount: 0,
    };

    setQuestions((current) => [question, ...current]);
    setSelectedTags([]);
    setSort("newest");
    resetToFirstPage();
  };

  return (
    <main className="min-h-screen">
      <div className="mx-auto max-w-[1256px] px-4 md:px-6">
        <PublicPageBanner title="Community Forum" />

        <div className="mt-6 pb-8 md:pb-10">
          {/* Mobile actions */}
          <div className="mb-5">
            <ForumToolbar
              mobile
              sort={sort}
              onSortChange={handleSortChange}
              onAskQuestion={() => setIsAskDialogOpen(true)}
              onOpenFilters={() => setIsFilterDialogOpen(true)}
              selectedFilterCount={selectedTags.length}
            />
          </div>

          {/* Forum workspace */}
          <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)_240px]">
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <ForumFilterSidebar
                  tags={FORUM_TAGS}
                  selectedTags={selectedTags}
                  onToggleTag={handleToggleTag}
                  onClear={handleClearFilters}
                />
              </div>
            </aside>

            <section aria-label="Forum questions" className="min-w-0 space-y-5">
              {visibleQuestions.length > 0 ? (
                <AnimatePresence mode="popLayout">
                  {visibleQuestions.map((question, index) => (
                    <ForumQuestionCard
                      key={question.id}
                      question={question}
                      index={index}
                      onVote={handleVote}
                    />
                  ))}
                </AnimatePresence>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
                  <SearchX className="mx-auto h-10 w-10 text-slate-300 dark:text-slate-600" />
                  <h2 className="mt-4 text-base font-bold text-slate-800 dark:text-slate-200">
                    No matching questions
                  </h2>
                  <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                    Clear the current tags to see all community discussions again.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClearFilters}
                    className="mt-5 cursor-pointer rounded-xl"
                  >
                    Clear Filters
                  </Button>
                </div>
              )}

              <AppPagination
                currentPage={safeCurrentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
                ariaLabel="Forum pagination"
              />
            </section>

            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
                <ForumToolbar
                  sort={sort}
                  onSortChange={handleSortChange}
                  onAskQuestion={() => setIsAskDialogOpen(true)}
                />
              </div>
            </aside>
          </div>
        </div>
      </div>

      {/* Mobile filter dialog */}
      <Dialog open={isFilterDialogOpen} onOpenChange={setIsFilterDialogOpen}>
        <DialogContent className="rounded-2xl sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Filter discussions</DialogTitle>
            <DialogDescription>
              Select one or more tags to narrow the question list.
            </DialogDescription>
          </DialogHeader>
          <ForumFilterSidebar
            embedded
            tags={FORUM_TAGS}
            selectedTags={selectedTags}
            onToggleTag={handleToggleTag}
            onClear={handleClearFilters}
          />
          <Button
            type="button"
            onClick={() => setIsFilterDialogOpen(false)}
            className="cursor-pointer rounded-xl bg-sky-500 text-white hover:bg-sky-600"
          >
            Show {filteredQuestions.length} Questions
          </Button>
        </DialogContent>
      </Dialog>

      <AskQuestionDialog
        open={isAskDialogOpen}
        onOpenChange={setIsAskDialogOpen}
        tags={FORUM_TAGS}
        onSubmit={handleCreateQuestion}
      />
    </main>
  );
}
