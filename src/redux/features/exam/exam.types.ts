// 1. AI MCQ Generate Types
export type AiModelMode = "AUTO" | "FAST" | "BALANCED" | "ADVANCED";
export type AiProvider =
  | "AUTO"
  | "GEMINI"
  | "GROQ"
  | "OPENROUTER";
export type AiModelStatus =
  | "RECOMMENDED"
  | "FAST"
  | "BALANCED"
  | "ADVANCED"
  | "FALLBACK"
  | "AUTO";

export interface IAiProviderModel {
  id: string;
  label: string;
  description: string;
  status: AiModelStatus;
}

export interface IAiProviderOption {
  id: Exclude<AiProvider, "AUTO">;
  label: string;
  description: string;
  models: IAiProviderModel[];
}

export interface IGetAiProvidersResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IAiProviderOption[];
}

export interface IGenerateAiMcqPayload {
  title: string;
  classLevel: number;
  subject: string;
  chapterCode: string;
  topic: string;
  count: number;
  modelMode: AiModelMode;
  provider: AiProvider;
  model?: string;
}

export interface IGeneratedQuestion {
  id: string;
  questionOrder: number;
  question: string;
  options: Record<string, string>;
}

export interface IGeneratedMcqSet {
  id: string;
  title: string;
  subject?: string;
  chapter?: string;
  durationMinutes?: number;
  type: "AI_GENERATED" | "SCHEDULED";
  creditsSpent: number;
  requestedModelMode?: AiModelMode;
  requestedProvider?: AiProvider;
  requestedModel?: string;
  actualProvider?: Exclude<AiProvider, "AUTO">;
  actualModel?: string;
  fallbackUsed?: boolean;
  providerAttemptCount?: number;
  questions: IGeneratedQuestion[];
}

export interface IGenerateAiMcqResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IGeneratedMcqSet;
}

// 2. Exam Submit Types
export interface IExamSubmitAnswer {
  questionId: string;
  selectedOption: string;
}

export interface ISubmitExamAttemptPayload {
  setId: string;
  answers: IExamSubmitAnswer[];
}

export interface IExamQuestionReview {
  questionId: string;
  questionOrder: number;
  question: string;
  options: Record<string, string>;
  selectedOption: string;
  correctOption: string;
  isCorrect: boolean;
  explanation: string;
}

export interface IExamResultSummary {
  score: number;
  totalScore: number;
  correctAnswers: number;
  wrongAnswers: number;
  accuracy: number;
}

export interface IExamResultData {
  attemptId: string;
  setId: string;
  title: string;
  subject: string;
  classLevel: number;
  submittedAt: string;
  summary: IExamResultSummary;
  questions: IExamQuestionReview[];
}

export interface ISubmitExamAttemptResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IExamResultData;
}

// 3. Exam History Types
export type ExamHistoryFilterType = "ALL" | "SCHEDULED" | "AI_GENERATED";

export interface IExamHistoryQueryArgs {
  type?: ExamHistoryFilterType;
}

export interface IExamHistoryItem {
  attemptId: string;
  setId: string;
  type: "SCHEDULED" | "AI_GENERATED";
  title: string;
  subject: string;
  classLevel: number | string;
  score: number;
  totalScore: number;
  accuracy: number;
  submittedAt: string;
}

export interface IExamHistoryMeta {
  total: number;
  counts: {
    all: number;
    scheduled: number;
    aiGenerated: number;
  };
}

export interface IExamHistoryResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta: IExamHistoryMeta;
  data: IExamHistoryItem[];
}

// 4. Saved Exam Result / Revision Types
export interface IExamResultResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IExamResultData;
}

// ==========================================
// 5. Scheduled Exam & Model Tests Types
// ==========================================

export interface IGetScheduledExamsArgs {
  searchTerm?: string;
  subject?: string;
  classLevel?: string;
  status?: "all" | "upcoming" | "ongoing" | "ended" | "anytime" | string;
  sortBy?: "createdAt" | "title" | "durationMinutes" | "startTime" | string;
  sortOrder?: "asc" | "desc";
  page?: number;
  limit?: number;
}

export interface IScheduledExamItem {
  id: string;
  title: string;
  subject: string;
  classLevel: string | number;
  type: string;
  durationMinutes: number;
  status: "Upcoming" | "Ongoing" | "Ended" | "Anytime" | string;
  progressPercent?: number;
  startTime?: string | null;
  endTime?: string | null;
  isPublished?: boolean;
  totalQuestions: number;
  totalRegistrations?: number;
  createdAt: string;
}

export interface IScheduledExamsMeta {
  page: number;
  limit: number;
  total: number;
  totalPage: number;
}

export interface IGetScheduledExamsResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta?: IScheduledExamsMeta;
  data: IScheduledExamItem[];
}

// Question shape returned for taking scheduled exams (anti-cheating masked)
export interface IScheduledExamQuestion {
  questionOrder: number;
  id: string;
  question: string;
  options: Record<string, string>;
  chapter?: string;
}

