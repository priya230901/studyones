import { Badge, AchievementId } from '../types';

export const ACHIEVEMENTS: Record<AchievementId, Badge> = {
  FIRST_STEPS: {
    id: 'FIRST_STEPS',
    name: 'First Steps',
    description: 'Ask your first question.',
    icon: '🚀',
  },
  CURIOUS_MIND: {
    id: 'CURIOUS_MIND',
    name: 'Curious Mind',
    description: 'Ask 5 questions.',
    icon: '🧠',
  },
  KNOWLEDGE_SEEKER: {
    id: 'KNOWLEDGE_SEEKER',
    name: 'Knowledge Seeker',
    description: 'Ask 15 questions.',
    icon: '📚',
  },
  CONSISTENT_LEARNER: {
    id: 'CONSISTENT_LEARNER',
    name: 'Consistent Learner',
    description: 'Ask 3 questions in a minute.',
    icon: '🔥',
  },
};
