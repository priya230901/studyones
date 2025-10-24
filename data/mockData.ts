import { User } from '../types';

export const initialUser: User = {
  id: 1,
  name: 'Priya',
  avatar: '🧑‍🎓',
  points: 560,
  questionsAsked: 0,
  lastMessageTimestamp: null,
  messageTimestamps: [],
  badges: [],
};

export const leaderboardUsers: User[] = [
  { id: 101, name: 'Bella', avatar: '👩‍🏫', points: 1250, questionsAsked: 125, messageTimestamps: [], lastMessageTimestamp: null, badges: ['KNOWLEDGE_SEEKER', 'CONSISTENT_LEARNER', 'CURIOUS_MIND', 'FIRST_STEPS'] },
  { id: 102, name: 'Charlie', avatar: '👨‍🔬', points: 1100, questionsAsked: 110, messageTimestamps: [], lastMessageTimestamp: null, badges: ['KNOWLEDGE_SEEKER', 'CURIOUS_MIND', 'FIRST_STEPS'] },
  { id: 103, name: 'Dana', avatar: '👩‍🎨', points: 980, questionsAsked: 98, messageTimestamps: [], lastMessageTimestamp: null, badges: ['KNOWLEDGE_SEEKER', 'CURIOUS_MIND', 'FIRST_STEPS'] },
  { id: 104, name: 'Evan', avatar: '👨‍🚀', points: 850, questionsAsked: 85, messageTimestamps: [], lastMessageTimestamp: null, badges: ['CURIOUS_MIND', 'FIRST_STEPS'] },
  { id: 105, name: 'Fiona', avatar: '👩‍💻', points: 720, questionsAsked: 72, messageTimestamps: [], lastMessageTimestamp: null, badges: ['CURIOUS_MIND', 'FIRST_STEPS'] },
];