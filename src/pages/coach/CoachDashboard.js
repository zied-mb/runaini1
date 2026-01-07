import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiUsers, FiCalendar, FiTrendingUp,
  FiActivity, FiBarChart2, FiArrowRight, FiClock
} from 'react-icons/fi';
import { FaFutbol, FaTrophy } from 'react-icons/fa';
import { motion } from 'framer-motion';

const CoachDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalPlayers: 0,
    upcomingTrainings: 0,
    upcomingMatches: 0,
    activeGroups: 0
  });

  useEffect(() => {
    // Fetch stats from localStorage or API
    const storedPlayers = JSON.parse(localStorage.getItem('players') || '[]');
    const storedEvents = JSON.parse(localStorage.getItem('events') || '[]');
    const storedGroups = JSON.parse(localStorage.getItem('playerGroups') || '[]');

    // Filter trainings and matches
    const trainings = storedEvents.filter(e => e.type === 'training' || e.type === 'Training');
    const matches = storedEvents.filter(e => e.type === 'match' || e.type === 'Match');

    setStats({
      totalPlayers: storedPlayers.length,
      upcomingTrainings: trainings.length,
      upcomingMatches: matches.length,
      activeGroups: storedGroups.length
    });
  }, []);

  const quickActions = [
    {
      title: 'Manage Players',
      description: 'View and manage your players',
      icon: <FiUsers className="text-3xl" />,
      color: 'bg-blue-500',
      to: '/coach/players'
    },
    {
      title: 'Create Training',
      description: 'Schedule a new training session',
      icon: <FaFutbol className="text-3xl" />,
      color: 'bg-green-500',
      to: '/coach/training'
    },
    {
      title: 'View Agenda',
      description: 'Check your schedule',
      icon: <FiCalendar className="text-3xl" />,
      color: 'bg-purple-500',
      to: '/coach/agenda'
    },
    {
      title: 'Matches',
      description: 'View upcoming matches',
      icon: <FaTrophy className="text-3xl" />,
      color: 'bg-orange-500',
      to: '/coach/matches'
    }
  ];

  const upcomingEvents = [
    { type: 'training', title: 'Morning Training', date: 'Today, 9:00 AM', players: 15 },
    { type: 'match', title: 'Friendly Match', date: 'Tomorrow, 3:00 PM', players: 11 },
    { type: 'training', title: 'Evening Session', date: 'Friday, 6:00 PM', players: 12 }
  ];

  const recentActivity = [
    { message: 'Training session completed', time: '2 hours ago', type: 'success' },
    { message: 'New player added to group', time: '5 hours ago', type: 'info' },
    { message: 'Match scheduled for next week', time: '1 day ago', type: 'info' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-2">Coach Dashboard</h1>
          <p className="text-purple-200 text-lg">Welcome back! Here's what's happening today.</p>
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
                <p className="text-purple-200 text-sm font-medium">My Players</p>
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
                <p className="text-purple-200 text-sm font-medium">Upcoming Trainings</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.upcomingTrainings}</p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-full">
                <FaFutbol className="text-white text-2xl" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-blue-400">
              <FiClock className="mr-1" />
              <span>Scheduled</span>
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
                <p className="text-purple-200 text-sm font-medium">Upcoming Matches</p>
                <p className="text-3xl font-bold text-white mt-2">{stats.upcomingMatches}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-4 rounded-full">
                <FaTrophy className="text-white text-2xl" />
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-orange-400">
              <FiActivity className="mr-1" />
              <span>This Week</span>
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
                <FiBarChart2 className="text-white text-2xl" />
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

        {/* Upcoming Events & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Upcoming Events */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 border border-purple-600"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Upcoming Events</h2>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-purple-700/30 rounded-lg hover:bg-purple-700/50 transition-colors cursor-pointer"
                  onClick={() => navigate('/coach/agenda')}
                >
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-full ${
                      event.type === 'training' ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-orange-500 to-amber-600'
                    }`}>
                      {event.type === 'training' ? (
                        <FaFutbol className="text-white" />
                      ) : (
                        <FaTrophy className="text-white" />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-white">{event.title}</p>
                      <p className="text-sm text-purple-200">{event.date}</p>
                      <p className="text-xs text-purple-300">{event.players} players</p>
                    </div>
                  </div>
                  <FiArrowRight className="text-purple-300" />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent Activity */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-gradient-to-br from-slate-800 to-purple-800 rounded-xl shadow-lg p-6 border border-purple-600"
          >
            <h2 className="text-2xl font-bold text-white mb-4">Recent Activity</h2>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-purple-700/50 transition-colors">
                  <div className={`p-2 rounded-full ${
                    activity.type === 'success' ? 'bg-gradient-to-br from-green-500 to-emerald-600' : 'bg-gradient-to-br from-blue-500 to-indigo-600'
                  }`}>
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
        </div>
      </div>
    </div>
  );
};

export default CoachDashboard;

