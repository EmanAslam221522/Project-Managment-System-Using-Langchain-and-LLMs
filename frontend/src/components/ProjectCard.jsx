import React from 'react'
import { Calendar, User, Edit, Trash2, CheckCircle } from 'lucide-react'
import { formatDate, getStatusColor, isOverdue, isDueSoon, getDaysUntilDue } from '../utils/dateUtils'
import useStore from '../store/useStore'

const ProjectCard = ({ project, onEdit, onDelete, onUpdateProgress }) => {
  const { currentUser } = useStore()
  const isAdmin = currentUser.role === 'admin'
  
  const daysUntilDue = getDaysUntilDue(project.dueDate)
  const isProjectOverdue = isOverdue(project.dueDate)
  const isProjectDueSoon = isDueSoon(project.dueDate)

  const getDueDateColor = () => {
    if (isProjectOverdue) return 'text-danger-600'
    if (isProjectDueSoon) return 'text-warning-600'
    return 'text-gray-600'
  }

  const getDueDateText = () => {
    if (isProjectOverdue) return `Overdue by ${Math.abs(daysUntilDue)} days`
    if (isProjectDueSoon) return `Due in ${daysUntilDue} days`
    return `Due in ${daysUntilDue} days`
  }

  return (
    <div className="card p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{project.name}</h3>
          <p className="text-gray-600 text-sm mb-3">{project.description}</p>
        </div>
        {isAdmin && (
          <div className="flex space-x-2 ml-4">
            <button
              onClick={() => onEdit(project)}
              className="btn btn-sm btn-secondary"
            >
              <Edit className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(project.id)}
              className="btn btn-sm btn-danger"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      <div className="space-y-3">
        {/* Status and Priority */}
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
            {project.status}
          </span>
          {project.priority && (
            <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
              project.priority === 'high' ? 'bg-danger-100 text-danger-800 border-danger-200' :
              project.priority === 'medium' ? 'bg-warning-100 text-warning-800 border-warning-200' :
              'bg-success-100 text-success-800 border-success-200'
            }`}>
              {project.priority}
            </span>
          )}
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="text-sm font-medium text-gray-700">Progress</span>
            <span className="text-sm text-gray-600">{project.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-primary-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${project.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Due Date */}
        <div className="flex items-center space-x-2 text-sm">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-gray-600">Due: {formatDate(project.dueDate)}</span>
          <span className={`text-xs font-medium ${getDueDateColor()}`}>
            ({getDueDateText()})
          </span>
        </div>

        {/* Start Date */}
        <div className="flex items-center space-x-2 text-sm">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className="text-gray-600">Started: {formatDate(project.startDate)}</span>
        </div>

        {/* Progress Update Button for Users */}
        {!isAdmin && project.status !== 'completed' && (
          <button
            onClick={() => onUpdateProgress(project)}
            className="btn btn-sm btn-primary w-full"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Update Progress
          </button>
        )}

        {/* Complete Project Button for Admin */}
        {isAdmin && project.status !== 'completed' && (
          <button
            onClick={() => onUpdateProgress(project)}
            className="btn btn-sm btn-success w-full"
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Mark as Complete
          </button>
        )}
      </div>
    </div>
  )
}

export default ProjectCard
