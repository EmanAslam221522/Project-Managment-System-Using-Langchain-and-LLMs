import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Users, Calendar, TrendingUp, MessageSquare, Settings, LogOut, Bell, Search, BarChart3, Edit3, Trash2, Flag, Shield, Bot } from 'lucide-react';
import { toast } from 'react-hot-toast';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';
import Header from './Header';
import Footer from './Footer';
import ProjectForm from './ProjectForm';
import ProjectCard from './ProjectCard';
import StatsCard from './StatsCard';
import AIAssistant from './AIAssistant';
import AIChatAssistant from './AIChatAssistant';
import AnalyticsDashboard from './AnalyticsDashboard';
import UserManagement from './UserManagement';
import TeamsManagement from './TeamsManagement';
import TaskManagement from './TaskManagement';
import TimelineView from './TimelineView';
import PerformanceMetrics from './PerformanceMetrics';
import AIStatusPanel from './AIStatusPanel';

const AdminDashboard = () => {
  const { user, logout, users, addUser, updateUser, deleteUser } = useAuth();
  const { tasks, projects, addTask, updateTask, deleteTask, addProject, updateProject, deleteProject } = useTasks();
  const [showProjectForm, setShowProjectForm] = useState(false);
  const [showAIAssistant, setShowAIAssistant] = useState(false);
  const [showAIChat, setShowAIChat] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showUserManagement, setShowUserManagement] = useState(false);
  const [showTeamsManagement, setShowTeamsManagement] = useState(false);
  const [teams, setTeams] = useState([]);
  const [showTaskManagement, setShowTaskManagement] = useState(false);
  const [showTimeline, setShowTimeline] = useState(false);
  const [showPerformance, setShowPerformance] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [notifications, setNotifications] = useState([]);

  // Initialize notifications
  useEffect(() => {
    const mockNotifications = [
      { id: 1, message: 'Website Redesign is 65% complete', type: 'progress', time: '2 hours ago' },
      { id: 2, message: 'Mobile App Development deadline approaching', type: 'deadline', time: '1 day ago' },
      { id: 3, message: 'Database Migration completed successfully', type: 'success', time: '2 days ago' }
    ];
    setNotifications(mockNotifications);
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || project.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const stats = {
    total: projects.length,
    ongoing: projects.filter(p => p.status === 'ongoing').length,
    completed: projects.filter(p => p.status === 'completed').length,
    pending: projects.filter(p => p.status === 'pending').length
  };

  const handleSaveProject = (projectData) => {
    if (editingProject) {
      updateProject(editingProject.id, projectData);
      toast.success('Project updated successfully!');
    } else {
      addProject(projectData);
      toast.success('Project added successfully!');
    }
    setShowProjectForm(false);
    setEditingProject(null);
  };

  const handleEditProject = (project) => {
    setEditingProject(project);
    setShowProjectForm(true);
  };

  const handleDeleteProject = (id) => {
    deleteProject(id);
    toast.success('Project deleted successfully!');
  };

  // Team management functions
  const handleAddTeam = (teamData) => {
    const newTeam = {
      id: Date.now(),
      ...teamData,
      createdAt: new Date().toISOString()
    };
    setTeams(prev => [...prev, newTeam]);
    toast.success('Team created successfully!');
  };

  const handleUpdateTeam = (teamId, teamData) => {
    setTeams(prev => prev.map(team => 
      team.id === teamId ? { ...team, ...teamData, updatedAt: new Date().toISOString() } : team
    ));
    toast.success('Team updated successfully!');
  };

  const handleDeleteTeam = (teamId) => {
    setTeams(prev => prev.filter(team => team.id !== teamId));
    toast.success('Team deleted successfully!');
  };

  const handleAddMemberToTeam = (teamId, userId) => {
    setTeams(prev => prev.map(team => 
      team.id === teamId 
        ? { ...team, members: [...(team.members || []), userId] }
        : team
    ));
    toast.success('Member added to team!');
  };

  const handleRemoveMemberFromTeam = (teamId, userId) => {
    setTeams(prev => prev.map(team => 
      team.id === teamId 
        ? { ...team, members: (team.members || []).filter(id => id !== userId) }
        : team
    ));
    toast.success('Member removed from team!');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-blue-900 text-white flex flex-col">
      {/* Header */}
      <Header
        user={user}
        onLogout={logout}
        onShowAIChat={() => setShowAIChat(true)}
        onShowAnalytics={() => setShowAnalytics(true)}
        onShowUserManagement={() => setShowUserManagement(true)}
        onShowTeamsManagement={() => setShowTeamsManagement(true)}
        onShowTaskManagement={() => setShowTaskManagement(true)}
        onShowTimeline={() => setShowTimeline(true)}
        onShowPerformance={() => setShowPerformance(true)}
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
      />

      <div className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* AI Status Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <AIStatusPanel />
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8"
        >
          <StatsCard
            title="Total Projects"
            value={stats.total}
            icon={Calendar}
            color="blue"
            change="+12%"
          />
          <StatsCard
            title="Ongoing"
            value={stats.ongoing}
            icon={TrendingUp}
            color="yellow"
            change="+5%"
          />
          <StatsCard
            title="Completed"
            value={stats.completed}
            icon={Users}
            color="green"
            change="+8%"
          />
          <StatsCard
            title="Pending"
            value={stats.pending}
            icon={Bell}
            color="red"
            change="-2%"
          />
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-6 mb-8 border border-white/10"
        >
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-4 sm:space-y-0">
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowProjectForm(true)}
                className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-6 py-3 rounded-lg hover:from-purple-600 hover:to-pink-600 transition duration-300 flex items-center space-x-2 shadow-lg"
              >
                <Plus className="h-5 w-5" />
                <span>Create Project</span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowAIAssistant(true)}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 text-white px-6 py-3 rounded-lg hover:from-blue-600 hover:to-cyan-600 transition duration-300 flex items-center space-x-2 shadow-lg"
              >
                <Bot className="h-5 w-5" />
                <span>AI Assistant</span>
              </motion.button>
            </div>
            
            <div className="flex items-center space-x-4">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-6 border border-white/10 hover:border-white/20 transition-all duration-300"
            >
              <ProjectCard
                project={project}
                onEdit={handleEditProject}
                onDelete={handleDeleteProject}
              />
            </motion.div>
          ))}
        </motion.div>

        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <div className="bg-black/20 backdrop-blur-xl rounded-2xl shadow-lg p-8 border border-white/10">
              <Calendar className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">No projects found</h3>
              <p className="text-gray-400 mb-6">Create your first project to get started</p>
              <button
                onClick={() => setShowProjectForm(true)}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition duration-300"
              >
                Create Project
              </button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Modals */}
      {showProjectForm && (
        <ProjectForm
          project={editingProject}
          onSave={handleSaveProject}
          onClose={() => {
            setShowProjectForm(false);
            setEditingProject(null);
          }}
        />
      )}

      {showAIAssistant && (
        <AIAssistant
          onClose={() => setShowAIAssistant(false)}
        />
      )}

      {showAIChat && (
        <AIChatAssistant
          onClose={() => setShowAIChat(false)}
        />
      )}

      {showAnalytics && (
        <AnalyticsDashboard
          onClose={() => setShowAnalytics(false)}
        />
      )}

      {showUserManagement && (
        <UserManagement
          onClose={() => setShowUserManagement(false)}
          users={users}
          onAddUser={addUser}
          onUpdateUser={updateUser}
          onDeleteUser={deleteUser}
        />
      )}

      {showTeamsManagement && (
        <TeamsManagement
          onClose={() => setShowTeamsManagement(false)}
          teams={teams}
          users={users}
          onAddTeam={handleAddTeam}
          onUpdateTeam={handleUpdateTeam}
          onDeleteTeam={handleDeleteTeam}
          onAddMemberToTeam={handleAddMemberToTeam}
          onRemoveMemberFromTeam={handleRemoveMemberFromTeam}
        />
      )}

      {showTaskManagement && (
        <TaskManagement
          onClose={() => setShowTaskManagement(false)}
          tasks={tasks}
          onAddTask={addTask}
          onUpdateTask={updateTask}
          onDeleteTask={deleteTask}
          users={users}
          currentUser={user}
        />
      )}

      {showTimeline && (
        <TimelineView
          onClose={() => setShowTimeline(false)}
          projects={projects}
          tasks={tasks}
          currentUser={user}
        />
      )}

      {showPerformance && (
        <PerformanceMetrics
          onClose={() => setShowPerformance(false)}
          projects={projects}
          tasks={tasks}
          users={users}
          currentUser={user}
        />
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default AdminDashboard;