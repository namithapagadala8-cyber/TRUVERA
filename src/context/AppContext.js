import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [userRole, setUserRole] = useState(null); // 'student', 'company', 'non-coding'
  const [userName, setUserName] = useState('');
  const [userEmail, setUserEmail] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [progress, setProgress] = useState(35);
  const [completedTasks, setCompletedTasks] = useState([
    { id: 1, title: 'HTML5 Semantic Layout', date: '2023-10-15', score: 95 },
    { id: 2, title: 'CSS Flexbox Mastery', date: '2023-10-18', score: 88 }
  ]);
  const [manualTasks, setManualTasks] = useState([]);
  const [extraDetails, setExtraDetails] = useState('');

  const [activeTask, setActiveTask] = useState({
    id: 3,
    title: "React Interactive Task Board",
    type: "React",
    difficulty: "Medium",
    overview: "Build a real-time collaborative Task Board using Context API and Hooks.",
    requirements: [
      "Implement Drag and Drop functionality",
      "Use Context API for state management",
      "Persist data to LocalStorage",
      "Add Search and Filter by priority"
    ],
    notes: "Focus on performance optimization when rendering large lists."
  });

  const value = {
    userRole, setUserRole,
    userName, setUserName,
    userEmail, setUserEmail,
    isLoggedIn, setIsLoggedIn,
    progress, setProgress,
    completedTasks, setCompletedTasks,
    manualTasks, setManualTasks,
    extraDetails, setExtraDetails,
    activeTask, setActiveTask
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = () => useContext(AppContext);