export interface IExamRuleItem {
  title: string;
  description: string;
}

export interface IAboutExamDetails {
  chapter?: string;
  examType?: string;
  formatInstructions?: string[];
}

export interface ISessionWindowDetails {
  status?: string;
  questions?: string;
  duration?: string;
  startTime?: string | null;
  endTime?: string | null;
}

export interface IScheduledExamStudentStatus {
  isRegistered?: boolean;
  registeredAt?: string;
  hasAttempted?: boolean;
  isSubmitted?: boolean;
  score?: number | null;
  attemptId?: string | null;
  canStart?: boolean;
}

export interface IScheduledExamDetails {
  id: string;
  title: string;
  subtitle?: string;
  subject: string;
  chapter?: string;
  classLevel: number | string;
  durationMinutes: number;
  totalMarks?: number;
  totalQuestions?: number;
  type?: string;
  status?: string;
  startTime?: string | null;
  endTime?: string | null;
  isPublished?: boolean;
  totalRegistrations?: number;
  examRules?: IExamRuleItem[];
  aboutExam?: IAboutExamDetails;
  sessionWindow?: ISessionWindowDetails;
  studentStatus?: IScheduledExamStudentStatus | null;
  questions?: IScheduledExamQuestion[];
  topics?: string[];
  description?: string;
  objectives?: string[];
}

export interface IGetScheduledExamByIdResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IScheduledExamDetails;
}

// Admin Scheduled Exam Creation Payload
export interface ICreateScheduledExamQuestionPayload {
  question: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctOption: string;
  explanation?: string;
  chapter: string;
}

export interface ICreateScheduledExamPayload {
  title: string;
  classLevel: number | string;
  subject: string;
  chapter?: string;
  startTime?: string | null;
  endTime?: string | null;
  durationMinutes: number;
  isPublished?: boolean;
  questions: ICreateScheduledExamQuestionPayload[];
}

export interface ICreateScheduledExamResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    id: string;
    title: string;
    classLevel: number | string;
    subject: string;
    startTime?: string | null;
    endTime?: string | null;
    durationMinutes: number;
    isPublished?: boolean;
    totalQuestions: number;
  };
}

// 6. Scheduled Exam Registration Types
export interface IRegisterScheduledExamResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    examId: string;
    studentId?: string;
    isRegistered: boolean;
    registeredAt?: string;
  };
}

// 7. Scheduled Exam Leaderboard Types
export interface ILeaderboardParticipant {
  rank: number;
  userId: string;
  name: string;
  avatar?: string;
  score: number;
  totalScore: number;
  accuracy: number;
  timeSpentSeconds?: number;
  submittedAt: string;
}

export interface IMyRankDetails {
  rank: number;
  score: number;
  totalScore: number;
  accuracy: number;
  timeSpentSeconds?: number;
  totalParticipants: number;
}

export interface IGetScheduledExamLeaderboardResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: {
    examId: string;
    title: string;
    totalParticipants: number;
    leaderboard: ILeaderboardParticipant[];
    myRank?: IMyRankDetails | null;
  };
}

export interface IGetScheduledExamLeaderboardArgs {
  id: string;
  page?: number;
  limit?: number;
}

// 8. Admin Update & Delete Scheduled Exam Types
export interface IUpdateScheduledExamPayload {
  id: string;
  data: Partial<ICreateScheduledExamPayload>;
}

export interface IUpdateScheduledExamResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data: IScheduledExamDetails;
}

export interface IDeleteScheduledExamResponse {
  statusCode: number;
  success: boolean;
  message: string;
  data?: any;
}

// 9. Global Leaderboard Types
export interface IGlobalLeaderboardMyStats {
  rank: number;
  rankDisplay: string;
  studentName: string;
  classLevel?: string;
  percentileText?: string;
  totalTests: number;
  totalTestsDisplay: string;
  avgAccuracy: number;
  avgAccuracyDisplay: string;
  totalPoints: number;
  totalPointsDisplay: string;
}

export interface IGlobalLeaderboardParticipant {
  rank: number;
  rankDisplay: string;
  studentId: string;
  studentName: string;
  studentAvatar?: string | null;
  institution?: string | null;
  score: number;
  totalMarks: number;
  scoreDisplay: string;
  accuracy: number;
  accuracyDisplay: string;
  timeTakenSeconds: number;
  timeTakenDisplay: string;
  isCurrentUser: boolean;
}

export interface IGetGlobalLeaderboardArgs {
  classLevel?: string;
  subject?: string;
  page?: number;
  limit?: number;
}

export interface IGetGlobalLeaderboardResponse {
  statusCode: number;
  success: boolean;
  message: string;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPage: number;
  };
  data: {
    myStats?: IGlobalLeaderboardMyStats | null;
    meritList: IGlobalLeaderboardParticipant[];
  };
}

