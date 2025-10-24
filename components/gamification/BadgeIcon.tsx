import React from 'react';
import { Badge } from '../../types';

interface BadgeIconProps {
  badge: Badge;
}

const BadgeIcon: React.FC<BadgeIconProps> = ({ badge }) => {
  return (
    <div className="flex flex-col items-center text-center p-2 bg-gray-100 dark:bg-gray-700/50 rounded-lg transition-transform hover:scale-105" title={`${badge.name}: ${badge.description}`}>
      <span className="text-4xl">{badge.icon}</span>
      <span className="text-xs font-semibold mt-1">{badge.name}</span>
    </div>
  );
};

export default BadgeIcon;
