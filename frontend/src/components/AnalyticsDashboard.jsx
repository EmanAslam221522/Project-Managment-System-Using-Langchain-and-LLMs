import React, { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, Users, Calendar, BarChart3, PieChart, Activity } from 'lucide-react';

const AnalyticsDashboard = ({ onClose }) => {
  const [timeRange, setTimeRange] = useState('6months');
  const [analyticsData, setAnalyticsData] = useState(null);

  useEffect(() => {
    // Mock analytics data
    const mockData = {
      revenue: {
        total: 125000,
        monthly: [
          { month: 'Jan', revenue: 15000, profit: 8000 },
          { month: 'Feb', revenue: 18000, profit: 9500 },
          { month: 'Mar', revenue: 22000, profit: 12000 },
          { month: 'Apr', revenue: 19000, profit: 10000 },
          { month: 'May', revenue: 25000, profit: 14000 },
          { month: 'Jun', revenue: 28000, profit: 16000 }
        ]
      },
      projects: {
        total: 12,
        completed: 8,
        ongoing: 3,
        pending: 1,
        byStatus: [
          { status: 'Completed', count: 8, color: '#10B981' },
          { status: 'Ongoing', count: 3, color: '#3B82F6' },
          { status: 'Pending', count: 1, color: '#F59E0B' }
        ]
      },
      team: {
        totalMembers: 15,
        activeMembers: 12,
        productivity: 87
      },
      projectProgress: [
        { name: 'Website Redesign', progress: 85, budget: 15000, spent: 12000 },
        { name: 'Mobile App', progress: 60, budget: 25000, spent: 18000 },
        { name: 'Database Migration', progress: 100, budget: 8000, spent: 7500 },
        { name: 'API Development', progress: 40, budget: 12000, spent: 5000 }
      ]
    };
    setAnalyticsData(mockData);
  }, [timeRange]);

  if (!analyticsData) return <div>Loading...</div>;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-7xl max-h-[95vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-6">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl font-bold">Analytics Dashboard</h2>
              <p className="text-blue-100">Company performance and project insights</p>
            </div>
            <div className="flex items-center space-x-4">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="bg-white/20 text-white border-white/30 rounded-lg px-3 py-2"
              >
                <option value="3months">Last 3 Months</option>
                <option value="6months">Last 6 Months</option>
                <option value="1year">Last Year</option>
              </select>
              <button
                onClick={onClose}
                className="text-white/80 hover:text-white text-2xl"
              >
                ×
              </button>
            </div>
          </div>
        </div>

        <div className="p-6 overflow-y-auto max-h-[calc(95vh-120px)]">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Total Revenue</p>
                  <p className="text-3xl font-bold">${analyticsData.revenue.total.toLocaleString()}</p>
                  <p className="text-green-200 text-sm">+12% from last period</p>
                </div>
                <DollarSign className="h-12 w-12 text-green-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-sm">Active Projects</p>
                  <p className="text-3xl font-bold">{analyticsData.projects.ongoing}</p>
                  <p className="text-blue-200 text-sm">3 ongoing projects</p>
                </div>
                <BarChart3 className="h-12 w-12 text-blue-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-sm">Team Members</p>
                  <p className="text-3xl font-bold">{analyticsData.team.activeMembers}</p>
                  <p className="text-purple-200 text-sm">87% productivity</p>
                </div>
                <Users className="h-12 w-12 text-purple-200" />
              </div>
            </div>

            <div className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-sm">Completion Rate</p>
                  <p className="text-3xl font-bold">{Math.round((analyticsData.projects.completed / analyticsData.projects.total) * 100)}%</p>
                  <p className="text-orange-200 text-sm">8 of 12 projects</p>
                </div>
                <TrendingUp className="h-12 w-12 text-orange-200" />
              </div>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue Chart */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 mr-2 text-blue-600" />
                Revenue Trend
              </h3>
              <div className="h-64 flex items-end justify-between space-x-2">
                {analyticsData.revenue.monthly.map((month, index) => (
                  <div key={month.month} className="flex flex-col items-center flex-1">
                    <div className="w-full bg-gray-200 rounded-t-lg relative">
                      <div 
                        className="bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg transition-all duration-500"
                        style={{ height: `${(month.revenue / 30000) * 100}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-gray-600 mt-2">{month.month}</div>
                    <div className="text-xs font-medium text-gray-900">${(month.revenue / 1000).toFixed(0)}k</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Project Status Pie Chart */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                <PieChart className="h-5 w-5 mr-2 text-green-600" />
                Project Status
              </h3>
              <div className="flex items-center justify-center h-64">
                <div className="relative w-48 h-48">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      fill="none"
                      stroke="#E5E7EB"
                      strokeWidth="16"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      fill="none"
                      stroke="#10B981"
                      strokeWidth="16"
                      strokeDasharray={`${(8/12) * 502} 502`}
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      fill="none"
                      stroke="#3B82F6"
                      strokeWidth="16"
                      strokeDasharray={`${(3/12) * 502} 502`}
                      strokeDashoffset={`-${(8/12) * 502}`}
                    />
                    <circle
                      cx="96"
                      cy="96"
                      r="80"
                      fill="none"
                      stroke="#F59E0B"
                      strokeWidth="16"
                      strokeDasharray={`${(1/12) * 502} 502`}
                      strokeDashoffset={`-${(11/12) * 502}`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-gray-900">{analyticsData.projects.total}</div>
                      <div className="text-sm text-gray-600">Total Projects</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                {analyticsData.projects.byStatus.map((item) => (
                  <div key={item.status} className="flex items-center">
                    <div 
                      className="w-3 h-3 rounded-full mr-2"
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm text-gray-600">{item.status} ({item.count})</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Project Progress Table */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-lg">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
              <Activity className="h-5 w-5 mr-2 text-purple-600" />
              Project Progress & Budget
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Project</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Progress</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Budget</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Spent</th>
                    <th className="text-left py-3 px-4 font-medium text-gray-600">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.projectProgress.map((project, index) => (
                    <tr key={index} className="border-b border-gray-100">
                      <td className="py-3 px-4 font-medium text-gray-900">{project.name}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center">
                          <div className="w-24 bg-gray-200 rounded-full h-2 mr-3">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${project.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-600">{project.progress}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-900">${project.budget.toLocaleString()}</td>
                      <td className="py-3 px-4 text-gray-900">${project.spent.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          project.progress === 100 ? 'bg-green-100 text-green-800' :
                          project.progress >= 50 ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {project.progress === 100 ? 'Completed' : project.progress >= 50 ? 'On Track' : 'In Progress'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
