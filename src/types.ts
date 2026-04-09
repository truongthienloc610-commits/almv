export interface Subject {
  id: string;
  name: string;
  color: string;
  targetHours: number;
  completedHours: number;
}

export interface StudySession {
  id: string;
  subjectId: string;
  date: string;
  durationMinutes: number;
  notes?: string;
}

export interface DailyGoal {
  id: string;
  title: string;
  completed: boolean;
  subjectId?: string;
}

export interface UserProfile {
  name: string;
  grade: string;
  level?: string;
  goals: string[];
  studyTime?: string;
  onboardingCompleted: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  timestamp: number;
}
