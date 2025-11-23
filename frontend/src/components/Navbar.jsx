import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Calendar, CheckCircle, TrendingUp, MessageSquare, Upload, Sun, Moon } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

const Navbar = () => {
  const location = useLocation();
  const { theme, toggleTheme } = useAppContext();

  const links = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Tasks', path: '/tasks', icon: CheckCircle },
    { name: 'Scan Schedule', path: '/upload', icon: Upload },
    { name: 'Schedule', path: '/schedule', icon: Calendar },
    { name: 'Performance', path: '/performance', icon: TrendingUp },
    { name: 'AI Tutor', path: '/chat', icon: MessageSquare },
  ];

  return (
    <nav className="fixed top-0 left-0 h-screen w-64 bg-white dark:bg-slate-800/90 backdrop-blur-md border-r border-gray-200 dark:border-white/10 flex flex-col p-6 z-50">
      <div className="flex items-center gap-3 mb-10 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500">
        <div className="w-8 h-8 bg-gradient-to-br from-primary to-purple-500 rounded-lg flex items-center justify-center text-white text-sm shadow-lg">AI</div>
        StudentOpt
      </div>
      <div className="flex-1 space-y-2">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link 
              key={link.name} 
              to={link.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-primary text-white shadow-lg shadow-primary/30' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5 hover:text-primary dark:hover:text-white'
              }`}
            >
              <Icon size={20} />
              {link.name}
            </Link>
          )
        })}
      </div>
      <div className="pt-6 border-t border-gray-200 dark:border-white/10 space-y-4">
        <button onClick={toggleTheme} className="flex items-center justify-between w-full px-4 py-2 rounded-lg bg-gray-100 dark:bg-black/20 text-gray-600 dark:text-gray-300 hover:text-primary border border-transparent hover:border-primary/30 transition-all">
          <span className="text-sm">Theme</span>{theme === 'dark' ? <Moon size={16} /> : <Sun size={16} className="text-yellow-500" />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;