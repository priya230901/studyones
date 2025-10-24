import React, { useState } from 'react';
import { User, Theme } from '../types';

interface SettingsProps {
  user: User;
  onUpdateName: (name: string) => void;
  onResetProgress: () => void;
  theme: Theme;
  onSetTheme: (theme: Theme) => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdateName, onResetProgress, theme, onSetTheme }) => {
  const [name, setName] = useState(user.name);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setName(e.target.value);
  };

  const handleNameSave = () => {
    if (name.trim()) {
      onUpdateName(name.trim());
      alert('Name updated!');
    }
  };

  const handleResetClick = () => {
    setShowConfirm(true);
  };

  const handleConfirmReset = () => {
    onResetProgress();
    setShowConfirm(false);
    alert('Your progress has been reset.');
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 space-y-8">
        <h2 className="text-2xl font-bold border-b border-gray-200 dark:border-gray-700 pb-4">Settings</h2>

        {/* Name Change Section */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium text-gray-700 dark:text-gray-300">Display Name</label>
          <div className="flex space-x-2">
            <input
              id="name"
              type="text"
              value={name}
              onChange={handleNameChange}
              className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={handleNameSave}
              className="px-4 py-2 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-300"
            >
              Save
            </button>
          </div>
        </div>

        {/* Theme Toggle Section */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300">Theme</label>
          <div className="flex items-center space-x-4 p-2 bg-gray-100 dark:bg-gray-700/50 rounded-md">
            <button onClick={() => onSetTheme('light')} className={`flex-1 p-2 rounded-md text-sm font-medium ${theme === 'light' ? 'bg-white shadow text-blue-700' : 'text-gray-600'}`}>
              Light
            </button>
            <button onClick={() => onSetTheme('dark')} className={`flex-1 p-2 rounded-md text-sm font-medium ${theme === 'dark' ? 'bg-gray-900 shadow text-white' : 'text-gray-600'}`}>
              Dark
            </button>
          </div>
        </div>

        {/* Reset Progress Section */}
        <div className="border-t border-red-200 dark:border-red-900/50 pt-6">
          <h3 className="text-lg font-semibold text-red-600 dark:text-red-400">Danger Zone</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">This action cannot be undone. This will reset your points and achievements.</p>
          {!showConfirm ? (
            <button
              onClick={handleResetClick}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
            >
              Reset Progress
            </button>
          ) : (
            <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/30 rounded-lg space-y-4">
              <p className="font-semibold text-red-700 dark:text-red-300">Are you sure you want to reset all your progress?</p>
              <div className="flex space-x-3">
                <button onClick={handleConfirmReset} className="px-4 py-2 bg-red-600 text-white rounded-md font-semibold hover:bg-red-700">Yes, Reset</button>
                <button onClick={() => setShowConfirm(false)} className="px-4 py-2 bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-gray-200 rounded-md font-medium hover:bg-gray-300 dark:hover:bg-gray-500">Cancel</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;
