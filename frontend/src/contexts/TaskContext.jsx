import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }
  return context;
};

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);

  // Initialize with demo data
  useEffect(() => {
    const demoProjects = [
      {
        id: 1,
        name: 'Website Redesign',
        description: 'Complete redesign of company website with modern UI/UX',
        status: 'ongoing',
        progress: 65,
        startDate: '2024-01-15',
        dueDate: '2024-02-15',
        assignedTo: 'jane@example.com',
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
        assignedTo: 'john@example.com',
        priority: 'medium',
        instructions: 'Follow the provided design system and ensure cross-platform compatibility.',
        deliverables: ['App Design', 'iOS App', 'Android App', 'App Store Submission']
      },
      {
        id: 3,
        name: 'Database Optimization',
        description: 'Optimize existing database queries and structure for performance.',
        status: 'ongoing',
        progress: 30,
        startDate: '2024-02-10',
        dueDate: '2024-03-10',
        assignedTo: 'john@example.com',
        priority: 'low',
        instructions: 'Analyze slow queries and implement indexing strategies.',
        deliverables: ['Performance Report', 'Optimized Queries', 'Schema Review']
      }
    ];

    const demoTasks = [
      {
        id: 1,
        title: 'Design Homepage',
        description: 'Create modern homepage design with responsive layout',
        assignedTo: 'jane@example.com',
        priority: 'high',
        status: 'in-progress',
        dueDate: '2024-02-15',
        projectId: 1,
        createdAt: new Date().toISOString()
      },
      {
        id: 2,
        title: 'Implement API',
        description: 'Build REST API endpoints for user authentication',
        assignedTo: 'john@example.com',
        priority: 'high',
        status: 'todo',
        dueDate: '2024-02-20',
        projectId: 1,
        createdAt: new Date().toISOString()
      },
      {
        id: 3,
        title: 'Write Documentation',
        description: 'Document API usage and implementation details',
        assignedTo: 'john@example.com',
        priority: 'medium',
        status: 'done',
        dueDate: '2024-02-10',
        projectId: 1,
        createdAt: new Date().toISOString()
      },
      {
        id: 4,
        title: 'Marketing Campaign',
        description: 'Plan Q1 marketing strategy and content calendar',
        assignedTo: 'mike@example.com',
        priority: 'medium',
        status: 'in-progress',
        dueDate: '2024-02-25',
        projectId: 2,
        createdAt: new Date().toISOString()
      },
      {
        id: 5,
        title: 'Database Optimization',
        description: 'Optimize database queries for better performance',
        assignedTo: 'john@example.com',
        priority: 'low',
        status: 'todo',
        dueDate: '2024-03-01',
        projectId: 3,
        createdAt: new Date().toISOString()
      }
    ];

    setProjects(demoProjects);
    setTasks(demoTasks);
  }, []);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [...prev, newTask]);
    toast.success('Task added successfully!');
  };

  const updateTask = (taskId, taskData) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, ...taskData } : t));
    toast.success('Task updated successfully!');
  };

  const deleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
    toast.success('Task deleted successfully!');
  };

  const getTasksByUser = (userEmail) => {
    return tasks.filter(t => t.assignedTo === userEmail);
  };

  const getTasksByProject = (projectId) => {
    return tasks.filter(t => t.projectId === projectId);
  };

  const getTasksByStatus = (status) => {
    return tasks.filter(t => t.status === status);
  };

  const addProject = (projectData) => {
    const newProject = {
      id: Date.now(),
      ...projectData,
      createdAt: new Date().toISOString()
    };
    setProjects(prev => [...prev, newProject]);
    toast.success('Project added successfully!');
  };

  const updateProject = (projectId, projectData) => {
    setProjects(prev => prev.map(p => p.id === projectId ? { ...p, ...projectData } : p));
    toast.success('Project updated successfully!');
  };

  const deleteProject = (projectId) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
    toast.success('Project deleted successfully!');
  };

  const getProjectsByUser = (userEmail) => {
    return projects.filter(p => p.assignedTo === userEmail);
  };

  const value = {
    tasks,
    projects,
    addTask,
    updateTask,
    deleteTask,
    getTasksByUser,
    getTasksByProject,
    getTasksByStatus,
    addProject,
    updateProject,
    deleteProject,
    getProjectsByUser
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};
