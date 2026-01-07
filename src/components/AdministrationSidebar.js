import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  FiHome, FiUsers, FiUser, FiCalendar, FiSettings, FiCreditCard, FiMail, FiTarget, FiLogOut
} from 'react-icons/fi';
import { useProfileContext } from '../context/ProfileContext';

const navItems = [
  { to: '/administration/dashboard', icon: <FiHome />, label: 'Dashboard' },
  { to: '/administration/profile', icon: <FiUser />, label: 'Profile' },
  { to: '/administration/player-management', icon: <FiUsers />, label: 'Groups &  Players' },
  { to: '/administration/coach-management', icon: <FiUser />, label: 'Coaches' },
  { to: '/administration/events-management', icon: <FiTarget />, label: 'Events' },
  { to: '/administration/payment-management', icon: <FiCreditCard />, label: 'Payments' },
  { to: '/administration/agenda-management', icon: <FiCalendar />, label: 'Agenda' },
  { to: '/administration/contact', icon: <FiMail />, label: 'Contact' },
  { to: '/administration/settings', icon: <FiSettings />, label: 'Settings' },
];

const AdministrationSidebar = () => {
  const navigate = useNavigate();
  const { profileData } = useProfileContext();
  const [organizationName, setOrganizationName] = useState('Organization');

  useEffect(() => {
    // Get organization name from academyInfo
    if (profileData?.academyInfo?.name) {
      setOrganizationName(profileData.academyInfo.name);
    } else {
      // Fallback to default or check localStorage
      const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
      if (storedUser?.academyInfo?.name) {
        setOrganizationName(storedUser.academyInfo.name);
      }
    }
  }, [profileData]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <>
      {/* Sidebar for tablet and up */}
      <div className="hidden md:flex flex-col w-72 h-screen bg-gradient-to-b from-slate-800 via-purple-800 to-slate-800 border-r border-purple-700 p-4">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-white text-base font-medium">{organizationName}</h1>
          <button
            onClick={handleLogout}
            className="text-white hover:text-red-400 transition-colors p-1 rounded hover:bg-purple-700"
            title="Logout"
          >
            <FiLogOut className="text-lg" />
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2 rounded-lg transition ${
                  isActive ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg' : 'hover:bg-purple-700/50 text-gray-200'
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>
              <span className="text-sm font-medium">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Bottom nav for mobile */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-gradient-to-t from-slate-800 via-purple-800 to-slate-800 border-t border-purple-700 flex justify-around py-2 z-50">
        {navItems.map((item, index) => (
          <NavLink
            key={index}
            to={item.to}
            className={({ isActive }) =>
              `flex flex-col items-center text-xs ${
                isActive ? 'text-white' : 'text-gray-300'
              }`
            }
          >
            <div className="text-xl">{item.icon}</div>
            <span>{item.label}</span>
          </NavLink>
        ))}
        <button
          onClick={handleLogout}
          className="flex flex-col items-center text-xs text-gray-300 hover:text-red-400"
          title="Logout"
        >
          <FiLogOut className="text-xl" />
          <span>Logout</span>
        </button>
      </div>
    </>
  );
};

export default AdministrationSidebar;
