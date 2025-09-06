import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, TrendingUp, Users, Clock, CheckCircle, AlertTriangle, Download, BarChart3, PieChart, Activity } from 'lucide-react';

const PerformanceMetrics = ({ onClose, projects, tasks, users, currentUser }) => {
  const [activeTab, setActiveTab] = useState('overview');

  // Calculate metrics
  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === 'completed').length;
  const ongoingProjects = projects.filter(p => p.status === 'ongoing').length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(t => t.status === 'done').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const totalUsers = users.filter(u => u.role === 'user').length;

  const completionRate = totalProjects > 0 ? (completedProjects / totalProjects) * 100 : 0;
  const taskCompletionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;
  const averageProgress = totalProjects > 0 ? projects.reduce((sum, p) => sum + p.progress, 0) / totalProjects : 0;

  // Mock data for charts
  const projectData = [
    { name: 'Completed', value: completedProjects, color: '#00ff88' },
    { name: 'Ongoing', value: ongoingProjects, color: '#00aaff' },
    { name: 'Pending', value: totalProjects - completedProjects - ongoingProjects, color: '#ffaa00' }
  ];

  const taskData = [
    { name: 'Done', value: completedTasks, color: '#00ff88' },
    { name: 'In Progress', value: inProgressTasks, color: '#00aaff' },
    { name: 'To Do', value: totalTasks - completedTasks - inProgressTasks, color: '#ffaa00' }
  ];

  const progressData = projects.map(project => ({
    name: project.name.length > 15 ? project.name.substring(0, 15) + '...' : project.name,
    progress: project.progress,
    status: project.status
  }));

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'projects', label: 'Projects', icon: TrendingUp },
    { id: 'tasks', label: 'Tasks', icon: CheckCircle },
    { id: 'team', label: 'Team', icon: Users }
  ];

  const StatCard = ({ title, value, icon: Icon, color, change }) => (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-cyan-500/30 transition-all duration-300"
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-gray-400 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-white mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-1 ${change.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
              {change}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-xl bg-gradient-to-r ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </motion.div>
  );

  const SimpleChart = ({ data, title, type = 'bar' }) => (
    <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
      <h3 className="text-lg font-semibold text-white mb-4">{title}</h3>
      <div className="space-y-3">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div 
                className="w-4 h-4 rounded-full" 
                style={{ backgroundColor: item.color }}
              ></div>
              <span className="text-gray-300">{item.name}</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-32 bg-gray-700 rounded-full h-2">
                <div 
                  className="h-2 rounded-full transition-all duration-1000"
                  style={{ 
                    width: `${(item.value / Math.max(...data.map(d => d.value))) * 100}%`,
                    backgroundColor: item.color
                  }}
                ></div>
              </div>
              <span className="text-white font-semibold w-8 text-right">{item.value}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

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
        className="bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-3xl shadow-2xl border border-white/10 w-full max-w-7xl h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl">
              <Activity className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold crystal-text">Performance Metrics</h2>
              <p className="text-gray-400 text-sm">Comprehensive analytics and insights</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-1 p-6 border-b border-white/10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-3 px-6 rounded-xl transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  title="Total Projects"
                  value={totalProjects}
                  icon={TrendingUp}
                  color="from-cyan-500 to-blue-500"
                  change="+12%"
                />
                <StatCard
                  title="Completion Rate"
                  value={`${completionRate.toFixed(1)}%`}
                  icon={CheckCircle}
                  color="from-green-500 to-emerald-500"
                  change="+5%"
                />
                <StatCard
                  title="Active Tasks"
                  value={inProgressTasks}
                  icon={Clock}
                  color="from-yellow-500 to-orange-500"
                  change="-2%"
                />
                <StatCard
                  title="Team Members"
                  value={totalUsers}
                  icon={Users}
                  color="from-purple-500 to-pink-500"
                  change="+3%"
                />
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <SimpleChart data={projectData} title="Project Status Distribution" />
                <SimpleChart data={taskData} title="Task Status Distribution" />
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  title="Completed Projects"
                  value={completedProjects}
                  icon={CheckCircle}
                  color="from-green-500 to-emerald-500"
                />
                <StatCard
                  title="Ongoing Projects"
                  value={ongoingProjects}
                  icon={Clock}
                  color="from-yellow-500 to-orange-500"
                />
                <StatCard
                  title="Average Progress"
                  value={`${averageProgress.toFixed(1)}%`}
                  icon={TrendingUp}
                  color="from-cyan-500 to-blue-500"
                />
              </div>

              <SimpleChart data={progressData} title="Project Progress Overview" />
            </div>
          )}

          {activeTab === 'tasks' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  title="Total Tasks"
                  value={totalTasks}
                  icon={CheckCircle}
                  color="from-cyan-500 to-blue-500"
                />
                <StatCard
                  title="Completed Tasks"
                  value={completedTasks}
                  icon={CheckCircle}
                  color="from-green-500 to-emerald-500"
                />
                <StatCard
                  title="Task Completion Rate"
                  value={`${taskCompletionRate.toFixed(1)}%`}
                  icon={TrendingUp}
                  color="from-purple-500 to-pink-500"
                />
              </div>

              <SimpleChart data={taskData} title="Task Distribution" />
            </div>
          )}

          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <StatCard
                  title="Total Users"
                  value={users.length}
                  icon={Users}
                  color="from-cyan-500 to-blue-500"
                />
                <StatCard
                  title="Active Users"
                  value={totalUsers}
                  icon={Users}
                  color="from-green-500 to-emerald-500"
                />
              </div>

              <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <h3 className="text-lg font-semibold text-white mb-4">Team Performance</h3>
                <div className="space-y-4">
                  {users.filter(u => u.role === 'user').map((user, index) => {
                    const userTasks = tasks.filter(t => t.assignedTo === user.email);
                    const completedUserTasks = userTasks.filter(t => t.status === 'done');
                    const userProgress = userTasks.length > 0 ? (completedUserTasks.length / userTasks.length) * 100 : 0;
                    
                    return (
                      <div key={user.id} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                            <span className="text-white font-semibold">{user.name.charAt(0)}</span>
                          </div>
                          <div>
                            <p className="text-white font-medium">{user.name}</p>
                            <p className="text-gray-400 text-sm">{user.position}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-white font-semibold">{userProgress.toFixed(1)}%</p>
                          <p className="text-gray-400 text-sm">{completedUserTasks}/{userTasks.length} tasks</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PerformanceMetrics;