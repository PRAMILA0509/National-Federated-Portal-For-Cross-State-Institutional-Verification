
import React, { useState } from 'react';
import { User, UserRole } from '../../types';

interface AdminLoginProps {
  onLogin: (user: User) => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (username === 'admin' && password === 'admin123') {
      const adminUser: User = {
        id: 'admin-001',
        name: 'Portal Administrator',
        email: 'admin@egov.gov.in',
        role: UserRole.ADMIN
      };
      onLogin(adminUser);
    } else {
      setError('Invalid admin credentials. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="bg-white p-10 rounded-3xl shadow-2xl shadow-emerald-100/50 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-emerald-600"></div>
        
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-600 mx-auto mb-6">
            <i className="fas fa-fingerprint text-3xl"></i>
          </div>
          <h2 className="text-3xl font-black text-slate-900">Admin Login</h2>
          <p className="text-slate-500 mt-2 font-medium">Secured Administration Gateway</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 mb-8 rounded-2xl text-sm font-bold flex items-center border border-red-100">
            <i className="fas fa-exclamation-circle mr-3"></i> {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="group">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Username</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-300 group-focus-within:text-emerald-600 transition-colors">
                <i className="fas fa-user-shield"></i>
              </span>
              <input 
                type="text" 
                className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all font-semibold"
                placeholder="Admin username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="group">
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-300 group-focus-within:text-emerald-600 transition-colors">
                <i className="fas fa-key"></i>
              </span>
              <input 
                type="password" 
                className="w-full pl-12 pr-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all font-semibold"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-black hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-200/50 flex items-center justify-center space-x-2"
          >
            <span>Sign In</span>
            <i className="fas fa-arrow-right text-xs"></i>
          </button>
        </form>
        
        <div className="mt-10 pt-8 border-t border-slate-50 text-center">
          <p className="text-xs text-slate-300 font-bold uppercase tracking-widest">Phase 1 Static Auth</p>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
