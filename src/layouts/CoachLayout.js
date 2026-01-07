import React, { useState, useEffect } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { FiHome, FiUsers, FiSettings, FiCalendar, FiUser, FiLogOut } from 'react-icons/fi';
import { FaFutbol, FaTrophy } from 'react-icons/fa';

const navItems = [
  { to: '/coach/dashboard', icon: <FiHome />, label: 'Dashboard' },
  { to: '/coach/profile', icon: <FiUser />, label: 'Profile' },
  { to: '/coach/players', icon: <FiUsers />, label: 'Players' },
  { to: '/coach/training', icon: <FaFutbol />, label: 'Training' },
  { to: '/coach/agenda', icon: <FiCalendar />, label: 'Agenda' },
  { to: '/coach/matches', icon: <FaTrophy />, label: 'Matches' },
  { to: '/coach/settings', icon: <FiSettings />, label: 'Settings' },
];

const CoachLayout = () => {
  const navigate = useNavigate();
  const [coachName, setCoachName] = useState('Coach');

  useEffect(() => {
    // Get coach name from localStorage user data
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (storedUser?.username) {
      setCoachName(storedUser.username);
    } else if (storedUser?.personalInfo?.fullName) {
      setCoachName(storedUser.personalInfo.fullName);
    } else if (storedUser?.personalInfo?.firstName && storedUser?.personalInfo?.lastName) {
      setCoachName(`${storedUser.personalInfo.firstName} ${storedUser.personalInfo.lastName}`);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <aside className="w-64 bg-gradient-to-b from-slate-800 via-purple-800 to-slate-800 border-r border-purple-700">
        <div className="p-6">
          <div className="flex items-center justify-between mb-2">
            <div className="font-bold text-lg text-white">{coachName}</div>
            <button
              onClick={handleLogout}
              className="text-white hover:text-red-400 transition-colors p-1 rounded hover:bg-purple-700"
              title="Logout"
            >
              <FiLogOut className="text-lg" />
            </button>
          </div>
          <span className="text-purple-300 text-sm">Coach</span>
        </div>
        <nav className="mt-8">
          {navItems.map(item => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-6 py-3 text-gray-200 hover:bg-purple-700/50 transition rounded-lg mb-1 ${isActive ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-lg' : ''}`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
};

export default CoachLayout;