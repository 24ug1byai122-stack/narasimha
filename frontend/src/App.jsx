import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider, useAppContext } from './context/AppContext';
import Navbar from './components/Navbar';
import FocusTimer from './components/FocusTimer';
import Toast from './components/Toast'; 

import Dashboard from './pages/Dashboard';
import Schedule from './pages/Schedule';
import Performance from './pages/Performance';
import Tasks from './pages/Tasks';
import UploadSchedule from './pages/UploadSchedule';
import Chat from './pages/Chat';

const AppContent = () => {
  const { toastMessage, closeToast } = useAppContext();

  return (
    <div className="flex min-h-screen bg-white dark:bg-dark transition-colors duration-300 font-sans selection:bg-primary selection:text-white">
      <Navbar />
      
      <div className="flex-1 relative"> 
        {/* Global Overlay Components */}
        <FocusTimer /> 
        <Toast message={toastMessage} onClose={closeToast} />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/tasks" element={<Tasks />} />
          <Route path="/upload" element={<UploadSchedule />} />
          <Route path="/schedule" element={<Schedule />} />
          <Route path="/performance" element={<Performance />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </div>
    </div>
  );
};

const App = () => {
  return (
    <AppProvider>
      <Router>
        <AppContent />
      </Router>
    </AppProvider>
  );
};

export default App;