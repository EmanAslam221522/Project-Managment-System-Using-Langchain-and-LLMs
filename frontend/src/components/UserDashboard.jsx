import React, { useState, useEffect } from 'react';
import { Calendar, Clock, MessageSquare, LogOut, Bell, CheckCircle, AlertCircle, User, TrendingUp, Star, Target } from 'lucide-react';
import { toast } from 'react-hot-toast';
import ProjectCard from './ProjectCard';
import ProgressModal from './ProgressModal';

const UserDashboard = ({ user, onLogout }) => {
  const [myProjects, setMyProjects] = useState([]);
  const [showProgressModal, setShowProgressModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [queries, setQueries] = useState([]);
  const [newQuery, setNewQuery] = useState('');

  // Mock data for user's assigned projects
  useEffect(() => {
    const mockProjects = [
      {
        id: 1,
        name: 'Website Redesign',
        description: 'Complete redesign of company website with modern UI/UX',
        status: 'ongoing',
        progress: 65,
        startDate: '2024-01-15',
        dueDate: '2024-02-15',
        assignedTo: user.name,
        priority: 'high',
        instructions: 'Focus on mobile responsiveness and accessibility. Use modern design principles.',
        deliverables: ['Wireframes', 'Mockups', 'Frontend Implementation', 'Testing']
      },
      {
        id: 2,
        name: 'Mobile App Development',
        description: 'iOS and Android app development for customer portal',
        status: 'pending',
        progress: 0,
        startDate: '2024-02-01',
        dueDate: '2024-04-01',
        assignedTo: user.name,
        priority: 'medium',
        instructions: 'Follow the provided design system and ensure cross-platform compatibility.',
        deliverables: ['App Design', 'iOS App', 'Android App', 'App Store Submission']
      },
      {
        id: 3,
        name: 'Database Optimization',
        description: 'Optimize database performance and implement caching',
        status: 'ongoing',
        progress: 30,
        startDate: '2024-01-20',
        dueDate: '2024-03-20',
        assignedTo: user.name,
        priority: 'high',
        instructions: 'Focus on query optimization and implement Redis caching.',
        deliverables: ['Performance Analysis', 'Query Optimization', 'Caching Implementation', 'Testing']
      }
    ];
    setMyProjects(mockProjects);

    const mockQueries = [
      {
        id: 1,
        question: 'What design tools should I use for the wireframes?',
        answer: 'Please use Figma for wireframes and Adobe XD for mockups.',
        timestamp: '2024-01-20 10:30'
      },
      {
        id: 2,
        question: 'What is the deadline for the first deliverable?',
        answer: 'The wireframes should be completed by January 25th.',
        timestamp: '2024-01-19 14:15'
      }
    ];
    setQueries(mockQueries);
  }, [user.name]);

  const handleUpdateProgress = (projectId, newProgress, notes) => {
    setMyProjects(prev => prev.map(project => 
      project.id === projectId 
        ? { 
            ...project, 
            progress: newProgress,
            status: newProgress === 100 ? 'completed' : project.status,
            lastUpdated: new Date().toISOString()
          }
        : project
    ));
    toast.success('Progress updated successfully!');
    setShowProgressModal(false);
  };

  const handleSubmitQuery = (e) => {
    e.preventDefault();
    if (newQuery.trim()) {
      const query = {
        id: Date.now(),
        question: newQuery,
        answer: 'Your query has been submitted. Admin will respond soon.',
        timestamp: new Date().toLocaleString()
      };
      setQueries(prev => [query, ...prev]);
      setNewQuery('');
      toast.success('Query submitted successfully!');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'bg-green-100 text-green-800';
      case 'ongoing': return 'bg-blue-100 text-blue-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-lg shadow-lg border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-2 rounded-lg">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">User Dashboard</h1>
                <p className="text-sm text-gray-600">Welcome back, {user.name}!</p>
              </div>
            </div>
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition duration-300"
            >
              <LogOut className="w-4 h-4" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Projects</p>
                <p className="text-3xl font-bold">{myProjects.length}</p>
              </div>
              <Target className="w-8 h-8 text-blue-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm font-medium">Completed</p>
                <p className="text-3xl font-bold">{myProjects.filter(p => p.status === 'completed').length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-yellow-500 to-yellow-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-yellow-100 text-sm font-medium">In Progress</p>
                <p className="text-3xl font-bold">{myProjects.filter(p => p.status === 'ongoing').length}</p>
              </div>
              <TrendingUp className="w-8 h-8 text-yellow-200" />
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-100 text-sm font-medium">Avg Progress</p>
                <p className="text-3xl font-bold">
                  {myProjects.length > 0 
                    ? Math.round(myProjects.reduce((acc, p) => acc + p.progress, 0) / myProjects.length)
                    : 0}%
                </p>
              </div>
              <Star className="w-8 h-8 text-purple-200" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Projects Section */}
          <div className="lg:col-span-2">
            <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Target className="w-6 h-6 mr-2 text-indigo-600" />
                My Projects
              </h2>
              
              {myProjects.length > 0 ? (
                <div className="space-y-6">
                  {myProjects.map(project => (
                    <div key={project.id} className="bg-gradient-to-r from-white to-gray-50 rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{project.name}</h3>
                          <p className="text-gray-600 mt-1">{project.description}</p>
                        </div>
                        <div className="flex space-x-2">
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                            {project.status}
                          </span>
                          <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityColor(project.priority)}`}>
                            {project.priority}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm font-medium text-gray-700">Progress</span>
                          <span className="text-sm font-bold text-indigo-600">{project.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                            style={{ width: `${project.progress}%` }}
                          ></div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                        <div className="flex items-center text-gray-600">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>Start: {new Date(project.startDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center text-gray-600">
                          <Clock className="w-4 h-4 mr-2" />
                          <span>Due: {new Date(project.dueDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                      
                      {project.instructions && (
                        <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                          <h4 className="font-medium text-blue-900 mb-1">Instructions:</h4>
                          <p className="text-blue-800 text-sm">{project.instructions}</p>
                        </div>
                      )}
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => {
                            setSelectedProject(project);
                            setShowProgressModal(true);
                          }}
                          className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300 flex items-center justify-center space-x-2"
                        >
                          <TrendingUp className="w-4 h-4" />
                          <span>Update Progress</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Target className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No projects assigned</h3>
                  <p className="text-gray-600">Contact your admin to get assigned to projects.</p>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Query System */}
            <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
                <MessageSquare className="w-5 h-5 mr-2 text-indigo-600" />
                Ask Questions
              </h3>
              
              <form onSubmit={handleSubmitQuery} className="mb-4">
                <textarea
                  value={newQuery}
                  onChange={(e) => setNewQuery(e.target.value)}
                  placeholder="Ask a question about your projects..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
                  rows="3"
                />
                <button
                  type="submit"
                  className="w-full mt-3 bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300"
                >
                  Submit Query
                </button>
              </form>
              
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {queries.map(query => (
                  <div key={query.id} className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-gray-900 mb-1">{query.question}</p>
                    <p className="text-xs text-gray-600 mb-1">{query.answer}</p>
                    <p className="text-xs text-gray-500">{query.timestamp}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/80 backdrop-blur-lg rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300 flex items-center justify-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Mark Complete</span>
                </button>
                <button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-2 px-4 rounded-lg font-medium transition duration-300 flex items-center justify-center space-x-2">
                  <MessageSquare className="w-4 h-4" />
                  <span>Contact Admin</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Progress Modal */}
      {showProgressModal && selectedProject && (
        <ProgressModal
          project={selectedProject}
          onClose={() => setShowProgressModal(false)}
          onUpdate={handleUpdateProgress}
        />
      )}
    </div>
  );
};

export default UserDashboard;