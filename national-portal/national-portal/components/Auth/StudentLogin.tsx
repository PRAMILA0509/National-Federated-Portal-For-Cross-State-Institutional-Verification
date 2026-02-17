
import React, { useState } from 'react';
import { User, UserRole } from '../../types';
import { storageService } from '../../services/storageService';

interface StudentLoginProps {
  onLogin: (user: User) => void;
}

const StudentLogin: React.FC<StudentLoginProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const students = storageService.getStudents();
    const foundStudent = students.find((s: any) => s.email === email && s.password === password);

    if (foundStudent) {
      const studentUser: User = {
        id: foundStudent.id,
        name: foundStudent.name,
        email: foundStudent.email,
        role: UserRole.STUDENT,
        homeState: foundStudent.homeState
      };
      onLogin(studentUser);
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12">
      <div className="bg-white p-10 rounded-3xl shadow-2xl shadow-blue-100/50 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-blue-600"></div>

        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
            <i className="fas fa-graduation-cap text-3xl"></i>
          </div>
          <h2 className="text-3xl font-black text-slate-900">Student Sign In</h2>
          <p className="text-slate-500 mt-2 font-medium">Access your scholarship applications</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 mb-8 rounded-2xl text-sm font-bold border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Email Address</label>
            <input 
              type="email" 
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-600 outline-none transition-all font-semibold"
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-2 px-1">Password</label>
            <input 
              type="password" 
              className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-600 outline-none transition-all font-semibold"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-xl shadow-blue-200/50"
          >
            Sign In
          </button>
        </form>

        <div className="mt-10 text-center">
          <p className="text-slate-500 font-semibold">New here? <a href="/#/register/student" className="text-blue-600 hover:underline">Create an account</a></p>
        </div>
      </div>
    </div>
  );
};

export default StudentLogin;
