import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { FiHome, FiList, FiPieChart, FiSettings, FiLogOut } from 'react-icons/fi';

const Layout = ({ children }) => {
  const { logout, user } = useContext(AuthContext);
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <FiHome /> },
    { name: 'Transactions', path: '/transactions', icon: <FiList /> },
    { name: 'Budgets', path: '/budgets', icon: <FiPieChart /> },
    { name: 'Settings', path: '/settings', icon: <FiSettings /> },
  ];

  return (
    <div className="flex h-screen bg-brand-950">
      <div className="w-64 bg-brand-900 border-r border-brand-800 flex flex-col">
        <div className="p-6">
          <h1 className="text-2xl font-bold text-brand-100">FinTrack</h1>
          <p className="text-sm text-brand-400 mt-1">Welcome, {user?.name}</p>
        </div>
        <nav className="flex-1 px-4 space-y-2 mt-4">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname === item.path
                  ? 'bg-brand-700 text-brand-100'
                  : 'text-brand-300 hover:bg-brand-800 hover:text-brand-200'
              }`}
            >
              <span className="text-xl">{item.icon}</span>
              <span className="font-medium">{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-brand-800">
          <button
            onClick={logout}
            className="flex items-center space-x-3 text-brand-300 hover:text-red-400 px-4 py-2 w-full transition-colors"
          >
            <FiLogOut className="text-xl" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-auto">
        <div className="p-8">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;