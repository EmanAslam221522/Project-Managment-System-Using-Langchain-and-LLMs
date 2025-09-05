import React, { useState, useEffect } from 'react'
import { Plus, Download, Filter, Search, User, Settings, AlertTriangle } from 'lucide-react'
import useStore from '../store/useStore'
import ProjectCard from './ProjectCard'
import ProjectForm from './ProjectForm'
import ProgressModal from './ProgressModal'
import StatsCard from './StatsCard'
import AlertBanner from './AlertBanner'
import AIAssistant from './AIAssistant'
import { exportProjectsToPDF } from '../utils/pdfExport'
import apiService from '../services/api'

const Dashboard = () => {
  const {
    projects,
    currentUser,
    addProject,
    updateProject,
    deleteProject,
    getOngoingProjects,
    getCompletedProjects,
    getPendingProjects,
    getOverdueProjects,
    getDueSoonProjects,
    addNotification
  } = useStore()

  // Backend integration state
  const [backendProjects, setBackendProjects] = useState([])
  const [dashboardData, setDashboardData] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  const [showProjectForm, setShowProjectForm] = useState(false)
  const [showProgressModal, setShowProgressModal] = useState(false)
  const [editingProject, setEditingProject] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState('dueDate')
  const [showAlerts, setShowAlerts] = useState(true)

  const isAdmin = currentUser.role === 'admin'

  // Load data from backend
  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setIsLoading(true)
        const data = await apiService.getDashboardData()
        setDashboardData(data)
        setBackendProjects(data.recent_projects || [])
      } catch (err) {
        console.error('Failed to load dashboard data:', err)
        setError('Failed to load dashboard data. Using local data.')
        // Fallback to local data
        setBackendProjects(projects)
      } finally {
        setIsLoading(false)
      }
    }

    loadDashboardData()
  }, [projects])

  // Get filtered and sorted projects
  const getFilteredProjects = () => {
    let filtered = projects

    // Filter by status
    if (filter !== 'all') {
      filtered = filtered.filter(project => project.status === filter)
    }

    // Filter by search term
    if (searchTerm) {
      filtered = filtered.filter(project =>
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (project.assignedTo && project.assignedTo.toLowerCase().includes(searchTerm.toLowerCase()))
      )
    }

    // Sort projects
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'dueDate':
          return new Date(a.dueDate) - new Date(b.dueDate)
        case 'progress':
          return b.progress - a.progress
        case 'priority':
          const priorityOrder = { high: 3, medium: 2, low: 1 }
          return (priorityOrder[b.priority] || 0) - (priorityOrder[a.priority] || 0)
        default:
          return 0
      }
    })

    return filtered
  }

  const handleAddProject = () => {
    setEditingProject(null)
    setShowProjectForm(true)
  }

  const handleEditProject = (project) => {
    setEditingProject(project)
    setShowProjectForm(true)
  }

  const handleSaveProject = async (projectData) => {
    try {
      if (editingProject) {
        await apiService.updateProject(editingProject.id, projectData)
        updateProject(editingProject.id, projectData)
      } else {
        const newProject = await apiService.createProject(projectData)
        addProject(newProject)
      }
      setShowProjectForm(false)
      setEditingProject(null)
      addNotification({
        type: 'success',
        message: `Project ${editingProject ? 'updated' : 'created'} successfully`
      })
    } catch (err) {
      console.error('Failed to save project:', err)
      addNotification({
        type: 'error',
        message: 'Failed to save project'
      })
    }
  }

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await apiService.deleteProject(projectId)
        deleteProject(projectId)
        addNotification({
          type: 'success',
          message: 'Project deleted successfully'
        })
      } catch (err) {
        console.error('Failed to delete project:', err)
        addNotification({
          type: 'error',
          message: 'Failed to delete project'
        })
      }
    }
  }

  const handleUpdateProgress = (project) => {
    setSelectedProject(project)
    setShowProgressModal(true)
  }

  const handleSaveProgress = async (projectId, updates) => {
    try {
      await apiService.updateProject(projectId, updates)
      updateProject(projectId, updates)
      setShowProgressModal(false)
      setSelectedProject(null)
      
      if (updates.status === 'completed') {
        addNotification({
          type: 'success',
          message: 'Project has been completed!'
        })
      } else {
        addNotification({
          type: 'success',
          message: 'Progress updated successfully'
        })
      }
    } catch (err) {
      console.error('Failed to update progress:', err)
      addNotification({
        type: 'error',
        message: 'Failed to update progress'
      })
    }
  }

  const handleExportProjects = () => {
    const filteredProjects = getFilteredProjects()
    const title = filter === 'all' ? 'All Projects' : `${filter.charAt(0).toUpperCase() + filter.slice(1)} Projects`
    exportProjectsToPDF(filteredProjects, title)
  }

  const filteredProjects = getFilteredProjects()
  const overdueProjects = getOverdueProjects()
  const dueSoonProjects = getDueSoonProjects()

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Project Management System</h1>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <User className="w-4 h-4" />
                <span>{currentUser.name} ({currentUser.role})</span>
              </div>
              <button className="btn btn-sm btn-secondary">
                <Settings className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Alerts */}
        {showAlerts && (
          <AlertBanner
            overdueProjects={overdueProjects}
            dueSoonProjects={dueSoonProjects}
            onDismiss={() => setShowAlerts(false)}
          />
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Projects"
            value={dashboardData?.stats?.total_projects || projects.length}
            icon={TrendingUp}
            color="primary"
          />
          <StatsCard
            title="Ongoing Projects"
            value={dashboardData?.stats?.ongoing_projects || getOngoingProjects().length}
            icon={Clock}
            color="warning"
          />
          <StatsCard
            title="Completed Projects"
            value={dashboardData?.stats?.completed_projects || getCompletedProjects().length}
            icon={CheckCircle}
            color="success"
          />
          <StatsCard
            title="Overdue Projects"
            value={dashboardData?.stats?.overdue_projects || overdueProjects.length}
            icon={AlertTriangle}
            color="danger"
            subtitle={dashboardData?.stats?.due_soon_projects > 0 ? `${dashboardData.stats.due_soon_projects} due soon` : ''}
          />
        </div>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="input pl-10 w-full sm:w-64"
                />
              </div>

              {/* Filter */}
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="select w-full sm:w-32"
              >
                <option value="all">All</option>
                <option value="pending">Pending</option>
                <option value="ongoing">Ongoing</option>
                <option value="completed">Completed</option>
              </select>

              {/* Sort */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="select w-full sm:w-32"
              >
                <option value="dueDate">Due Date</option>
                <option value="name">Name</option>
                <option value="progress">Progress</option>
                <option value="priority">Priority</option>
              </select>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleExportProjects}
                className="btn btn-secondary"
              >
                <Download className="w-4 h-4 mr-2" />
                Export PDF
              </button>
              {isAdmin && (
                <button
                  onClick={handleAddProject}
                  className="btn btn-primary"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Project
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map(project => (
            <ProjectCard
              key={project.id}
              project={project}
              onEdit={handleEditProject}
              onDelete={handleDeleteProject}
              onUpdateProgress={handleUpdateProgress}
            />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <TrendingUp className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
            <p className="text-gray-600">
              {searchTerm || filter !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : isAdmin
                ? 'Get started by creating your first project'
                : 'No projects have been assigned to you yet'
              }
            </p>
          </div>
        )}
      </div>

      {/* Modals */}
      <ProjectForm
        project={editingProject}
        onSave={handleSaveProject}
        onCancel={() => {
          setShowProjectForm(false)
          setEditingProject(null)
        }}
        isOpen={showProjectForm}
      />

      <ProgressModal
        project={selectedProject}
        onSave={handleSaveProgress}
        onCancel={() => {
          setShowProgressModal(false)
          setSelectedProject(null)
        }}
        isOpen={showProgressModal}
      />

      {/* AI Assistant */}
      {selectedProject && (
        <AIAssistant
          project={selectedProject}
          onSuggestionApplied={(suggestion) => {
            console.log('AI suggestion applied:', suggestion)
            addNotification({
              type: 'info',
              message: 'AI suggestion applied successfully'
            })
          }}
        />
      )}
    </div>
  )
}

export default Dashboard
