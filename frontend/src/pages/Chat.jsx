import React, { useState } from 'react';
import { Card } from '../components/Card';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { api } from '../services/api'; // <--- Import the API service

const Chat = () => {
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi! I'm your study assistant. I can help you plan your day or explain complex topics. What do you need?" }
  ]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input;
    
    // 1. Add User Message immediately
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      // 2. Call the Real Backend
      const response = await api.chatWithAI(userMessage);
      
      // 3. Add AI Response
      setMessages(prev => [...prev, { role: 'ai', text: response.reply }]);
      
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'ai', text: "Sorry, I'm having trouble connecting to the server right now. Is the backend running?" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="p-8 ml-64 h-screen flex flex-col dark:text-white text-gray-900">
      <h1 className="text-3xl font-bold mb-6">AI Tutor Assistant</h1>
      
      <Card className="flex-1 flex flex-col overflow-hidden mb-4 h-[600px]">
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto space-y-4 p-4 pr-2">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'ai' ? 'bg-primary text-white' : 'bg-gray-600 text-white'}`}>
                {msg.role === 'ai' ? <Bot size={18} /> : <User size={18} />}
              </div>
              <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${msg.role === 'ai' ? 'bg-white/10 dark:bg-white/10 bg-gray-200 dark:text-gray-200 text-gray-800' : 'bg-primary text-white'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          
          {/* Loading Indicator */}
          {isLoading && (
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center shrink-0">
                 <Bot size={18} />
              </div>
              <div className="bg-white/10 p-3 rounded-2xl flex items-center">
                 <Loader2 className="animate-spin w-4 h-4" />
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} className="mt-auto flex gap-2 border-t border-white/10 pt-4 p-4">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading}
            className="flex-1 bg-gray-100 dark:bg-dark border border-gray-300 dark:border-gray-700 rounded-xl p-3 dark:text-white text-gray-900 focus:outline-none focus:border-primary disabled:opacity-50"
            placeholder="Ask about your schedule or studies..."
          />
          <button 
            type="submit" 
            disabled={isLoading}
            className="bg-primary hover:bg-primary/80 text-white p-3 rounded-xl transition-colors disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </form>
      </Card>
    </div>
  );
};

// CRITICAL: This export was missing/wrong in your previous error
export default Chat;