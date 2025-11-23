import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import HabitTracker from '../components/HabitTracker';
import { Target, Clock, Zap, Bell, CalendarCheck, Loader2, Award } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { api } from '../services/api';

const Dashboard = () => {
  const navigate = useNavigate();
  // Get levelInfo and setXp
  const { xp, setXp, focusTime, habits, startTimer, levelInfo } = useAppContext();
  
  const [schedule, setSchedule] = useState([]);
  const [loadingSchedule, setLoadingSchedule] = useState(true);
  const [notifications, setNotifications] = useState([]); 
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);

  // 1. FETCH DATA (XP & Schedule)
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Get Schedule
        const schedData = await api.getSchedule();
        setSchedule(schedData || []);
        
        // Get Real XP from DB
        const analyticsData = await api.getAnalytics();
        if (analyticsData.total_xp) {
            setXp(analyticsData.total_xp);
        }
      } catch (error) {
        console.error("Failed to load data");
      } finally {
        setLoadingSchedule(false);
      }
    };
    fetchData();
  }, []);

  // Habit Notifications
  useEffect(() => {
    const checkHabitTimes = () => {
      const now = new Date();
      const currentTimeString = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });

      habits.forEach(habit => {
        if (habit.time === currentTimeString && !habit.completed) {
          const msg = `⏰ Time to ${habit.name}!`;
          setNotifications(prev => {
            if (!prev.includes(msg)) return [...prev, msg];
            return prev;
          });
        }
      });
    };
    const interval = setInterval(checkHabitTimes, 30000); 
    return () => clearInterval(interval);
  }, [habits]);

  const handleStartTask = (taskTitle) => {
    let duration = 25 * 60;
    if (taskTitle && (taskTitle.toLowerCase().includes('deep') || taskTitle.toLowerCase().includes('exam'))) {
      duration = 45 * 60;
    }
    startTimer(duration);
  };

  return (
    <div className="p-8 space-y-8 ml-64 min-h-screen dark:text-white text-gray-900">
      
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400">
             Level {levelInfo.level}: <span className="text-primary font-bold">{levelInfo.title}</span>
          </p>
          {/* Milestone Progress Bar */}
          <div className="w-64 h-2 bg-gray-200 dark:bg-white/10 rounded-full mt-2 overflow-hidden">
             <div 
               className="h-full bg-gradient-to-r from-primary to-purple-500" 
               style={{ width: `${(xp / levelInfo.next) * 100}%` }}
             ></div>
          </div>
          <p className="text-[10px] text-gray-400 mt-1">{xp} / {levelInfo.next} XP to next level</p>
        </div>

        <div className="flex gap-3 relative">
           {/* Notification Bell */}
           <div className="relative">
             <Button variant="outline" onClick={() => setShowNotifDropdown(!showNotifDropdown)} className="flex items-center gap-2 pr-4 relative">
               <Bell size={18} /> 
               {notifications.length > 0 && (
                 <span className="bg-red-500 text-white text-[10px] px-1.5 rounded-full absolute -top-1 -right-1 animate-bounce">
                   {notifications.length}
                 </span>
               )}
             </Button>
             
             {showNotifDropdown && (
               <div className="absolute right-0 top-12 w-72 bg-white dark:bg-card border border-gray-200 dark:border-white/10 rounded-xl shadow-xl p-4 z-50">
                 <div className="flex justify-between items-center mb-2">
                    <p className="text-sm font-bold">Notifications</p>
                    <button onClick={() => setNotifications([])} className="text-xs text-primary hover:underline">Clear</button>
                 </div>
                 {notifications.length === 0 ? <p className="text-xs text-gray-500">No new alerts.</p> : (
                   <div className="space-y-2 max-h-40 overflow-y-auto">
                     {notifications.map((msg, i) => (
                       <div key={i} className="text-xs bg-primary/10 text-primary p-2 rounded border border-primary/20">{msg}</div>
                     ))}
                   </div>
                 )}
               </div>
             )}
           </div>

           <Button onClick={() => startTimer(25*60)} className="flex items-center gap-2 bg-accent hover:bg-accent/80 text-white">
             <Zap size={18} /> Focus Mode
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
           {/* Stats */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-5 flex items-center gap-4">
                 <div className="p-3 bg-primary/20 rounded-lg text-primary"><Award /></div>
                 <div><h3 className="font-bold text-2xl">{xp}</h3><p className="text-xs text-gray-500">Total XP</p></div>
              </Card>
              <Card className="p-5 flex items-center gap-4">
                 <div className="p-3 bg-secondary/20 rounded-lg text-secondary"><Clock /></div>
                 <div><h3 className="font-bold text-2xl">{Math.floor(focusTime / 60)}h {focusTime % 60}m</h3><p className="text-xs text-gray-500">Focus Time</p></div>
              </Card>
               <Card className="p-5 flex items-center gap-4 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
                 <div><h3 className="font-bold text-lg">Calendar Sync</h3><p className="text-xs opacity-80">Google Cal Connected</p></div>
                 <CalendarCheck className="opacity-50" size={32} />
              </Card>
           </div>

           {/* Smart Schedule */}
           <Card className="backdrop-blur">
              <h2 className="text-xl font-bold mb-4">Smart Schedule</h2>
              {loadingSchedule ? (
                <div className="flex justify-center py-10"><Loader2 className="animate-spin text-primary" /></div>
              ) : schedule.length === 0 ? (
                <p className="text-gray-500 text-center py-6">No tasks. Add some in Tasks page!</p>
              ) : (
                <div className="space-y-4">
                  {schedule.slice(0, 3).map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-white/5 rounded-lg border border-gray-200 dark:border-white/5 hover:border-primary transition-colors">
                        <div className="flex items-center gap-4">
                          <span className="font-mono text-primary text-sm font-bold">{item.time}</span>
                          <span className="text-gray-800 dark:text-gray-200">{item.title}</span>
                          <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded">
                            {item.priority === 'High' ? '+50 XP' : item.priority === 'Medium' ? '+30 XP' : '+10 XP'}
                          </span>
                        </div>
                        <button onClick={() => handleStartTask(item.title)} className="text-xs border border-gray-400 dark:border-gray-500 px-3 py-1 rounded hover:bg-primary hover:text-white hover:border-primary transition-all">Start</button>
                      </div>
                  ))}
                </div>
              )}
           </Card>
        </div>

        <div className="space-y-6">
           <Card>
              <h2 className="text-xl font-bold mb-4">Habit Tracker</h2>
              <HabitTracker />
           </Card>

           <Card className="bg-gradient-to-br from-purple-900 to-slate-900 border-purple-500/30 text-white">
              <h2 className="text-lg font-bold mb-2">AI Chat Tutor 🤖</h2>
              <p className="text-sm text-gray-200 mb-4 opacity-90">"I noticed you have a History essay. Want me to summarize your notes?"</p>
              <Button onClick={() => navigate('/chat')} className="w-full bg-white text-purple-900 hover:bg-gray-200 font-bold shadow-lg">Open Chat</Button>
           </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;