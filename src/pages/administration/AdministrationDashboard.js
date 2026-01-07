import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProfileContext } from '../../context/ProfileContext';
import {
  FiUsers, FiUser, FiCalendar, FiCreditCard, FiTarget, FiMail,
  FiTrendingUp, FiActivity, FiAward, FiBarChart2, FiArrowRight
} from 'react-icons/fi';
import { motion } from 'framer-motion';

const AdministrationDashboard = ({ players = [], coaches = [], events = [] }) => {
  const navigate = useNavigate();
  const { profileData } = useProfileContext();
  const [stats, setStats] = useState({
    totalPlayers: 0,
    totalCoaches: 0,
    totalEvents: 0,
    activeGroups: 0
  });

  useEffect(() => {
    // Calculate stats
    const storedPlayers = JSON.parse(localStorage.getItem('players') || '[]');
    const storedCoaches = JSON.parse(localStorage.getItem('coaches') || '[]');
    const storedEvents = JSON.parse(localStorage.getItem('events') || '[]');
    const storedGroups = JSON.parse(localStorage.getItem('playerGroups') || '[]');

    setStats({
      totalPlayers: storedPlayers.length || players.length,
      totalCoaches: storedCoaches.length || coaches.length,
      totalEvents: storedEvents.length || events.length,
      activeGroups: storedGroups.length
    });
  }, [players, coaches, events]);

  const quickActions = [
    {
      title: 'Manage Players',
      description: 'View and manage all players',
      icon: <FiUsers className="text-3xl" />,
      color: 'bg-blue-500',
      to: '/administration/player-management'
    },
    {
      title: 'Manage Coaches',
      description: 'View and manage coaches',
      icon: <FiUser className="text-3xl" />,
      color: 'bg-green-500',
      to: '/administration/coach-management'
    },
    {
      title: 'Create Event',
      description: 'Schedule a new event',
      icon: <FiTarget className="text-3xl" />,
      color: 'bg-purple-500',
      to: '/administration/create-event'
    },
    {
      title: 'View Agenda',
      description: 'Check upcoming events',
      icon: <FiCalendar className="text-3xl" />,
      color: 'bg-orange-500',
      to: '/administration/agenda-management'
    }
  ];

  const recentActivities = [
    { type: 'player', message: 'New player registered', time: '2 hours ago' },
    { type: 'event', message: 'Training session scheduled', time: '5 hours ago' },
    { type: 'coach', message: 'Coach profile updated', time: '1 day ago' }
  ];

  const organizationName = profileData?.academyInfo?.name || 'Organization';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome to {organizationName}
          </h1>
          <p className="text-purple-200 text-lg">Administration Dashboard</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-purple-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-200 text-sm font-medium">Total Players</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.totalPlayers}</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-4 rounded-full">
                <FiUsers className="text-white text-2xl" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-400">
              <FiTrendingUp className="mr-1" />
              <span>Active</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-purple-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-200 text-sm font-medium">Total Coaches</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.totalCoaches}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-full">
                <FiUser className="text-white text-2xl" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-400">
              <FiActivity className="mr-1" />
              <span>Active</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-purple-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-200 text-sm font-medium">Upcoming Events</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.totalEvents}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-4 rounded-full">
                <FiCalendar className="text-white text-2xl" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-blue-400">
              <FiBarChart2 className="mr-1" />
              <span>Scheduled</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-purple-600"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-purple-200 text-sm font-medium">Active Groups</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.activeGroups}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-500 to-amber-600 p-4 rounded-full">
                <FiAward className="text-white text-2xl" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-purple-400">
              <FiActivity className="mr-1" />
              <span>Groups</span>
            </div>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.6 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => navigate(action.to)}
                className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 cursor-pointer hover:shadow-xl transition-all group border border-purple-600"
              >
                <div className={`bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-lg w-fit mb-4 group-hover:scale-110 transition-transform`}>
                  {action.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{action.title}</h3>
                <p className="text-purple-200 text-sm mb-4">{action.description}</p>
                <div className="flex items-center text-purple-300 font-medium group-hover:text-white">
                  <span className="text-sm">Go to</span>
                  <FiArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recent Activity & Overview */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 border border-purple-600"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-purple-700/50 transition-colors">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-full">
                    <FiActivity className="text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-medium">{activity.message}</p>
                    <p className="text-purple-200 text-sm">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* System Overview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 border border-purple-600"
          >
            <h2 className="text-2xl font-bold text-white mb-4">System Overview</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-purple-700/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FiUsers className="text-blue-400" />
                  <span className="text-white">Players Management</span>
                </div>
                <button
                  onClick={() => navigate('/administration/player-management')}
                  className="text-purple-300 hover:text-white font-medium"
                >
                  View
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-700/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FiUser className="text-green-400" />
                  <span className="text-white">Coaches Management</span>
                </div>
                <button
                  onClick={() => navigate('/administration/coach-management')}
                  className="text-purple-300 hover:text-white font-medium"
                >
                  View
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-700/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FiCreditCard className="text-purple-400" />
                  <span className="text-white">Payments</span>
                </div>
                <button
                  onClick={() => navigate('/administration/payment-management')}
                  className="text-purple-300 hover:text-white font-medium"
                >
                  View
                </button>
              </div>
              <div className="flex items-center justify-between p-4 bg-purple-700/30 rounded-lg">
                <div className="flex items-center space-x-3">
                  <FiMail className="text-orange-400" />
                  <span className="text-white">Contact</span>
                </div>
                <button
                  onClick={() => navigate('/administration/contact')}
                  className="text-purple-300 hover:text-white font-medium"
                >
                  View
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AdministrationDashboard;

