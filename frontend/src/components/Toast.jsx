import React, { useEffect } from 'react';
import { Trophy, X } from 'lucide-react';

const Toast = ({ message, onClose }) => {
  // Auto-close after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  if (!message) return null;

  return (
    <div className="fixed top-6 right-6 z-[10000] animate-fade-in-down">
      <div className="bg-white dark:bg-slate-800 border-l-4 border-yellow-500 shadow-2xl rounded-r-lg p-4 flex items-center gap-4 min-w-[300px]">
        <div className="bg-yellow-500/20 p-2 rounded-full text-yellow-600 dark:text-yellow-400">
          <Trophy size={20} />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-gray-900 dark:text-white text-sm">Awesome Job! 🎉</h4>
          <p className="text-xs text-gray-600 dark:text-gray-300">{message}</p>
        </div>
        <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;