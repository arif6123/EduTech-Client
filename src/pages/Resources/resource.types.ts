export type TResourceType = "HANDNOTE" | "FORMULA_SHEET" | "QUESTION_BANK";

export interface IResource {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  thumbnail?: string;
  classLevel: "Class 8" | "Class 9-10" | "Class 11-12";
  subject: string;
  paper?: "1st Paper" | "2nd Paper";
  chapter?: string;
  syllabusYear?: number;
  type: TResourceType;
  authorName?: string;
  pageCount?: number;
  isVerified: boolean;
  isPublished: boolean;
  downloadCount: number;
  linkedCourseIds?: string[];
  updatedAt: string;
}

