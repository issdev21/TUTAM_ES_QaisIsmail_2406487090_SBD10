import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register, error } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      navigate('/');
    } catch (err) {
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-brand-950">
      <div className="w-full max-w-md p-8 space-y-6 bg-brand-900 rounded-xl shadow-lg border border-brand-800">
        <h2 className="text-3xl font-bold text-center text-brand-100">Create Account</h2>
        {error && <div className="p-3 text-sm text-red-200 bg-red-900/50 rounded">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-medium text-brand-300">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full px-4 py-2 text-brand-100 bg-brand-800 border border-brand-700 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-brand-300">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 text-brand-100 bg-brand-800 border border-brand-700 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium text-brand-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-2 text-brand-100 bg-brand-800 border border-brand-700 rounded focus:outline-none focus:ring-2 focus:ring-brand-500"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 font-semibold text-brand-950 transition-colors bg-brand-200 rounded hover:bg-brand-100 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-brand-900"
          >
            Sign Up
          </button>
        </form>
        <p className="text-sm text-center text-brand-400">
          Already have an account? <Link to="/login" className="text-brand-200 hover:underline">Sign in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;