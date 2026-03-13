export interface WrongAnswer {
  text: string;
  reason: string;
}

export interface Question {
  id: number;
  title: string;
  tags: string[];
  correct: {
    text: string;
  };
  wrong: WrongAnswer[];
}

export interface OptionInfo {
  text: string;
  isCorrect: boolean;
  reason: string;
}

export type OptionState = "neutral" | "correct" | "wrong";

export interface QuestionStat {
  attempts: number;
  correct: number;
}

export type StatsRecord = Record<string, QuestionStat>;

export type TabId = "practice" | "browse" | "stats";
