// User Types
export interface User {
  _id: string;
  email: string;
  name: string;
  grade: number;
  board: 'NCERT';
  avatar?: string;
  preferences: {
    learningMode: 'visual' | 'auditory' | 'kinesthetic';
    language: 'en' | 'hi';
    notifications: boolean;
  };
  parentEmail?: string;
  createdAt: Date;
  lastActive: Date;
}

// Subject Types
export interface Chapter {
  chapterId: string;
  title: string;
  sequence: number;
  dependencies: string[];
  pdfUrl: string;
  duration: number;
  concepts: string[];
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Subject {
  _id: string;
  name: string;
  grade: number;
  board: string;
  icon: string;
  color: string;
  chapters: Chapter[];
}

// Progress Types
export interface QuizScore {
  date: Date;
  score: number;
  totalQuestions: number;
  timeTaken: number;
}

export interface ChapterProgress {
  pdfReadPercentage: number;
  completedTools: string[];
  timeSpent: number;
  lastAccessed: Date;
  completed: boolean;
  masteryLevel: number;
}

export interface UserProgress {
  _id: string;
  userId: string;
  subjectId: string;
  chapterId: string;
  progress: ChapterProgress;
  quizScores: QuizScore[];
  flashcardsReviewed: number;
  chatInteractions: number;
  aiGuruSessions: number;
}

// Chat Types
export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  context?: string;
}

export interface ChatHistory {
  _id: string;
  userId: string;
  subjectId: string;
  chapterId: string;
  messages: ChatMessage[];
  createdAt: Date;
  updatedAt: Date;
}

// Flashcard Types
export interface Flashcard {
  question: string;
  answer: string;
  difficulty: 'easy' | 'medium' | 'hard';
  concept: string;
  image?: string;
}

export interface FlashcardDeck {
  _id: string;
  chapterId: string;
  subjectId: string;
  cards: Flashcard[];
  isGenerated: boolean;
  generatedBy: 'AI' | 'manual';
}

// Quiz Types
export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  concept: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface Quiz {
  _id: string;
  chapterId: string;
  subjectId: string;
  questions: QuizQuestion[];
  timeLimit?: number;
  passingScore: number;
}

// Achievement Types
export interface Badge {
  name: string;
  description: string;
  icon: string;
  earnedAt: Date;
  category: 'consistency' | 'mastery' | 'exploration';
}

export interface Achievement {
  _id: string;
  userId: string;
  badges: Badge[];
  streaks: {
    current: number;
    longest: number;
    lastActive: Date;
  };
  milestones: Array<{
    type: string;
    value: number;
    achievedAt: Date;
  }>;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Dashboard Types
export interface DashboardStats {
  totalTimeSpent: number;
  chaptersCompleted: number;
  quizzesTaken: number;
  avgQuizScore: number;
  currentStreak: number;
  masteryLevel: number;
}
