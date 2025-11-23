import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { api } from '../services/api';

const Performance = () => {
  const [data, setData] = useState([]);
  const [stats, setStats] = useState({ total_xp: 0, completed_tasks: 0 });

  useEffect(() => {
    const loadAnalytics = async () => {
      // Fetch Real Data from Backend
      const result = await api.getAnalytics();
      
      setData(result.graph_data || []);
      setStats({
        total_xp: result.total_xp || 0,
        completed_tasks: result.completed_tasks || 0
      });
    };
    loadAnalytics();
  }, []);

  return (
    <div className="p-8 ml-64 dark:text-white text-gray-900">
      <h1 className="text-3xl font-bold mb-2">Performance Analytics</h1>
      <p className="text-gray-500 mb-8">Track your study consistency and XP growth.</p>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-6 mb-8">
        <Card className="p-6 bg-gradient-to-r from-primary to-indigo-600 text-white border-none">
           <h3 className="text-4xl font-bold">{stats.total_xp}</h3>
           <p className="opacity-80">Total Lifetime XP</p>
        </Card>
        <Card className="p-6">
           <h3 className="text-4xl font-bold text-green-500">{stats.completed_tasks}</h3>
           <p className="text-gray-500">Tasks Completed</p>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Productivity Trend */}
        <Card>
          <h3 className="text-xl font-bold mb-6">XP Gained (This Week)</h3>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorPoints" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                <XAxis dataKey="name" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#fff' }} 
                  itemStyle={{ color: '#fff' }}
                />
                <Area type="monotone" dataKey="xp" stroke="#6366f1" fillOpacity={1} fill="url(#colorPoints)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Performance;