import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Sparkles, Loader2 } from 'lucide-react';
import { api } from '../services/api';

const Schedule = () => {
  const [schedule, setSchedule] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch AI Routine on load
  useEffect(() => {
    generateRoutine();
  }, []);

  const generateRoutine = async () => {
    setLoading(true);
    const data = await api.getSchedule();
    setSchedule(data);
    setLoading(false);
  };

  return (
    <div className="p-8 ml-64 dark:text-white text-gray-900">
       <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold">Your AI Routine</h1>
        <button 
          onClick={generateRoutine}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          {loading ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />} 
          Regenerate Schedule
        </button>
      </div>

      <div className="relative border-l border-gray-300 dark:border-white/10 ml-4 space-y-8">
        {schedule.length === 0 && !loading && (
          <p className="ml-8 text-gray-500">No tasks to schedule. Go to "Tasks" page and add some!</p>
        )}

        {schedule.map((item, index) => (
          <div key={index} className="relative pl-8 animate-fade-in">
            {/* Timeline Dot */}
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-card bg-primary"></div>
            
            <Card className="p-4 hover:border-primary/50 transition-colors">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-mono text-primary font-bold">{item.time}</span>
                <span className="text-xs bg-gray-200 dark:bg-white/10 px-2 py-0.5 rounded text-gray-600 dark:text-gray-300">{item.status}</span>
              </div>
              <h3 className="text-lg font-bold">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Schedule;