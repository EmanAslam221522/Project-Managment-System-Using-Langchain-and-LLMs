import React, { useState } from 'react';
import { Calendar, Clock, User, Flag, X, ChevronLeft, ChevronRight } from 'lucide-react';

const TimelineView = ({ onClose, projects, tasks, currentUser }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [viewMode, setViewMode] = useState('month'); // month, week, day

  const getDaysInMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const getDaysInWeek = (date) => {
    const start = new Date(date);
    start.setDate(date.getDate() - date.getDay());
    return Array.from({ length: 7 }, (_, i) => {
      const day = new Date(start);
      day.setDate(start.getDate() + i);
      return day;
    });
  };

  const getTimelineData = () => {
    const data = [];
    
    // Add projects
    projects.forEach(project => {
      if (currentUser.role === 'admin' || project.assignedTo === currentUser.email) {
        data.push({
          id: `project-${project.id}`,
          title: project.name,
          start: new Date(project.startDate),
          end: new Date(project.dueDate),
          type: 'project',
          priority: project.priority,
          assignedTo: project.assignedTo,
          progress: project.progress
        });
      }
    });

    // Add tasks
    tasks.forEach(task => {
      if (currentUser.role === 'admin' || task.assignedTo === currentUser.email) {
        data.push({
          id: `task-${task.id}`,
          title: task.title,
          start: new Date(task.dueDate),
          end: new Date(task.dueDate),
          type: 'task',
          priority: task.priority,
          assignedTo: task.assignedTo,
          status: task.status
        });
      }
    });

    return data;
  };

  const timelineData = getTimelineData();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-blue-500';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'todo': return 'bg-gray-500';
      case 'in-progress': return 'bg-blue-500';
      case 'done': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const renderMonthView = () => {
    const daysInMonth = getDaysInMonth(currentDate);
    const firstDay = getFirstDayOfMonth(currentDate);
    const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
    const emptyDays = Array.from({ length: firstDay }, (_, i) => i);

    return (
      <div className="grid grid-cols-7 gap-1">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
          <div key={day} className="p-2 text-center font-semibold text-gray-600 bg-gray-100">
            {day}
          </div>
        ))}
        {emptyDays.map(day => (
          <div key={`empty-${day}`} className="h-20 bg-gray-50"></div>
        ))}
        {days.map(day => {
          const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
          const dayData = timelineData.filter(item => 
            item.start <= date && item.end >= date
          );
          
          return (
            <div key={day} className="h-20 bg-white border border-gray-200 p-1 relative">
              <div className="text-sm font-medium text-gray-900">{day}</div>
              <div className="space-y-1">
                {dayData.slice(0, 2).map(item => (
                  <div
                    key={item.id}
                    className={`text-xs p-1 rounded truncate ${
                      item.type === 'project' 
                        ? getPriorityColor(item.priority)
                        : getStatusColor(item.status)
                    } text-white`}
                    title={item.title}
                  >
                    {item.title}
                  </div>
                ))}
                {dayData.length > 2 && (
                  <div className="text-xs text-gray-500">
                    +{dayData.length - 2} more
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderWeekView = () => {
    const weekDays = getDaysInWeek(currentDate);
    
    return (
      <div className="grid grid-cols-7 gap-1">
        {weekDays.map((day, index) => {
          const dayData = timelineData.filter(item => 
            item.start <= day && item.end >= day
          );
          
          return (
            <div key={index} className="bg-white border border-gray-200 rounded-lg p-4">
              <div className="text-sm font-semibold text-gray-900 mb-2">
                {day.toLocaleDateString('en-US', { weekday: 'short' })}
              </div>
              <div className="text-xs text-gray-600 mb-3">
                {day.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
              </div>
              <div className="space-y-2">
                {dayData.map(item => (
                  <div
                    key={item.id}
                    className={`text-xs p-2 rounded ${
                      item.type === 'project' 
                        ? getPriorityColor(item.priority)
                        : getStatusColor(item.status)
                    } text-white`}
                  >
                    <div className="font-medium">{item.title}</div>
                    <div className="text-xs opacity-75">{item.assignedTo}</div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderDayView = () => {
    const dayData = timelineData.filter(item => 
      item.start <= currentDate && item.end >= currentDate
    );
    
    return (
      <div className="space-y-4">
        <div className="text-lg font-semibold text-gray-900">
          {currentDate.toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
        <div className="space-y-3">
          {dayData.map(item => (
            <div
              key={item.id}
              className={`p-4 rounded-lg ${
                item.type === 'project' 
                  ? getPriorityColor(item.priority)
                  : getStatusColor(item.status)
              } text-white`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{item.title}</div>
                  <div className="text-sm opacity-75">{item.assignedTo}</div>
                </div>
                <div className="flex items-center space-x-2">
                  {item.type === 'project' && (
                    <div className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">
                      {item.progress}%
                    </div>
                  )}
                  <div className="text-xs bg-white bg-opacity-20 px-2 py-1 rounded">
                    {item.type}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const navigateDate = (direction) => {
    const newDate = new Date(currentDate);
    if (viewMode === 'month') {
      newDate.setMonth(newDate.getMonth() + direction);
    } else if (viewMode === 'week') {
      newDate.setDate(newDate.getDate() + (direction * 7));
    } else {
      newDate.setDate(newDate.getDate() + direction);
    }
    setCurrentDate(newDate);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden">
        <div className="flex justify-between items-center p-6 border-b bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
          <h2 className="text-2xl font-bold flex items-center">
            <Calendar className="w-6 h-6 mr-2" />
            Timeline View
          </h2>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6">
          {/* Controls */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigateDate(-1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h3 className="text-lg font-semibold text-gray-900">
                {currentDate.toLocaleDateString('en-US', { 
                  month: 'long', 
                  year: 'numeric' 
                })}
              </h3>
              <button
                onClick={() => navigateDate(1)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setViewMode('month')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'month' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Month
              </button>
              <button
                onClick={() => setViewMode('week')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'week' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Week
              </button>
              <button
                onClick={() => setViewMode('day')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'day' 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Day
              </button>
            </div>
          </div>

          {/* Timeline Content */}
          <div className="bg-gray-50 rounded-lg p-4">
            {viewMode === 'month' && renderMonthView()}
            {viewMode === 'week' && renderWeekView()}
            {viewMode === 'day' && renderDayView()}
          </div>

          {/* Legend */}
          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-sm text-gray-600">High Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-sm text-gray-600">Medium Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-green-500 rounded"></div>
              <span className="text-sm text-gray-600">Low Priority</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-blue-500 rounded"></div>
              <span className="text-sm text-gray-600">In Progress</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-500 rounded"></div>
              <span className="text-sm text-gray-600">To Do</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineView;
