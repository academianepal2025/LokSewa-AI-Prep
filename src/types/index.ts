export interface UserDocument {
  uid: string;
  name: string;
  email: string;
  photoURL: string;
  role: 'free' | 'premium' | 'admin';
  streak: number;
  lastActive: any; // Firestore Timestamp
  createdAt: any; // Firestore Timestamp
}

export interface Workspace {
  id: string;
  name: string;
  createdAt: any;
}

export interface Syllabus {
  id: string;
  title: string;
  parsedStructure: any;
  createdAt: any;
}

export interface Topic {
  id: string;
  subject: string;
  difficulty: string;
  estHours: number;
}

export interface StudyPlan {
  id: string;
  dailyPlans: any[];
  createdAt: any;
}

export interface Note {
  id: string;
  mode: 'short' | 'detailed' | 'revision' | 'exam_focused';
  content: string;
  createdAt: any;
}

export interface Flashcard {
  id: string;
  front: string;
  back: string;
  nextReview: any;
  repetitions: number;
  ease: number;
  interval: number;
}

export interface Quiz {
  id: string;
  title: string;
  questions: Question[];
  createdAt: any;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface CreditWallet {
  uid: string;
  balance: number;
  monthlyAllocation: number;
  cycleStart: any;
}

export interface Progress {
  id: string;
  userId: string;
  topicId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  completedAt?: any;
}
