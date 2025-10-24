import React from 'react';
import { User, View } from '../types';

interface HeaderProps {
    user: User | null;
    currentView: View;
    setCurrentView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ user, currentView, setCurrentView }) => {
  const NavButton: React.FC<{view: View, label: string}> = ({ view, label }) => {
    const isActive = currentView === view;
    return (
        <button 
            onClick={() => setCurrentView(view)}
            className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive ? 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-white' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'}`}
        >
            {label}
        </button>
    )
  }

  return (
    <header className="bg-white dark:bg-gray-800 shadow-md p-4 flex items-center justify-between z-10 flex-wrap gap-2">
        <div className="flex items-center space-x-3">
            <div className="text-3xl">💡</div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                StudyOne
            </h1>
        </div>

        <nav className="flex items-center space-x-1 md:space-x-2">
            <NavButton view="chat" label="Chat" />
            <NavButton view="profile" label="Profile" />
            <NavButton view="leaderboard" label="Leaderboard" />
            <NavButton view="settings" label="Settings" />
        </nav>

        {user && (
            <div className="flex items-center space-x-2 text-sm font-semibold bg-yellow-100 dark:bg-yellow-800/50 text-yellow-800 dark:text-yellow-200 rounded-full px-3 py-1">
                <span className="text-yellow-500">⭐</span>
                <span>{user.points.toLocaleString()}</span>
            </div>
        )}
    </header>
  );
};

export default Header;