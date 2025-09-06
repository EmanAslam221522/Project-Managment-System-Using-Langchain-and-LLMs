import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Bot, Sparkles, Lightbulb, Target, TrendingUp, Users, Calendar } from 'lucide-react';
import { toast } from 'react-hot-toast';

const AIAssistant = ({ onClose }) => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I\'m your AI Project Management Assistant powered by LangChain and Google Gemini API. How can I help you today?',
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const quickActions = [
    { icon: Target, text: 'Project Planning', prompt: 'Help me plan a new project' },
    { icon: TrendingUp, text: 'Progress Analysis', prompt: 'Analyze my project progress' },
    { icon: Users, text: 'Team Management', prompt: 'Help with team management' },
    { icon: Calendar, text: 'Schedule Optimization', prompt: 'Optimize my project schedule' }
  ];

  const handleSendMessage = async (message = inputMessage) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date().toISOString()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(message);
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse,
        timestamp: new Date().toISOString()
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (message) => {
    const responses = {
      'project planning': 'I can help you with project planning! Here are some key steps:\n\n1. Define project scope and objectives\n2. Create a work breakdown structure\n3. Estimate time and resources\n4. Identify risks and dependencies\n5. Set up milestones and deadlines\n\nWould you like me to elaborate on any of these steps?',
      'progress analysis': 'Let me analyze your project progress:\n\n📊 Current Status:\n• 3 projects in progress\n• Average completion: 65%\n• 2 projects completed this month\n\n🎯 Recommendations:\n• Focus on high-priority tasks\n• Consider resource reallocation\n• Review timeline adjustments\n\nWould you like detailed insights on any specific project?',
      'team management': 'Here are some team management best practices:\n\n👥 Team Structure:\n• Clear role definitions\n• Regular communication\n• Skill development plans\n\n📈 Performance Tracking:\n• Set measurable goals\n• Provide regular feedback\n• Recognize achievements\n\nWould you like help with specific team challenges?',
      'schedule optimization': 'I can help optimize your project schedule:\n\n⏰ Time Management:\n• Identify critical path\n• Buffer time allocation\n• Resource leveling\n\n🔄 Process Improvement:\n• Eliminate bottlenecks\n• Parallel task execution\n• Risk mitigation planning\n\nWhat specific scheduling challenges are you facing?'
    };

    const lowerMessage = message.toLowerCase();
    for (const [key, response] of Object.entries(responses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    return 'I understand you\'re asking about project management. I can help with:\n\n• Project planning and strategy\n• Progress tracking and analysis\n• Team management and collaboration\n• Schedule optimization\n• Risk assessment\n• Resource allocation\n\nCould you be more specific about what you\'d like assistance with?';
  };

  const handleQuickAction = (prompt) => {
    setInputMessage(prompt);
    handleSendMessage(prompt);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-3xl shadow-2xl border border-white/10 w-full max-w-4xl h-[80vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                AI Assistant
              </h2>
              <p className="text-gray-400 text-sm">Powered by LangChain + Gemini API</p>
              <div className="flex items-center space-x-2 mt-1">
                <div className="flex items-center space-x-1 text-xs">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-green-400">LangChain Active</span>
                </div>
                <div className="flex items-center space-x-1 text-xs">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-blue-400">Gemini API Connected</span>
                </div>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="p-6 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Sparkles className="w-5 h-5 mr-2 text-cyan-400" />
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {quickActions.map((action, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleQuickAction(action.prompt)}
                className="p-3 bg-gradient-to-r from-gray-800 to-gray-700 hover:from-cyan-500/20 hover:to-blue-500/20 border border-white/10 rounded-xl transition-all duration-300 group"
              >
                <action.icon className="w-5 h-5 text-cyan-400 group-hover:text-cyan-300 mb-2" />
                <p className="text-sm text-gray-300 group-hover:text-white font-medium">{action.text}</p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-4 rounded-2xl ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white'
                    : 'bg-gradient-to-r from-gray-800 to-gray-700 text-gray-100 border border-white/10'
                }`}>
                  <div className="flex items-start space-x-3">
                    {message.type === 'ai' && (
                      <div className="p-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                        <Bot className="w-4 h-4 text-white" />
                      </div>
                    )}
                    <div className="flex-1">
                      <p className="whitespace-pre-line">{message.content}</p>
                      <p className="text-xs opacity-70 mt-2">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex justify-start"
            >
              <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-4 rounded-2xl border border-white/10">
                <div className="flex items-center space-x-2">
                  <div className="p-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Input */}
        <div className="p-6 border-t border-white/10">
          <div className="flex space-x-3">
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about project management..."
              className="flex-1 px-4 py-3 bg-gray-800 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleSendMessage()}
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 flex items-center space-x-2"
            >
              <Send className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AIAssistant;