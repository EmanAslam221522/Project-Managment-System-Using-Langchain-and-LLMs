import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Plus, Edit, Trash2, Users, UserPlus, Crown, Shield, Calendar, Mail } from 'lucide-react';

const TeamsManagement = ({ onClose, teams, users, onAddTeam, onUpdateTeam, onDeleteTeam, onAddMemberToTeam, onRemoveMemberFromTeam }) => {
  const [showForm, setShowForm] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    leader: '',
    members: []
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editingTeam) {
      onUpdateTeam(editingTeam.id, formData);
    } else {
      onAddTeam(formData);
    }
    setShowForm(false);
    setEditingTeam(null);
    setFormData({
      name: '',
      description: '',
      leader: '',
      members: []
    });
  };

  const handleEdit = (team) => {
    setEditingTeam(team);
    setFormData({
      name: team.name,
      description: team.description,
      leader: team.leader,
      members: team.members || []
    });
    setShowForm(true);
  };

  const handleDelete = (teamId) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      onDeleteTeam(teamId);
    }
  };

  const handleAddMember = (teamId) => {
    setSelectedTeam(teamId);
    setShowAddMember(true);
  };

  const handleAddMemberToTeam = (userId) => {
    if (selectedTeam) {
      onAddMemberToTeam(selectedTeam, userId);
      setShowAddMember(false);
      setSelectedTeam(null);
    }
  };

  const handleRemoveMember = (teamId, userId) => {
    if (window.confirm('Remove this member from the team?')) {
      onRemoveMemberFromTeam(teamId, userId);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-gradient-to-br from-gray-900 via-black to-gray-800 rounded-2xl shadow-2xl border border-white/10 w-full max-w-6xl h-[90vh] flex flex-col"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-white/10">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold crystal-text">Teams Management</h2>
              <p className="text-gray-400 text-sm">Manage project teams and members</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-white/10 rounded-xl transition-colors"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {!showForm && !showAddMember ? (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">Teams ({teams.length})</h3>
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowForm(true)}
                  className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300 flex items-center space-x-2"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Team</span>
                </motion.button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {teams.map((team) => (
                  <motion.div
                    key={team.id}
                    whileHover={{ scale: 1.02 }}
                    className="bg-black/20 backdrop-blur-xl rounded-xl p-6 border border-white/10 hover:border-purple-500/30 transition-all duration-300"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <Users className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="text-white font-semibold text-lg">{team.name}</h4>
                          <p className="text-gray-400 text-sm">{team.description}</p>
                        </div>
                      </div>
                      <div className="flex space-x-1">
                        <button
                          onClick={() => handleEdit(team)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          title="Edit Team"
                        >
                          <Edit className="w-4 h-4 text-cyan-400" />
                        </button>
                        <button
                          onClick={() => handleDelete(team.id)}
                          className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                          title="Delete Team"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                    
                    {/* Team Leader */}
                    <div className="mb-4">
                      <div className="flex items-center space-x-2 text-sm mb-2">
                        <Crown className="w-4 h-4 text-yellow-400" />
                        <span className="text-gray-300 font-medium">Team Leader</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                          <Shield className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-white">{team.leader}</span>
                      </div>
                    </div>

                    {/* Team Members */}
                    <div className="mb-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <Users className="w-4 h-4 text-gray-400" />
                          <span className="text-gray-300 font-medium">Members ({team.members?.length || 0})</span>
                        </div>
                        <button
                          onClick={() => handleAddMember(team.id)}
                          className="text-cyan-400 hover:text-cyan-300 text-sm flex items-center space-x-1"
                        >
                          <UserPlus className="w-3 h-3" />
                          <span>Add Member</span>
                        </button>
                      </div>
                      <div className="space-y-2">
                        {team.members?.map((memberId) => {
                          const member = users.find(u => u.id === memberId);
                          return member ? (
                            <div key={memberId} className="flex items-center justify-between bg-white/5 rounded-lg p-2">
                              <div className="flex items-center space-x-2">
                                <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                                  <User className="w-3 h-3 text-white" />
                                </div>
                                <span className="text-white text-sm">{member.name}</span>
                              </div>
                              <button
                                onClick={() => handleRemoveMember(team.id, memberId)}
                                className="text-red-400 hover:text-red-300"
                              >
                                <X className="w-3 h-3" />
                              </button>
                            </div>
                          ) : null;
                        })}
                        {(!team.members || team.members.length === 0) && (
                          <p className="text-gray-500 text-sm italic">No members yet</p>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : showAddMember ? (
            <div className="max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-white mb-6">Add Member to Team</h3>
              
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {users.filter(user => user.role !== 'admin').map((user) => (
                    <motion.div
                      key={user.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white/5 rounded-lg p-4 border border-white/10 hover:border-cyan-500/30 transition-all duration-300 cursor-pointer"
                      onClick={() => handleAddMemberToTeam(user.id)}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
                          <User className="w-5 h-5 text-white" />
                        </div>
                        <div>
                          <h4 className="text-white font-medium">{user.name}</h4>
                          <p className="text-gray-400 text-sm">{user.position}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      setShowAddMember(false);
                      setSelectedTeam(null);
                    }}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all duration-300"
                  >
                    Cancel
                  </motion.button>
                </div>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto">
              <h3 className="text-lg font-semibold text-white mb-6">
                {editingTeam ? 'Edit Team' : 'Create New Team'}
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Team Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      placeholder="Enter team name"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-300 text-sm font-medium mb-2">Team Leader</label>
                    <select
                      value={formData.leader}
                      onChange={(e) => setFormData({...formData, leader: e.target.value})}
                      className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    >
                      <option value="">Select Team Leader</option>
                      {users.filter(user => user.role !== 'admin').map(user => (
                        <option key={user.id} value={user.name}>{user.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-gray-300 text-sm font-medium mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                    placeholder="Enter team description"
                    rows={3}
                  />
                </div>
                
                <div className="flex space-x-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="submit"
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white py-2 px-4 rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all duration-300"
                  >
                    {editingTeam ? 'Update Team' : 'Create Team'}
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingTeam(null);
                      setFormData({
                        name: '',
                        description: '',
                        leader: '',
                        members: []
                      });
                    }}
                    className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all duration-300"
                  >
                    Cancel
                  </motion.button>
                </div>
              </form>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default TeamsManagement;
