import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Bot, Zap, Database, Cpu, CheckCircle, AlertCircle, XCircle } from 'lucide-react';

const AIStatusPanel = () => {
  const [aiStatus, setAiStatus] = useState({
    langchain: { status: 'connected', latency: '45ms' },
    gemini: { status: 'connected', latency: '120ms' },
    openai: { status: 'connected', latency: '89ms' },
    grok: { status: 'disconnected', latency: 'N/A' }
  });

  const [isExpanded, setIsExpanded] = useState(false);

  const getStatusIcon = (status) => {
    switch (status) {
      case 'connected':
        return <CheckCircle className="w-4 h-4 text-green-400" />;
      case 'connecting':
        return <AlertCircle className="w-4 h-4 text-yellow-400" />;
      case 'disconnected':
        return <XCircle className="w-4 h-4 text-red-400" />;
      default:
        return <AlertCircle className="w-4 h-4 text-gray-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'connected':
        return 'text-green-400';
      case 'connecting':
        return 'text-yellow-400';
      case 'disconnected':
        return 'text-red-400';
      default:
        return 'text-gray-400';
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-black/20 backdrop-blur-xl rounded-xl p-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
    >
      <div 
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-white font-semibold">AI Integration Status</h3>
            <p className="text-gray-400 text-sm">LangChain + APIs</p>
          </div>
        </div>
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          className="text-gray-400"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </motion.div>
      </div>

      <motion.div
        initial={false}
        animate={{ height: isExpanded ? 'auto' : 0 }}
        className="overflow-hidden"
      >
        <div className="mt-4 space-y-3">
          {/* LangChain Status */}
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-gradient-to-r from-green-500 to-emerald-500 rounded">
                <Cpu className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">LangChain</p>
                <p className="text-gray-400 text-xs">AI Framework</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(aiStatus.langchain.status)}
              <span className={`text-sm ${getStatusColor(aiStatus.langchain.status)}`}>
                {aiStatus.langchain.latency}
              </span>
            </div>
          </div>

          {/* Gemini API Status */}
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">Google Gemini</p>
                <p className="text-gray-400 text-xs">Primary AI Model</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(aiStatus.gemini.status)}
              <span className={`text-sm ${getStatusColor(aiStatus.gemini.status)}`}>
                {aiStatus.gemini.latency}
              </span>
            </div>
          </div>

          {/* OpenAI API Status */}
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-gradient-to-r from-purple-500 to-pink-500 rounded">
                <Database className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">OpenAI GPT</p>
                <p className="text-gray-400 text-xs">Advanced AI Features</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(aiStatus.openai.status)}
              <span className={`text-sm ${getStatusColor(aiStatus.openai.status)}`}>
                {aiStatus.openai.latency}
              </span>
            </div>
          </div>

          {/* Grok API Status */}
          <div className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="p-1 bg-gradient-to-r from-orange-500 to-red-500 rounded">
                <Bot className="w-4 h-4 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">Grok API</p>
                <p className="text-gray-400 text-xs">Alternative AI Model</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              {getStatusIcon(aiStatus.grok.status)}
              <span className={`text-sm ${getStatusColor(aiStatus.grok.status)}`}>
                {aiStatus.grok.latency}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-lg border border-cyan-500/20">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
            <p className="text-cyan-400 text-sm font-medium">AI Features Active</p>
          </div>
          <p className="text-gray-400 text-xs mt-1">
            Project Planning • Task Suggestions • Risk Assessment • Progress Analysis • Smart Scheduling
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default AIStatusPanel;
