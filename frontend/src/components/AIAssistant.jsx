import React, { useState } from 'react'
import { Bot, Sparkles, Lightbulb, AlertTriangle, Calendar, TrendingUp } from 'lucide-react'
import apiService from '../services/api'

const AIAssistant = ({ onClose }) => {
  const [isOpen, setIsOpen] = useState(true)
  const [activeTab, setActiveTab] = useState('suggestions')
  const [loading, setLoading] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [error, setError] = useState(null)

  const getAISuggestions = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await apiService.getTaskSuggestions({
        project_context: 'General project management tasks',
        current_progress: 0,
        goals: 'Improve project management efficiency'
      })
      
      if (response.success) {
        // Parse the AI response and extract suggestions
        const aiData = typeof response.data === 'string' ? JSON.parse(response.data) : response.data
        setSuggestions(aiData.tasks || [])
      } else {
        // Use fallback data if API keys not configured
        setSuggestions([
          {
            title: "Review project requirements",
            description: "Analyze and document all project requirements",
            priority: "high"
          },
          {
            title: "Create project timeline", 
            description: "Develop a detailed project schedule",
            priority: "high"
          },
          {
            title: "Set up development environment",
            description: "Prepare tools and infrastructure", 
            priority: "medium"
          },
          {
            title: "Implement core features",
            description: "Develop the main functionality",
            priority: "high"
          }
        ])
      }
    } catch (error) {
      console.error('Error getting AI suggestions:', error)
      setError('Failed to get AI suggestions')
      // Use fallback data
      setSuggestions([
        {
          title: "Review project requirements",
          description: "Analyze and document all project requirements",
          priority: "high"
        },
        {
          title: "Create project timeline", 
          description: "Develop a detailed project schedule",
          priority: "high"
        },
        {
          title: "Set up development environment",
          description: "Prepare tools and infrastructure", 
          priority: "medium"
        },
        {
          title: "Implement core features",
          description: "Develop the main functionality",
          priority: "high"
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const getProjectPlan = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await apiService.getProjectPlan({
        project_name: 'Project Management System',
        description: 'A comprehensive project management solution',
        timeline: '3 months',
        team_size: 5
      })
      
      if (response.success) {
        const aiData = typeof response.data === 'string' ? JSON.parse(response.data) : response.data
        setSuggestions(aiData.phases || [])
      } else {
        // Use fallback data
        setSuggestions([
          {
            title: "Phase 1: Planning & Setup",
            description: "Project initialization, requirements gathering, and team setup",
            priority: "high"
          },
          {
            title: "Phase 2: Development",
            description: "Core feature development and testing",
            priority: "high"
          },
          {
            title: "Phase 3: Testing & Deployment",
            description: "Quality assurance and production deployment",
            priority: "medium"
          }
        ])
      }
    } catch (error) {
      console.error('Error getting project plan:', error)
      setError('Failed to get project plan')
      setSuggestions([
        {
          title: "Phase 1: Planning & Setup",
          description: "Project initialization, requirements gathering, and team setup",
          priority: "high"
        },
        {
          title: "Phase 2: Development",
          description: "Core feature development and testing",
          priority: "high"
        },
        {
          title: "Phase 3: Testing & Deployment",
          description: "Quality assurance and production deployment",
          priority: "medium"
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const getRiskAssessment = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const response = await apiService.getRiskAssessment({
        project_context: 'Project Management System',
        current_phase: 'Development',
        team_experience: 'Mixed'
      })
      
      if (response.success) {
        const aiData = typeof response.data === 'string' ? JSON.parse(response.data) : response.data
        setSuggestions(aiData.risks || [])
      } else {
        // Use fallback data
        setSuggestions([
          {
            title: "Technical Complexity",
            description: "High complexity in AI integration and real-time features",
            priority: "high"
          },
          {
            title: "Timeline Pressure",
            description: "Tight deadlines may affect quality",
            priority: "medium"
          },
          {
            title: "Resource Availability",
            description: "Team availability and skill gaps",
            priority: "medium"
          }
        ])
      }
    } catch (error) {
      console.error('Error getting risk assessment:', error)
      setError('Failed to get risk assessment')
      setSuggestions([
        {
          title: "Technical Complexity",
          description: "High complexity in AI integration and real-time features",
          priority: "high"
        },
        {
          title: "Timeline Pressure",
          description: "Tight deadlines may affect quality",
          priority: "medium"
        },
        {
          title: "Resource Availability",
          description: "Team availability and skill gaps",
          priority: "medium"
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  const handleAction = () => {
    switch (activeTab) {
      case 'suggestions':
        getAISuggestions()
        break
      case 'plan':
        getProjectPlan()
        break
      case 'risks':
        getRiskAssessment()
        break
      default:
        getAISuggestions()
    }
  }

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b bg-primary-50">
          <h2 className="text-xl font-semibold text-gray-900 flex items-center space-x-2">
            <Bot className="w-6 h-6 text-blue-600" />
            <span>AI Assistant</span>
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setActiveTab('suggestions')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'suggestions'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Lightbulb className="w-4 h-4 inline mr-2" />
              Suggestions
            </button>
            <button
              onClick={() => setActiveTab('plan')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'plan'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <Calendar className="w-4 h-4 inline mr-2" />
              Project Plan
            </button>
            <button
              onClick={() => setActiveTab('risks')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'risks'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <AlertTriangle className="w-4 h-4 inline mr-2" />
              Risk Assessment
            </button>
          </div>

          <div className="mb-6">
            <button
              onClick={handleAction}
              disabled={loading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-700 hover:to-purple-700 transition duration-300 flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Getting AI Insights...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Get AI Insights</span>
                </>
              )}
            </button>
          </div>

          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {loading && (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Getting AI insights...</p>
            </div>
          )}

          {!loading && suggestions.length > 0 && (
            <div className="space-y-3">
              {suggestions.map((item, index) => (
                <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        item.priority === 'high' 
                          ? 'bg-red-100 text-red-800'
                          : item.priority === 'medium'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-green-100 text-green-800'
                      }`}>
                        {item.priority} priority
                      </span>
                    </div>
                    <button className="ml-4 p-2 text-gray-400 hover:text-blue-600 transition-colors">
                      <TrendingUp className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {!loading && suggestions.length === 0 && !error && (
            <div className="text-center text-gray-500 py-4">
              <Bot className="w-8 h-8 mx-auto mb-2 text-gray-300" />
              <p className="text-sm">Click "Get AI Insights" to start</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AIAssistant