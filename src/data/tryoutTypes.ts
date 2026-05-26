// Shared types for tryout data to avoid circular dependencies

export interface TryoutQuestion {
  id: number;
  type: 'twk' | 'tiu' | 'tkp';
  question: string;
  options: { key: string; text: string; score?: number }[];
  correctAnswer: string;
  explanation: string;
  passage?: string;
  videoId?: string;
}

export interface TryoutPackage {
  id: string;
  title: string;
  description: string;
  questions: TryoutQuestion[];
}

// Exam configuration for 100 questions
export const examConfig = {
  twk: { count: 16, passingScore: 65, maxScore: 80, timePerQuestion: 90 },
  tiu: { count: 74, passingScore: 80, maxScore: 370, timePerQuestion: 90 },
  tkp: { count: 10, passingScore: 36, maxScore: 50, timePerQuestion: 70 },
  total: { count: 100, passingScore: 181, maxScore: 500, time: 100 * 60 }
};
