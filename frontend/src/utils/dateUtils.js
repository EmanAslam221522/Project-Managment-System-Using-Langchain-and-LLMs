import { format, isAfter, isBefore, differenceInDays, isToday, isTomorrow } from 'date-fns'

export const formatDate = (date) => {
  return format(new Date(date), 'MMM dd, yyyy')
}

export const formatDateTime = (date) => {
  return format(new Date(date), 'MMM dd, yyyy HH:mm')
}

export const isOverdue = (dueDate) => {
  const today = new Date()
  const due = new Date(dueDate)
  return isBefore(due, today) && !isToday(due)
}

export const isDueSoon = (dueDate) => {
  const today = new Date()
  const due = new Date(dueDate)
  const daysUntilDue = differenceInDays(due, today)
  return daysUntilDue >= 0 && daysUntilDue <= 3
}

export const getDaysUntilDue = (dueDate) => {
  const today = new Date()
  const due = new Date(dueDate)
  return differenceInDays(due, today)
}

export const getStatusColor = (status) => {
  switch (status) {
    case 'completed':
      return 'bg-success-100 text-success-800 border-success-200'
    case 'ongoing':
      return 'bg-primary-100 text-primary-800 border-primary-200'
    case 'pending':
      return 'bg-warning-100 text-warning-800 border-warning-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}

export const getPriorityColor = (priority) => {
  switch (priority) {
    case 'high':
      return 'bg-danger-100 text-danger-800 border-danger-200'
    case 'medium':
      return 'bg-warning-100 text-warning-800 border-warning-200'
    case 'low':
      return 'bg-success-100 text-success-800 border-success-200'
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200'
  }
}
