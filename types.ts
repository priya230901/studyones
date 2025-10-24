export type AchievementId = 'FIRST_STEPS' | 'CURIOUS_MIND' | 'KNOWLEDGE_SEEKER' | 'CONSISTENT_LEARNER';

export interface Badge {
  id: AchievementId;
  name: string;
  description: string;
  icon: string;
}

export interface User {
  id: number;
  name: string;
  avatar: string;
  points: number;
  questionsAsked: number;
  lastMessageTimestamp: number | null;
  messageTimestamps: number[];
  badges: AchievementId[];
}

export interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  modelVersion?: string;
}

export type View = 'chat' | 'profile' | 'leaderboard' | 'settings';

export interface ToastNotification {
  id: number;
  badge: Badge;
}

export type Theme = 'light' | 'dark';
