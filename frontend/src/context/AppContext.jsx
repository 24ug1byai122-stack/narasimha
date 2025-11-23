import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // --- THEME STATE ---
  const [theme, setTheme] = useState('dark');
  
  // --- GAMIFICATION STATE ---
  const [xp, setXp] = useState(0);
  const [focusTime, setFocusTime] = useState(0);
  const [habits, setHabits] = useState([]);
  
  // --- TOAST STATE ---
  const [toastMessage, setToastMessage] = useState(null);
  const showToast = (msg) => setToastMessage(msg);
  const closeToast = () => setToastMessage(null);

  // Theme Effect
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.classList.remove('light');
    } else {
      root.classList.add('light');
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));

  // Gamification Logic
  const addXp = (amount) => setXp(prev => prev + amount);
  const addFocusTime = (minutes) => setFocusTime(prev => prev + minutes);
  
  const calculateLevel = (currentXp) => {
    if (currentXp < 200) return { level: 1, title: "Novice", next: 200 };
    if (currentXp < 500) return { level: 2, title: "Apprentice", next: 500 };
    if (currentXp < 1000) return { level: 3, title: "Scholar", next: 1000 };
    return { level: 4, title: "Master", next: 2000 };
  };
  const levelInfo = calculateLevel(xp);

  // --- TIMER STATE ---
  const [timerState, setTimerState] = useState({
    timeLeft: 25 * 60, initialTime: 25 * 60, isActive: false, 
    isMinimized: false, isVisible: false, mode: 'focus'
  });

  useEffect(() => {
    let interval = null;
    if (timerState.isActive && timerState.timeLeft > 0) {
      interval = setInterval(() => {
        setTimerState(prev => {
          if (prev.timeLeft % 60 === 0 && prev.mode === 'focus' && prev.timeLeft !== prev.initialTime) {
             setFocusTime(f => f + 1);
          }
          return { ...prev, timeLeft: prev.timeLeft - 1 };
        });
      }, 1000);
    } else if (timerState.timeLeft === 0 && timerState.isActive) {
      setTimerState(prev => ({ ...prev, isActive: false, isMinimized: false, isVisible: true })); 
      if (timerState.mode === 'focus') {
        addXp(50);
        showToast("Time's up! +50 XP");
      }
    }
    return () => clearInterval(interval);
  }, [timerState.isActive, timerState.timeLeft]);

  const startTimer = (duration) => setTimerState({ timeLeft: duration, initialTime: duration, isActive: true, mode: 'focus', isVisible: true, isMinimized: false });
  const togglePause = () => setTimerState(prev => ({ ...prev, isActive: !prev.isActive }));
  const stopTimer = () => setTimerState(prev => ({ ...prev, isActive: false, isVisible: false, isMinimized: false }));
  const minimizeTimer = () => setTimerState(prev => ({ ...prev, isVisible: false, isMinimized: true }));
  const maximizeTimer = () => setTimerState(prev => ({ ...prev, isVisible: true, isMinimized: false }));

  return (
    <AppContext.Provider value={{ 
      theme, toggleTheme, habits, setHabits, xp, setXp, addXp, focusTime, addFocusTime, levelInfo,
      toastMessage, showToast, closeToast,
      timerState, startTimer, togglePause, stopTimer, minimizeTimer, maximizeTimer 
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);