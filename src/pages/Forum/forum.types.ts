export type ForumSortOption = "newest" | "oldest" | "viewed" | "voted";

export interface ForumQuestion {
  id: string;
  title: string;
  description: string;
  authorName: string;
  authorInitial: string;
  createdAt: string;
  createdAtTimestamp: number;
  tags: string[];
  score: number;
  repliesCount: number;
  viewsCount: number;
}

export interface NewForumQuestion {
  title: string;
  description: string;
  tag: string;
}

export interface ForumAnswer {
  id: string;
  questionId: string;
  authorName: string;
  authorAvatar?: string;
  authorInitial: string;
  createdAt: string;
  createdAtTimestamp: number;
  content: string;
  score: number;
}
