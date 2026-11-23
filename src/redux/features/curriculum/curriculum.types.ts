export interface ICurriculumChapter {
  chapterCode: string;
  chapterTitle: string;
  chapterTitleBn: string | null;
  chapterAliases: string[];
}

interface IApiResponse<T> {
  statusCode: number;
  success: boolean;
  message: string;
  data: T;
}

export type ICurriculumClassesResponse = IApiResponse<number[]>;
export type ICurriculumSubjectsResponse = IApiResponse<string[]>;
export type ICurriculumChaptersResponse = IApiResponse<ICurriculumChapter[]>;

export interface IValidateCurriculumTopicPayload {
  classLevel: number;
  subject: string;
  chapterCode: string;
  topic: string;
}

export interface IValidateCurriculumTopicResult {
  isValid: boolean;
  topSimilarity: number;
  chapter: ICurriculumChapter;
  matchedHeadings: string[];
}

export type IValidateCurriculumTopicResponse =
  IApiResponse<IValidateCurriculumTopicResult>;
