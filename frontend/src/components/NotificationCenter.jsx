import React from 'react'
import { X, AlertCircle, CheckCircle, Info, AlertTriangle } from 'lucide-react'
import useStore from '../store/useStore'

const NotificationCenter = () => {
  const { notifications, removeNotification, clearNotifications } = useStore()

  const getNotificationIcon = (type) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-success-600" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-warning-600" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-danger-600" />
      default:
        return <Info className="w-5 h-5 text-primary-600" />
    }
  }

  const getNotificationBg = (type) => {
    switch (type) {
      case 'success':
        return 'bg-success-50 border-success-200'
      case 'warning':
        return 'bg-warning-50 border-warning-200'
      case 'error':
        return 'bg-danger-50 border-danger-200'
      default:
        return 'bg-primary-50 border-primary-200'
    }
  }

  if (notifications.length === 0) {
    return null
  }

  return (
    <div className="fixed top-4 right-4 z-50 max-w-sm w-full space-y-2">
      <div className="flex justify-between items-center mb-2">
        <h3 className="text-sm font-medium text-gray-900">Notifications</h3>
        <button
          onClick={clearNotifications}
          className="text-xs text-gray-500 hover:text-gray-700"
        >
          Clear all
        </button>
      </div>
      
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`${getNotificationBg(notification.type)} border rounded-lg p-3 shadow-sm`}
        >
          <div className="flex items-start">
            <div className="flex-shrink-0">
              {getNotificationIcon(notification.type)}
            </div>
            <div className="ml-3 flex-1">
              <p className="text-sm text-gray-900">{notification.message}</p>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(notification.timestamp).toLocaleTimeString()}
              </p>
            </div>
            <button
              onClick={() => removeNotification(notification.id)}
              className="ml-2 flex-shrink-0 text-gray-400 hover:text-gray-600"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default NotificationCenter
