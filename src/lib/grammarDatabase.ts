// Master German Grammar Database (A1 to B1 Syllabus - 32 Topics)
import grammarData from "./grammarDatabase.json";

export interface GrammarExample {
  german: string;
  english: string;
  urdu: string;
}

export interface QuizQuestion {
  sentence: string;
  choices: string[];
  correct: string;
  explanation: string;
}

export interface GrammarRule {
  id: string;
  title: string;
  level: "A1" | "A2" | "B1";
  category: string;
  formula: string;
  explanation: string;
  urduExplanation: string;
  examples: GrammarExample[];
  quiz?: QuizQuestion[];
}

export const GRAMMAR_DATABASE: GrammarRule[] = grammarData as unknown as GrammarRule[];
