import React, { useState, useEffect } from 'react';
import { Card } from '../components/Card';
import { Button } from '../components/Button';
import { Plus, Trash2, CheckCircle, Circle } from 'lucide-react';
import { api } from '../services/api'; 
import { useAppContext } from '../context/AppContext';

const Tasks = () => {
  const { addXp, showToast } = useAppContext(); // Get showToast
  
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState({
    title: '', deadline: '', priority: 'Medium', estimated_time: 60 
  });

  useEffect(() => { loadTasks(); }, []);

  const loadTasks = async () => {
    const data = await api.getTasks();
    setTasks(data);
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTask.title) return;
    await api.addTask(newTask); 
    setNewTask({ title: '', deadline: '', priority: 'Medium', estimated_time: 60 }); 
    loadTasks(); 
  };

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure?")) return;
    await api.deleteTask(id);
    loadTasks(); 
  };

  const handleToggle = async (id) => {
    const task = tasks.find(t => (t._id || t.id) === id);
    if (!task) return;

    let xpAmount = 10;
    if (task.priority === 'High') xpAmount = 50;
    else if (task.priority === 'Medium') xpAmount = 30;

    if (!task.completed) {
      addXp(xpAmount); 
      showToast(`Congrats! +${xpAmount} XP for ${task.title}`); // Trigger Popup
    } else {
      addXp(-xpAmount);
    }

    await api.toggleTask(id);
    loadTasks(); 
  };

  return (
    <div className="p-8 ml-64 dark:text-white text-gray-900">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Tasks & Exams</h1>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-bold mb-4">Add New Item</h3>
          <form onSubmit={handleAddTask} className="space-y-4">
            <div>
                <label className="block text-gray-400 text-sm mb-1">Title</label>
                <input type="text" value={newTask.title} onChange={(e) => setNewTask({...newTask, title: e.target.value})} className="w-full bg-gray-100 dark:bg-dark border border-gray-300 dark:border-gray-700 rounded-lg p-3 focus:border-primary outline-none dark:text-white" placeholder="e.g. Math Final" />
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-gray-400 text-sm mb-1">Due Date</label>
                    <input type="date" value={newTask.deadline} onChange={(e) => setNewTask({...newTask, deadline: e.target.value})} className="w-full bg-gray-100 dark:bg-dark border border-gray-300 dark:border-gray-700 rounded-lg p-3 outline-none dark:text-white" />
                </div>
                <div>
                    <label className="block text-gray-400 text-sm mb-1">Priority</label>
                    <select value={newTask.priority} onChange={(e) => setNewTask({...newTask, priority: e.target.value})} className="w-full bg-gray-100 dark:bg-dark border border-gray-300 dark:border-gray-700 rounded-lg p-3 outline-none dark:text-white">
                        <option>High</option><option>Medium</option><option>Low</option>
                    </select>
                </div>
            </div>
            <Button className="w-full mt-4 flex items-center justify-center gap-2"><Plus size={18} /> Add to DB</Button>
          </form>
        </Card>

        <div className="space-y-3 h-[500px] overflow-y-auto">
            {tasks.length === 0 && <p className="text-gray-500 text-center mt-10">No tasks found.</p>}
            
            {tasks.map((task) => {
                const taskId = task._id || task.id; 
                return (
                  <div key={taskId} className={`p-4 rounded-xl flex items-center justify-between shadow-sm border transition-all ${
                      task.completed 
                        ? 'bg-green-500/10 border-green-500' 
                        : 'bg-white dark:bg-card border-gray-200 dark:border-white/5'
                  }`}>
                      <div>
                          <h4 className={`font-bold text-lg ${task.completed ? 'line-through text-gray-400' : ''}`}>{task.title}</h4>
                          <div className="flex gap-2 text-xs text-gray-500 mt-1">
                            <span className={`px-2 py-0.5 rounded ${task.priority === 'High' ? 'bg-red-100 text-red-600' : task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-600' : 'bg-blue-100 text-blue-600'}`}>{task.priority}</span>
                            <span>{task.deadline}</span>
                            <span className="text-primary font-bold ml-2">{task.priority === 'High' ? '+50 XP' : task.priority === 'Medium' ? '+30 XP' : '+10 XP'}</span>
                          </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                          <button onClick={() => handleToggle(taskId)} className={`p-2 rounded-full transition-colors ${task.completed ? 'text-green-500 hover:text-green-600' : 'text-gray-300 hover:text-primary'}`}>
                              {task.completed ? <CheckCircle size={24} /> : <Circle size={24} />}
                          </button>
                          <button onClick={() => handleDelete(taskId)} className="text-gray-400 hover:text-red-500 p-2">
                              <Trash2 size={20} />
                          </button>
                      </div>
                  </div>
                );
            })}
        </div>
      </div>
    </div>
  );
};

export default Tasks;