import React from 'react'
import { AlertTriangle, Clock, X } from 'lucide-react'

const AlertBanner = ({ overdueProjects, dueSoonProjects, onDismiss }) => {
  const hasAlerts = overdueProjects.length > 0 || dueSoonProjects.length > 0

  if (!hasAlerts) return null

  return (
    <div className="bg-warning-50 border-l-4 border-warning-400 p-4 mb-6">
      <div className="flex">
        <div className="flex-shrink-0">
          <AlertTriangle className="h-5 w-5 text-warning-400" />
        </div>
        <div className="ml-3 flex-1">
          <h3 className="text-sm font-medium text-warning-800">
            Project Alerts
          </h3>
          <div className="mt-2 text-sm text-warning-700">
            {overdueProjects.length > 0 && (
              <div className="mb-2">
                <strong>{overdueProjects.length} project(s) overdue:</strong>
                <ul className="list-disc list-inside ml-4">
                  {overdueProjects.map(project => (
                    <li key={project.id}>{project.name}</li>
                  ))}
                </ul>
              </div>
            )}
            {dueSoonProjects.length > 0 && (
              <div>
                <strong>{dueSoonProjects.length} project(s) due soon:</strong>
                <ul className="list-disc list-inside ml-4">
                  {dueSoonProjects.map(project => (
                    <li key={project.id}>{project.name}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
        <div className="ml-auto pl-3">
          <button
            onClick={onDismiss}
            className="inline-flex text-warning-400 hover:text-warning-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default AlertBanner
