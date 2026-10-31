export type TExamStatus = "DRAFT" | "SCHEDULED" | "LIVE" | "COMPLETED";

export interface IQuestionOption {
  id: "A" | "B" | "C" | "D";
  text: string;
}

export interface IExamQuestion {
  id: string;
  questionText: string;
  questionImage?: string;
  options: IQuestionOption[];
  correctOption: "A" | "B" | "C" | "D" | "";
  marks: number;
  explanation?: string;
}

export interface IScheduledExam {
  id: string;
  title: string;
  classLevel: "Class 8" | "Class 9-10" | "Class 11-12";
  subject: string;
  paper?: "1st Paper" | "2nd Paper";
  chapter?: string;
  startAt: string; // ISO datetime
  endAt: string;   // ISO datetime
  durationMinutes: number;
  negativeMark: number;
  status: TExamStatus;
  isPublished: boolean;
  totalParticipants?: number;
  questions: IExamQuestion[];
}