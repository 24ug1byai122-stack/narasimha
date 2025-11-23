import React, { useEffect } from 'react';
import { Check, Flame, Sparkles } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { api } from '../services/api';

const HabitTracker = () => {
  const { habits, setHabits, addXp, showToast } = useAppContext(); // Get showToast

  useEffect(() => {
    const loadHabits = async () => {
      if (habits.length === 0) {
        const aiHabits = await api.getAIHabits();
        setHabits(aiHabits);
      }
    };
    loadHabits();
  }, []);

  const toggleHabit = (id) => {
    setHabits(habits.map(h => {
      if (h.id === id) {
        const isNowCompleted = !h.completed;
        
        // USE VARIABLE XP FROM BACKEND (h.xp_reward)
        const reward = h.xp_reward || 10; // Default to 10 if missing

        if (isNowCompleted) {
          addXp(reward);
          showToast(`Congrats! +${reward} XP for ${h.name}`); // Trigger Popup
        } else {
          addXp(-reward);
        }
        
        return { ...h, completed: isNowCompleted, streak: isNowCompleted ? h.streak + 1 : h.streak };
      }
      return h;
    }));
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-sm text-purple-400 font-bold mb-2">
        <Sparkles size={16} /> AI Suggested Routine
      </div>

      <div className="space-y-3">
        {habits.map((habit) => (
          <div 
            key={habit.id} 
            className={`flex items-center justify-between p-3 rounded-xl border transition-all ${
              habit.completed 
                ? 'bg-green-500/10 border-green-500' 
                : 'bg-card border-white/5 hover:border-primary/50'
            }`}
          >
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => toggleHabit(habit.id)}>
              <div className={`w-6 h-6 rounded-full border flex items-center justify-center transition-colors ${
                habit.completed ? 'bg-green-500 border-green-500 text-white' : 'border-gray-500'
              }`}>
                {habit.completed && <Check size={14} />}
              </div>
              <div>
                <span className={`font-medium block ${habit.completed ? 'text-green-500 line-through' : 'dark:text-white text-gray-900'}`}>
                  {habit.name}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 font-mono">⏰ {habit.time}</span>
                  {/* Show XP Value Badge */}
                  <span className="text-[9px] bg-yellow-500/20 text-yellow-500 px-1.5 rounded border border-yellow-500/30">
                    +{habit.xp_reward} XP
                  </span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-1 text-orange-500 text-xs font-bold">
              <Flame size={14} fill="currentColor" />
              {habit.streak}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HabitTracker;