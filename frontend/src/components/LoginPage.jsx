import React, { useState } from 'react';
import { toast } from 'react-hot-toast';

const LoginPage = ({ onLogin }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'user' // 'admin' or 'user'
  });

  // Predefined admin credentials
  const adminCredentials = {
    email: 'admin@pms.com',
    password: 'admin123'
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Check if trying to login as admin
    if (formData.role === 'admin') {
      if (formData.email === adminCredentials.email && formData.password === adminCredentials.password) {
        onLogin({
          email: formData.email,
          role: 'admin',
          name: 'Admin User',
          id: 'admin-001'
        });
        toast.success('Welcome Admin!');
      } else {
        toast.error('Invalid admin credentials. Use admin@pms.com / admin123');
        return;
      }
    } else {
      // For users, any email/password works (in real app, this would be API call)
      if (formData.email && formData.password) {
        onLogin({
          email: formData.email,
          role: 'user',
          name: formData.email.split('@')[0],
          id: `user-${Date.now()}`
        });
        toast.success('Welcome User!');
      } else {
        toast.error('Please fill in all fields');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 flex items-center justify-center p-4">
      <div className="bg-white/20 backdrop-blur-lg rounded-2xl shadow-2xl p-8 w-full max-w-md border border-white/30 transform transition-all duration-500 hover:scale-105">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 bg-gradient-to-r from-yellow-300 to-pink-300 bg-clip-text text-transparent">
            PMS Pro
          </h1>
          <p className="text-white/90 text-lg">Professional Project Management System</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-4 py-3 bg-white/25 border border-white/40 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
              placeholder="Enter your email"
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Password
            </label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-4 py-3 bg-white/25 border border-white/40 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
              placeholder="Enter your password"
              required
            />
          </div>

          <div>
            <label className="block text-white text-sm font-medium mb-2">
              Role
            </label>
            <select
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full px-4 py-3 bg-white/25 border border-white/40 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
            >
              <option value="user" className="bg-gray-800">User</option>
              <option value="admin" className="bg-gray-800">Admin</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-600 hover:from-yellow-500 hover:via-pink-600 hover:to-purple-700 text-white font-bold py-4 px-6 rounded-lg transition duration-300 transform hover:scale-105 shadow-xl"
          >
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center space-y-2">
          <p className="text-white/80 text-sm">
            <strong>Admin:</strong> admin@pms.com / admin123
          </p>
          <p className="text-white/80 text-sm">
            <strong>User:</strong> Any email/password
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;