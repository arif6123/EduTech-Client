export type TExamStatus = "DRAFT" | "SCHEDULED" | "LIVE" | "COMPLETED";

export interface IQuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
}

export interface IExamQuestion {
  id: string;
  questionText: string;
  chapter?: string;
  questionImage?: string;
  options: IQuestionOption[];
  correctOption: "A" | "B" | "C" | "D" | "";
  marks: number;
  explanation?: string;
}

export interface IScheduledExam {
  id: string;
  title: string;
  classLevel: "Class 8" | "Class 9-10" | "Class 11-12" | string;
  subject: string;
  paper?: "1st Paper" | "2nd Paper";
  chapter?: string;
  startAt: string; // ISO datetime or empty string for anytime
  endAt: string;   // ISO datetime or empty string for anytime
  durationMinutes: number;
  negativeMark: number;
  status: TExamStatus;
  isPublished: boolean;
  totalParticipants?: number;
  questionsCount?: number;
  isServerItem?: boolean;
  questions: IExamQuestion[];
}
