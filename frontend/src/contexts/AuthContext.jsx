import React, { createContext, useContext, useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // Initialize with admin user and some demo users
  useEffect(() => {
    const initializeUsers = () => {
      const adminUser = {
        id: 1,
        name: 'Admin User',
        email: 'admin@pms.com',
        password: 'admin123',
        role: 'admin',
        department: 'Management',
        position: 'System Administrator',
        createdAt: new Date().toISOString()
      };

      const demoUsers = [
        {
          id: 2,
          name: 'John Doe',
          email: 'john@example.com',
          password: 'password123',
          role: 'user',
          department: 'Development',
          position: 'Senior Developer',
          createdAt: new Date().toISOString()
        },
        {
          id: 3,
          name: 'Jane Smith',
          email: 'jane@example.com',
          password: 'password123',
          role: 'user',
          department: 'Design',
          position: 'UI/UX Designer',
          createdAt: new Date().toISOString()
        },
        {
          id: 4,
          name: 'Mike Johnson',
          email: 'mike@example.com',
          password: 'password123',
          role: 'user',
          department: 'Marketing',
          position: 'Marketing Manager',
          createdAt: new Date().toISOString()
        }
      ];

      setUsers([adminUser, ...demoUsers]);
    };

    initializeUsers();
    setLoading(false);
  }, []);

  const login = (email, password) => {
    // Check if it's admin login (any email with admin123 password)
    if (password === 'admin123') {
      const adminUser = {
        id: 1,
        name: 'Admin User',
        email: email,
        password: 'admin123',
        role: 'admin',
        department: 'Management',
        position: 'System Administrator',
        createdAt: new Date().toISOString()
      };
      setUser(adminUser);
      localStorage.setItem('user', JSON.stringify(adminUser));
      toast.success(`Welcome back, Admin!`);
      return true;
    }
    
    // Check for regular users
    const foundUser = users.find(u => u.email === email && u.password === password);
    
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('user', JSON.stringify(foundUser));
      toast.success(`Welcome back, ${foundUser.name}!`);
      return true;
    } else {
      toast.error('Invalid email or password');
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
  };

  const addUser = (userData) => {
    const newUser = {
      id: Date.now(),
      ...userData,
      createdAt: new Date().toISOString()
    };
    setUsers(prev => [...prev, newUser]);
    toast.success(`User ${newUser.name} added successfully!`);
  };

  const updateUser = (userId, userData) => {
    setUsers(prev => prev.map(u => u.id === userId ? { ...u, ...userData } : u));
    toast.success('User updated successfully!');
  };

  const deleteUser = (userId) => {
    setUsers(prev => prev.filter(u => u.id !== userId));
    toast.success('User deleted successfully!');
  };

  const getUserById = (userId) => {
    return users.find(u => u.id === userId);
  };

  const getUsersByRole = (role) => {
    return users.filter(u => u.role === role);
  };

  // Check if user is logged in on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser);
        setUser(userData);
      } catch (error) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  const value = {
    user,
    users,
    loading,
    login,
    logout,
    addUser,
    updateUser,
    deleteUser,
    getUserById,
    getUsersByRole
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
