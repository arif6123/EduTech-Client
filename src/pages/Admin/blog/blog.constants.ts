export const CATEGORIES = [
  "All",
  "Technology",
  "Study Tips",
  "Career & Future",
  "Education News",
  "Others",
] as const;

export type BlogCategory = (typeof CATEGORIES)[number];
