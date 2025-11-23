const API_BASE_URL = "http://127.0.0.1:8000/api";

export const api = {
  getTasks: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/`);
      if (!response.ok) return []; 
      return await response.json();
    } catch (error) { return []; }
  },

  addTask: async (taskData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/tasks/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(taskData),
      });
      return await response.json();
    } catch (error) { console.error(error); }
  },

  deleteTask: async (id) => {
    await fetch(`${API_BASE_URL}/tasks/${id}`, { method: "DELETE" });
  },

  toggleTask: async (id) => {
    await fetch(`${API_BASE_URL}/tasks/${id}/toggle`, { method: "PUT" });
  },

  getAnalytics: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/analytics/`);
      return await response.json();
    } catch (error) { return { total_xp: 0, graph_data: [] }; }
  },

  getSchedule: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/schedule/generate`);
      return await response.json();
    } catch (error) { return []; }
  },

  getAIHabits: async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/habits/generate`);
      return await response.json();
    } catch (error) { return []; }
  },

  chatWithAI: async (message) => {
    try {
      const response = await fetch(`${API_BASE_URL}/chat/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });
      return await response.json();
    } catch (error) { return { reply: "Error connecting to server." }; }
  }
};