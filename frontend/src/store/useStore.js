import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const useStore = create(
  persist(
    (set, get) => ({
      // State
      projects: [],
      currentUser: { role: 'admin', name: 'Admin User' },
      notifications: [],
      
      // Project actions
      addProject: (project) => {
        const newProject = {
          id: Date.now().toString(),
          ...project,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }
        set((state) => ({
          projects: [...state.projects, newProject],
          notifications: [...state.notifications, {
            id: Date.now().toString(),
            type: 'success',
            message: `Project "${project.name}" has been created successfully`,
            timestamp: new Date().toISOString(),
          }]
        }))
      },
      
      updateProject: (id, updates) => {
        set((state) => ({
          projects: state.projects.map(project =>
            project.id === id
              ? { ...project, ...updates, updatedAt: new Date().toISOString() }
              : project
          ),
          notifications: [...state.notifications, {
            id: Date.now().toString(),
            type: 'info',
            message: `Project has been updated successfully`,
            timestamp: new Date().toISOString(),
          }]
        }))
      },
      
      deleteProject: (id) => {
        const project = get().projects.find(p => p.id === id)
        set((state) => ({
          projects: state.projects.filter(project => project.id !== id),
          notifications: [...state.notifications, {
            id: Date.now().toString(),
            type: 'warning',
            message: `Project "${project?.name}" has been deleted`,
            timestamp: new Date().toISOString(),
          }]
        }))
      },
      
      // Notification actions
      addNotification: (notification) => {
        set((state) => ({
          notifications: [...state.notifications, {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            ...notification
          }]
        }))
      },
      
      removeNotification: (id) => {
        set((state) => ({
          notifications: state.notifications.filter(notification => notification.id !== id)
        }))
      },
      
      clearNotifications: () => {
        set({ notifications: [] })
      },
      
      // User actions
      setUser: (user) => {
        set({ currentUser: user })
      },
      
      // Computed values
      getOngoingProjects: () => {
        return get().projects.filter(project => project.status === 'ongoing')
      },
      
      getCompletedProjects: () => {
        return get().projects.filter(project => project.status === 'completed')
      },
      
      getPendingProjects: () => {
        return get().projects.filter(project => project.status === 'pending')
      },
      
      getOverdueProjects: () => {
        const today = new Date()
        return get().projects.filter(project => {
          if (project.status === 'completed') return false
          const dueDate = new Date(project.dueDate)
          return dueDate < today
        })
      },
      
      getDueSoonProjects: () => {
        const today = new Date()
        const threeDaysFromNow = new Date(today.getTime() + (3 * 24 * 60 * 60 * 1000))
        return get().projects.filter(project => {
          if (project.status === 'completed') return false
          const dueDate = new Date(project.dueDate)
          return dueDate >= today && dueDate <= threeDaysFromNow
        })
      }
    }),
    {
      name: 'pms-storage',
    }
  )
)

export default useStore
