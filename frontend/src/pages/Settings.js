import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from '../axios';

const Settings = () => {
  const { user, login } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [currency, setCurrency] = useState(user?.currency || 'USD');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.put('/users/profile', { name, currency, password });
      localStorage.setItem('userInfo', JSON.stringify(data));
      window.location.reload();
    } catch (error) {
      setMessage('Error updating profile');
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-brand-900 rounded-xl border border-brand-800 p-8">
      <h2 className="text-2xl font-bold text-brand-100 mb-6">Account Settings</h2>
      {message && <div className="mb-4 text-brand-300">{message}</div>}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-brand-300 mb-1">Display Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-300 mb-1">Preferred Currency</label>
          <select 
            value={currency} 
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full px-4 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
          >
            <option value="USD">USD ($)</option>
            <option value="EUR">EUR (€)</option>
            <option value="IDR">IDR (Rp)</option>
            <option value="GBP">GBP (£)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-brand-300 mb-1">New Password (Leave blank to keep current)</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 bg-brand-800 border border-brand-700 text-brand-100 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
          />
        </div>
        <button 
          type="submit" 
          className="w-full py-3 bg-brand-500 hover:bg-brand-400 text-white font-semibold rounded transition-colors"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Settings;