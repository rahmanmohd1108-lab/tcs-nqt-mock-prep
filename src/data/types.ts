export interface Question {
  id: string;
  year: number;
  section: 'verbal' | 'aptitude' | 'reasoning';
  topic: string;
  questionText: string;
  options: [string, string, string, string];
  correctAnswer: number;
  solution1: string;
  solution2: string;
}

export interface ExamResult {
  id: string;
  date: string;
  mode: 'full' | 'section' | 'quick' | 'year-wise';
  selectedYear: number | 'all';
  selectedSection: 'all' | 'verbal' | 'aptitude' | 'reasoning';
  totalQuestions: number;
  correctAnswers: number;
  incorrectAnswers: number;
  unanswered: number;
  timeTaken: number;
  answers: Record<string, number>;
  timePerQuestion: Record<string, number>;
  questions: Question[];
  sectionScores: {
    verbal: { correct: number; total: number };
    aptitude: { correct: number; total: number };
    reasoning: { correct: number; total: number };
  };
  topicScores: Record<string, { correct: number; total: number }>;
}

export type ViewType = 'home' | 'setup' | 'exam' | 'results' | 'profile' | 'review';
export type ExamMode = 'full' | 'section' | 'quick' | 'year-wise';
export type SectionType = 'all' | 'verbal' | 'aptitude' | 'reasoning';
