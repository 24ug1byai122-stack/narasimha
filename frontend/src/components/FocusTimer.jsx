import React from 'react';
import { Play, Pause, X, Minimize2, Maximize2, Square } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { useAppContext } from '../context/AppContext';

const FocusTimer = () => {
  const { timerState, togglePause, stopTimer, minimizeTimer, maximizeTimer } = useAppContext();
  const { timeLeft, isActive, isVisible, isMinimized, mode } = timerState;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // If timer is stopped/hidden, render nothing
  if (!isVisible && !isMinimized) return null;

  // ------------------------------------
  // VIEW 1: FLOATING SIDE WIDGET (Minimized)
  // ------------------------------------
  if (isMinimized) {
    return (
      <div className="fixed bottom-6 right-6 z-[9999] animate-fade-in">
        <Card className="flex items-center gap-3 p-3 border border-primary/50 shadow-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md rounded-xl">
           
           {/* Time Display (Click to Maximize) */}
           <div className="flex flex-col cursor-pointer" onClick={maximizeTimer}>
             <span className="text-[10px] uppercase text-gray-500 font-bold tracking-wider">{mode}</span>
             <span className="text-xl font-mono font-bold text-primary">{formatTime(timeLeft)}</span>
           </div>
           
           {/* Vertical Separator */}
           <div className="h-8 w-[1px] bg-gray-300 dark:bg-white/10 mx-1"></div>

           {/* Mini Controls */}
           <div className="flex items-center gap-1">
             <button 
                onClick={togglePause} 
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-800 dark:text-white transition-colors"
                title={isActive ? "Freeze" : "Resume"}
             >
               {isActive ? <Pause size={18} /> : <Play size={18} />}
             </button>
             
             <button 
                onClick={stopTimer} 
                className="p-2 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"
                title="Terminate"
             >
               <Square size={18} />
             </button>

             <button 
                onClick={maximizeTimer} 
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 text-gray-500 transition-colors"
                title="Maximize"
             >
               <Maximize2 size={16} />
             </button>
           </div>
        </Card>
      </div>
    );
  }

  // ------------------------------------
  // VIEW 2: BIG CENTER MODAL (Maximized)
  // ------------------------------------
  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[9999]">
      <Card className="w-96 text-center border-2 border-primary shadow-[0_0_50px_rgba(99,102,241,0.3)] relative bg-white dark:bg-card">
        
        {/* Header Controls */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold dark:text-white text-gray-900">
            {mode === 'focus' ? '🧠 Deep Focus' : '☕ Break Time'}
          </h2>
          <div className="flex gap-2">
            <button onClick={minimizeTimer} className="text-gray-400 hover:text-white p-2 rounded hover:bg-white/10 transition-colors" title="Minimize to Side">
                <Minimize2 size={20} />
            </button>
            <button onClick={stopTimer} className="text-gray-400 hover:text-red-500 p-2 rounded hover:bg-white/10 transition-colors" title="Terminate">
                <X size={20} />
            </button>
          </div>
        </div>

        {/* Big Time Display */}
        <div className="text-7xl font-mono font-bold dark:text-white text-gray-800 mb-8 tracking-widest">
          {formatTime(timeLeft)}
        </div>

        {/* Main Controls */}
        <div className="flex gap-4 justify-center mb-6">
          <Button 
            onClick={togglePause} 
            className="w-16 h-16 rounded-full flex items-center justify-center !p-0 shadow-lg shadow-primary/20"
          >
            {isActive ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
          </Button>
          
          <Button 
            variant="outline" 
            onClick={stopTimer} 
            className="w-16 h-16 rounded-full flex items-center justify-center !p-0 hover:bg-red-500/10 hover:border-red-500 hover:text-red-500"
          >
            <Square size={24} />
          </Button>
        </div>
        
        <p className="text-xs text-gray-500">Click the top-right button to minimize.</p>
      </Card>
    </div>
  );
};

export default FocusTimer;