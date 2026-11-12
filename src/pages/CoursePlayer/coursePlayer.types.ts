export interface ILesson {
  id: string;
  title: string;
  duration: string;
  videoUrl?: string;
  isCompleted?: boolean;
  order?: number;
  isPreview?: boolean;
  durationSeconds?: number;
  sectionId?: string;
}

export interface IModule {
  id: string;
  moduleNumber: number;
  title: string;
  totalDuration: string;
  completedCount: number;
  totalCount: number;
  isCompleted?: boolean;
  lessons: ILesson[];
}

export interface INote {
  id: string;
  lessonId: string;
  timestamp: string;
  content: string;
  createdAt: string;
}

export type TPlayerTab = "NOTES" | "BOOKMARKS" | "COPYRIGHT";

export type TSidebarTab = "COURSE_LIST" | "AI_CHAT" | "TRANSCRIPT";

export interface IAIChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
}

export interface ITranscriptItem {
  id: string;
  time: string;
  seconds: number;
  text: string;
}
