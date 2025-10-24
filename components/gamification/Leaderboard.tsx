import React from 'react';
import { User } from '../../types';

interface LeaderboardProps {
  users: User[];
  currentUser: User;
}

const Leaderboard: React.FC<LeaderboardProps> = ({ users, currentUser }) => {
    const sortedUsers = [...users.filter(u => u.id !== currentUser.id), currentUser]
        .sort((a, b) => b.points - a.points);

    const rankColors = [
        'text-yellow-400', // 1st
        'text-gray-400',   // 2nd
        'text-orange-400', // 3rd
    ];

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold p-6 border-b border-gray-200 dark:border-gray-700">Leaderboard</h2>
        <ul>
          {sortedUsers.map((user, index) => (
            <li key={user.id} className={`flex items-center p-4 space-x-4 ${user.id === currentUser.id ? 'bg-blue-50 dark:bg-blue-900/50 ring-2 ring-blue-500' : ''} border-b border-gray-200 dark:border-gray-700 last:border-b-0`}>
              <div className={`w-10 text-center text-xl font-bold ${rankColors[index] || 'text-gray-500 dark:text-gray-400'}`}>
                {index + 1}
              </div>
              <div className="text-4xl">{user.avatar}</div>
              <div className="flex-1">
                <p className="font-semibold">{user.id === currentUser.id ? `${user.name} (You)` : user.name}</p>
                <p className="text-sm text-yellow-600 dark:text-yellow-400 font-semibold">{user.points.toLocaleString()} Points</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Leaderboard;
