import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ChatWindow from './components/ChatWindow';
import ChatInput from './components/ChatInput';
import Profile from './components/gamification/Profile';
import Leaderboard from './components/gamification/Leaderboard';
import Settings from './components/Settings';
import Toast from './components/gamification/Toast';
import { Message, User, View, ToastNotification, Badge, AchievementId, Theme } from './types';
import { getTutorResponse } from './services/geminiService';
import { initialUser, leaderboardUsers } from './data/mockData';
import { ACHIEVEMENTS } from './data/achievements';

const App: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [user, setUser] = useState<User>(initialUser);
  const [currentView, setCurrentView] = useState<View>('chat');
  const [toasts, setToasts] = useState<ToastNotification[]>([]);
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'light');

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Initial message from AI tutor
  useEffect(() => {
    setIsLoading(true);
    getTutorResponse("Hello!").then(response => {
        setMessages([{
            id: 'initial-ai-message',
            text: response.text,
            sender: 'ai',
            modelVersion: response.modelVersion,
        }]);
        setIsLoading(false);
    });
  }, []);

  const checkForAchievements = (updatedUser: User): Badge[] => {
    const newBadges: Badge[] = [];
    const now = Date.now();

    const checkAndAdd = (id: AchievementId, condition: boolean) => {
        if (condition && !updatedUser.badges.includes(id)) {
            newBadges.push(ACHIEVEMENTS[id]);
            updatedUser.badges.push(id);
        }
    };

    checkAndAdd('FIRST_STEPS', updatedUser.questionsAsked >= 1);
    checkAndAdd('CURIOUS_MIND', updatedUser.questionsAsked >= 5);
    checkAndAdd('KNOWLEDGE_SEEKER', updatedUser.questionsAsked >= 15);
    
    const recentTimestamps = updatedUser.messageTimestamps.filter(ts => now - ts < 60000);
    if (recentTimestamps.length >= 3) {
        checkAndAdd('CONSISTENT_LEARNER', true);
    }
    
    return newBadges;
  };
  
  const addToast = (badge: Badge) => {
      const newToast: ToastNotification = { id: Date.now(), badge };
      setToasts(prevToasts => [...prevToasts, newToast]);
  };

  const dismissToast = (id: number) => {
      setToasts(prevToasts => prevToasts.filter(toast => toast.id !== id));
  };

  const handleSendMessage = async (text: string) => {
    const userMessage: Message = { id: Date.now().toString(), text, sender: 'user' };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    const now = Date.now();
    const updatedUser = { ...user, 
        points: user.points + 10,
        questionsAsked: user.questionsAsked + 1,
        lastMessageTimestamp: now,
        messageTimestamps: [...user.messageTimestamps, now],
    };

    const newBadges = checkForAchievements(updatedUser);
    setUser(updatedUser);
    newBadges.forEach(addToast);

    try {
      const aiResponse = await getTutorResponse(text);
      const aiMessage: Message = { 
        id: (Date.now() + 1).toString(), 
        text: aiResponse.text, 
        sender: 'ai',
        modelVersion: aiResponse.modelVersion,
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error("Failed to get AI response:", error);
      const errorMessage: Message = { id: (Date.now() + 1).toString(), text: "Oops! Something went wrong. Please try again.", sender: 'ai' };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetProgress = () => {
    setUser({ ...initialUser, id: user.id, name: user.name }); 
  };
  
  const handleUpdateName = (newName: string) => {
    setUser(prevUser => ({...prevUser, name: newName}));
  };

  const renderView = () => {
    switch (currentView) {
      case 'profile':
        return <Profile user={user} />;
      case 'leaderboard':
        return <Leaderboard users={leaderboardUsers} currentUser={user} />;
      case 'settings':
        return <Settings user={user} onUpdateName={handleUpdateName} onResetProgress={handleResetProgress} theme={theme} onSetTheme={setTheme} />;
      case 'chat':
      default:
        return (
          <>
            <ChatWindow messages={messages} isLoading={isLoading} />
            <ChatInput onSendMessage={handleSendMessage} isLoading={isLoading} />
          </>
        );
    }
  };

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white">
      <Header user={user} currentView={currentView} setCurrentView={setCurrentView} />
      <main className="flex-1 flex flex-col overflow-hidden">
        {renderView()}
      </main>
      
      <div className="fixed top-5 right-5 z-50 space-y-2">
        {toasts.map(toast => (
          <Toast key={toast.id} toast={toast} onDismiss={dismissToast} />
        ))}
      </div>
    </div>
  );
};

export default App;
