import React from 'react';
import { User } from '../../types';
import { ACHIEVEMENTS } from '../../data/achievements';
import BadgeIcon from './BadgeIcon';

interface ProfileProps {
  user: User;
}

const Profile: React.FC<ProfileProps> = ({ user }) => {
  const earnedBadges = user.badges.map(badgeId => ACHIEVEMENTS[badgeId]);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
        <div className="flex flex-col sm:flex-row items-center sm:space-x-6 text-center sm:text-left">
          <span className="text-8xl mb-4 sm:mb-0">{user.avatar}</span>
          <div>
            <h2 className="text-3xl font-bold">{user.name}</h2>
            <p className="text-xl text-yellow-500 font-semibold mt-1">{user.points.toLocaleString()} Points</p>
            <p className="text-md text-gray-500 dark:text-gray-400 mt-1">{user.questionsAsked} questions asked</p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-xl font-semibold mb-4">Achievements</h3>
          {earnedBadges.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {earnedBadges.map(badge => (
                <BadgeIcon key={badge.id} badge={badge} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                <p className="text-gray-500 dark:text-gray-400">Start chatting to earn badges!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
