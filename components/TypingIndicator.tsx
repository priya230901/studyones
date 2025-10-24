
import React from 'react';

const TypingIndicator: React.FC = () => {
  return (
    <div className="flex justify-start">
      <div className="bg-white dark:bg-gray-700 px-4 py-3 rounded-2xl shadow-md flex items-center space-x-2">
        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-0"></span>
        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-150"></span>
        <span className="h-2 w-2 bg-gray-400 rounded-full animate-bounce delay-300"></span>
      </div>
    </div>
  );
};

export default TypingIndicator;
