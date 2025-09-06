import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Code, Calendar } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const currentDate = new Date().toLocaleDateString('en-US', { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-black/20 backdrop-blur-xl border-t border-white/10 mt-auto"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          {/* Brand */}
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg">
              <Code className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold crystal-text">Project Management System</h3>
              <p className="text-gray-400 text-sm">Professional Project Management Solution</p>
            </div>
          </div>

          {/* Developer Info */}
          <div className="flex items-center space-x-6 text-center md:text-right">
            <div className="flex items-center space-x-2 text-gray-300">
              <Heart className="w-4 h-4 text-red-400" />
              <span className="text-sm">Designed & Developed by</span>
            </div>
            <div>
              <p className="text-white font-semibold">Eman Aslam</p>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <Calendar className="w-3 h-3" />
                <span>{currentDate}</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-gray-400 text-sm">
            <p>&copy; {currentYear} All rights reserved</p>
            <p className="text-xs mt-1">Built with React, Tailwind CSS & Framer Motion</p>
            <div className="flex items-center space-x-2 mt-2">
              <div className="flex items-center space-x-1 text-xs">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400">LangChain AI</span>
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-blue-400">Gemini API</span>
              </div>
              <div className="flex items-center space-x-1 text-xs">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-purple-400">OpenAI API</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
