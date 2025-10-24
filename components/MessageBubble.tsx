import React from 'react';
import { marked } from 'marked';
import { Message } from '../types';

interface MessageBubbleProps {
  message: Message;
}

const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.sender === 'user';
  const bubbleClasses = isUser
    ? 'bg-blue-500 text-white self-end rounded-l-2xl rounded-tr-2xl'
    : 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white self-start rounded-r-2xl rounded-tl-2xl';
  const wrapperClasses = isUser ? 'flex justify-end' : 'flex justify-start';

  const avatar = isUser ? '🧑‍🎓' : '🎓';
  const cleanModelVersion = message.modelVersion?.split('/')?.pop();
  
  const createMarkup = (text: string) => {
    // Basic sanitization, although marked sanitizes by default.
    // This is just an extra layer.
    const sanitizedText = text.replace(/<script.*?>.*?<\/script>/gi, '');
    const rawMarkup = marked.parse(sanitizedText, { breaks: true, gfm: true });
    return { __html: rawMarkup as string };
  };

  return (
    <div className={`${wrapperClasses} w-full animate-fade-in`}>
      <div className={`flex items-start gap-2.5 max-w-xl ${isUser ? 'flex-row-reverse' : ''}`}>
        <div className="text-3xl flex-shrink-0 mt-1">{avatar}</div>
        <div className={`px-4 py-3 rounded-2xl shadow-md ${bubbleClasses}`}>
          {isUser ? (
             <p className="text-sm font-normal whitespace-pre-wrap">{message.text}</p>
          ) : (
            <div className="markdown-content text-sm" dangerouslySetInnerHTML={createMarkup(message.text)}></div>
          )}
         
          {!isUser && cleanModelVersion && (
            <p className="text-xs text-gray-400 dark:text-gray-500 mt-2 text-right opacity-75">
              {cleanModelVersion}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
