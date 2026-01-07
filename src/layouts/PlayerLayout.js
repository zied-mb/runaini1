import React, { useState, useEffect } from 'react';
import { FaDumbbell, FaChartBar, FaVideo, FaCommentDots, FaHome, FaUser, FaCog } from 'react-icons/fa';
import { FiLogOut } from 'react-icons/fi';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const navLinks = [
  { to: '/players', label: 'Home', icon: <FaHome /> },
  { to: '/players/profile', label: 'Profile', icon: <FaUser /> },
  { to: '/players/training', label: 'Training', icon: <FaDumbbell /> },
  { to: '/players/performance', label: 'Performance', icon: <FaChartBar /> },
  { to: '/players/analysis', label: 'Analysis', icon: <FaVideo /> },
  { to: '/players/feedback', label: 'Feedback', icon: <FaCommentDots /> },
  { to: '/players/settings', label: 'Settings', icon: <FaCog /> },
];

const PlayerLayout = () => {
  const navigate = useNavigate();
  const [playerName, setPlayerName] = useState('Player');
  const [playerImage, setPlayerImage] = useState('https://randomuser.me/api/portraits/men/32.jpg');

  useEffect(() => {
    // Get player name from localStorage user data
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    if (storedUser?.username) {
      setPlayerName(storedUser.username);
    } else if (storedUser?.personalInfo?.fullName) {
      setPlayerName(storedUser.personalInfo.fullName);
    } else if (storedUser?.personalInfo?.firstName && storedUser?.personalInfo?.lastName) {
      setPlayerName(`${storedUser.personalInfo.firstName} ${storedUser.personalInfo.lastName}`);
    }
    
    // Get player image if available
    if (storedUser?.personalInfo?.profileImage) {
      setPlayerImage(storedUser.personalInfo.profileImage);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Sidebar */}
      <aside className="w-64 bg-gradient-to-b from-slate-800 via-purple-800 to-slate-800 border-r border-purple-700 flex flex-col items-center py-8 px-4">
        <img
          src={playerImage}
          alt="Player Avatar"
          className="w-16 h-16 rounded-full mb-3 border-2 border-purple-500"
        />
        <div className="flex items-center gap-2 mb-2">
          <div className="font-semibold text-lg text-white">{playerName}</div>
          <button
            onClick={handleLogout}
            className="text-white hover:text-red-400 transition-colors p-1 rounded hover:bg-purple-700"
            title="Logout"
          >
            <FiLogOut className="text-lg" />
          </button>
        </div>
        <div className="text-purple-300 text-sm mb-8">Team Member</div>
        <nav className="flex flex-col gap-2 w-full">
          {navLinks.map(link => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition hover:bg-purple-700/50 ${isActive ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' : 'text-gray-200'}`
              }
              end
            >
              <span className="text-xl">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      {/* Main Content */}
      <main className="flex-1 p-10">
        <Outlet />
      </main>
    </div>
  );
};

export default PlayerLayout; 