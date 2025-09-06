import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, Clock, MessageSquare, LogOut, Bell, CheckCircle, AlertCircle, 
  User, Send, Mail, Plus, BarChart3, Flag, TrendingUp, Target, Zap
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';
import { toast } from 'react-hot-toast';
import ProgressModal from './ProgressModal';
import Header from './Header';
import Footer from './Footer';

const UserDashboard = () => {
  const { user, logout } = useAuth();
  const { getTasksByUser, getProjectsByUser, updateTask, updateProject } = useTasks();
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [queries, setQueries] = useState([]);
  const [newQuery, setNewQuery] = useState('');
  const [activeTab, setActiveTab] = useState('overview');

  const myProjects = getProjectsByUser(user.email);
  const myTasks = getTasksByUser(user.email);

  useEffect(() => {
    const mockQueries = [
      {
        id: 1,
        question: 'What design tools should I use for the wireframes?',
        answer: 'Please use Figma for wireframes and Adobe XD for mockups.',
        timestamp: '2024-02-01T10:00:00Z'
      },
      {
        id: 2,
        question: 'Can I get an extension for the mobile app deadline?',
        answer: 'Please submit a formal request to the project manager for deadline extensions.',
        timestamp: '2024-02-02T14:30:00Z'
      }
    ];
    setQueries(mockQueries);
  }, []);

  const handleUpdateProgress = (projectId, updates) => {
    updateProject(projectId, updates);
    toast.success('Project progress updated successfully!');
    setShowProgressModal(false);
    setSelectedProject(null);
  };

  const handleMarkComplete = (projectId) => {
    updateProject(projectId, { progress: 100, status: 'completed' });
    toast.success('Project marked as completed!');
  };

  const handleTaskStatusChange = (taskId, newStatus) => {
    updateTask(taskId, { status: newStatus });
    toast.success('Task status updated!');
  };

  const handleSendQuery = (e) => {
    e.preventDefault();
    if (newQuery.trim()) {
      const newId = queries.length > 0 ? Math.max(...queries.map(q => q.id)) + 1 : 1;
      setQueries(prev => [...prev, { 
        id: newId, 
        question: newQuery, 
        answer: 'Admin will respond shortly.', 
        timestamp: new Date().toISOString() 
      }]);
      setNewQuery('');
      toast.success('Query sent to admin!');
    }
  };

  const totalProjects = myProjects.length;
  const completedProjects = myProjects.filter(p => p.status === 'completed').length;
  const inProgressProjects = myProjects.filter(p => p.status === 'ongoing').length;
  const averageProgress = totalProjects > 0 ? (myProjects.reduce((sum, p) => sum + p.progress, 0) / totalProjects).toFixed(0) : 0;

  const todoTasks = myTasks.filter(t => t.status === 'todo');
  const inProgressTasks = myTasks.filter(t => t.status === 'in-progress');
  const doneTasks = myTasks.filter(t => t.status === 'done');

  const stats = [
    { title: 'Total Projects', value: totalProjects, icon: Target, color: 'from-blue-500 to-cyan-500' },
    { title: 'Completed', value: completedProjects, icon: CheckCircle, color: 'from-green-500 to-emerald-500' },
    { title: 'In Progress', value: inProgressProjects, icon: Clock, color: 'from-yellow-500 to-orange-500' },
    { title: 'Avg. Progress', value: `${averageProgress}%`, icon: TrendingUp, color: 'from-purple-500 to-pink-500' }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'tasks', label: 'Tasks', icon: Flag },
    { id: 'projects', label: 'Projects', icon: Target },
    { id: 'queries', label: 'Queries', icon: MessageSquare }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900 text-white flex flex-col">
      {/* Header */}
      <Header
        user={user}
        onLogout={logout}
        searchTerm=""
        onSearchChange={() => {}}
      />

      <main className="flex-1 max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Stats Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className={`bg-gradient-to-r ${stat.color} p-6 rounded-2xl shadow-xl border border-white/10`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-white/80 text-sm font-medium">{stat.title}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <stat.icon className="w-10 h-10 text-white/30" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Navigation Tabs */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex space-x-1 bg-black/20 backdrop-blur-xl rounded-xl p-1 mb-8 border border-white/10"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              <span className="font-medium">{tab.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          {activeTab === 'overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Quick Actions */}
              <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4 flex items-center">
                  <Zap className="w-5 h-5 mr-2 text-yellow-400" />
                  Quick Actions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button
                    onClick={() => setActiveTab('tasks')}
                    className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-300 transform hover:scale-105"
                  >
                    <Flag className="w-6 h-6 mb-2" />
                    <p className="font-medium">View Tasks</p>
                  </button>
                  <button
                    onClick={() => setActiveTab('projects')}
                    className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105"
                  >
                    <Target className="w-6 h-6 mb-2" />
                    <p className="font-medium">View Projects</p>
                  </button>
                  <button
                    onClick={() => setActiveTab('queries')}
                    className="p-4 bg-gradient-to-r from-green-500 to-teal-500 rounded-xl hover:from-green-600 hover:to-teal-600 transition-all duration-300 transform hover:scale-105"
                  >
                    <MessageSquare className="w-6 h-6 mb-2" />
                    <p className="font-medium">Ask Questions</p>
                  </button>
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <h3 className="text-xl font-bold text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {myTasks.slice(0, 3).map((task) => (
                    <div key={task.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          task.status === 'done' ? 'bg-green-400' :
                          task.status === 'in-progress' ? 'bg-yellow-400' : 'bg-gray-400'
                        }`}></div>
                        <span className="text-gray-300">{task.title}</span>
                      </div>
                      <span className="text-xs text-gray-400">{task.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'tasks' && (
            <motion.div
              key="tasks"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-white mb-6">My Tasks</h2>
              
              {/* Kanban Board */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { title: 'To Do', tasks: todoTasks, color: 'from-gray-500 to-gray-600' },
                  { title: 'In Progress', tasks: inProgressTasks, color: 'from-blue-500 to-cyan-500' },
                  { title: 'Done', tasks: doneTasks, color: 'from-green-500 to-emerald-500' }
                ].map((column) => (
                  <div key={column.title} className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                    <h3 className={`text-lg font-semibold mb-4 bg-gradient-to-r ${column.color} bg-clip-text text-transparent`}>
                      {column.title} ({column.tasks.length})
                    </h3>
                    <div className="space-y-3">
                      {column.tasks.map((task) => (
                        <motion.div
                          key={task.id}
                          whileHover={{ scale: 1.02 }}
                          className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-white/20 transition-all duration-300"
                        >
                          <h4 className="font-medium text-white mb-2">{task.title}</h4>
                          <p className="text-gray-400 text-sm mb-3">{task.description}</p>
                          <div className="flex items-center justify-between">
                            <span className={`px-2 py-1 text-xs rounded-full ${
                              task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                              task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                              'bg-green-500/20 text-green-400'
                            }`}>
                              {task.priority}
                            </span>
                            {task.dueDate && (
                              <span className="text-xs text-gray-400">
                                {new Date(task.dueDate).toLocaleDateString()}
                              </span>
                            )}
                          </div>
                          {column.title !== 'Done' && (
                            <button
                              onClick={() => handleTaskStatusChange(task.id, 
                                column.title === 'To Do' ? 'in-progress' : 'done'
                              )}
                              className="mt-3 w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-2 px-4 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 text-sm"
                            >
                              {column.title === 'To Do' ? 'Start Task' : 'Mark Complete'}
                            </button>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-white mb-6">My Projects</h2>
              
              {myProjects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {myProjects.map((project) => (
                    <motion.div
                      key={project.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
                    >
                      <h3 className="text-xl font-semibold text-white mb-2">{project.name}</h3>
                      <p className="text-gray-400 text-sm mb-4">{project.description}</p>

                      <div className="flex items-center justify-between text-sm text-gray-300 mb-2">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Due: {new Date(project.dueDate).toLocaleDateString()}
                        </span>
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          project.status === 'completed' ? 'bg-green-500/20 text-green-400' :
                          project.status === 'ongoing' ? 'bg-blue-500/20 text-blue-400' :
                          'bg-gray-500/20 text-gray-400'
                        }`}>
                          {project.status}
                        </span>
                      </div>

                      <div className="mb-4">
                        <div className="flex justify-between text-sm text-gray-300 mb-1">
                          <span>Progress</span>
                          <span>{project.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-2">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${project.progress}%` }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="bg-gradient-to-r from-cyan-500 to-blue-500 h-2 rounded-full"
                          />
                        </div>
                      </div>

                      <div className="space-y-2 mb-4">
                        <h4 className="font-semibold text-gray-300">Instructions:</h4>
                        <p className="text-sm text-gray-400">{project.instructions}</p>
                      </div>

                      <div className="flex space-x-3">
                        <button
                          onClick={() => { setSelectedProject(project); setShowProgressModal(true); }}
                          className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white py-2 px-4 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 flex items-center justify-center space-x-2"
                        >
                          <Clock className="h-4 w-4" />
                          <span>Update Progress</span>
                        </button>
                        {project.status !== 'completed' && (
                          <button
                            onClick={() => handleMarkComplete(project.id)}
                            className="bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition-all duration-300 flex items-center justify-center space-x-2"
                          >
                            <CheckCircle className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-8 text-center border border-white/10">
                  <Target className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-300">No projects assigned to you yet.</p>
                  <p className="text-sm text-gray-400 mt-2">Please contact your administrator for project assignments.</p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'queries' && (
            <motion.div
              key="queries"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Query System</h2>
              
              <div className="bg-black/20 backdrop-blur-xl rounded-2xl p-6 border border-white/10">
                <div className="space-y-4 max-h-80 overflow-y-auto pr-2 mb-4">
                  {queries.map((q) => (
                    <div key={q.id} className="bg-white/5 p-4 rounded-xl border border-white/10">
                      <p className="font-semibold text-purple-400 mb-1">You: {q.question}</p>
                      <p className="text-gray-300 mb-2">Admin: {q.answer}</p>
                      <p className="text-xs text-gray-500 text-right">{new Date(q.timestamp).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
                <form onSubmit={handleSendQuery} className="flex space-x-3">
                  <input
                    type="text"
                    value={newQuery}
                    onChange={(e) => setNewQuery(e.target.value)}
                    placeholder="Ask your admin a question..."
                    className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3 rounded-xl hover:from-cyan-600 hover:to-blue-600 transition-all duration-300 flex items-center space-x-2"
                  >
                    <Send className="h-5 w-5" />
                    <span>Send</span>
                  </button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Progress Modal */}
        {showProgressModal && (
          <ProgressModal
            project={selectedProject}
            onSave={handleUpdateProgress}
            onClose={() => setShowProgressModal(false)}
            isOpen={showProgressModal}
          />
        )}
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default UserDashboard;