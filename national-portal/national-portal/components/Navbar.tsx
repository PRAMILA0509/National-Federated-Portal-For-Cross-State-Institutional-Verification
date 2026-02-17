
import React from 'react';
import { Link } from 'react-router-dom';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout }) => {
  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-7xl flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-3">
          <div className="bg-emerald-600 p-2 rounded-lg shadow-sm shadow-emerald-100">
            <i className="fas fa-university text-white text-lg"></i>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-extrabold tracking-tight text-slate-800 leading-none">e-Gov</span>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest mt-0.5">Scholar Portal</span>
          </div>
        </Link>

        <div className="flex items-center space-x-2 md:space-x-4">
          {!user ? (
            <>
              <Link to="/login/admin" className="text-slate-600 hover:text-emerald-600 transition-colors px-3 py-2 text-sm font-semibold">Admin</Link>
              <Link to="/login/student" className="text-slate-600 hover:text-blue-600 transition-colors px-3 py-2 text-sm font-semibold">Student</Link>
              <Link to="/register/student" className="bg-blue-600 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-blue-700 transition-all shadow-md shadow-blue-100">Apply Now</Link>
            </>
          ) : (
            <>
              {user.role === UserRole.ADMIN ? (
                <>
                  <Link to="/admin/dashboard" className="text-slate-600 hover:text-emerald-600 px-3 py-2 text-sm font-semibold">Dashboard</Link>
                  <Link to="/admin/add-institution" className="text-slate-600 hover:text-emerald-600 px-3 py-2 text-sm font-semibold">Institutions</Link>
                </>
              ) : (
                <>
                  <Link to="/student/dashboard" className="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-semibold">My Portal</Link>
                  <Link to="/student/apply" className="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-semibold">New Application</Link>
                </>
              )}
              <div className="h-6 w-px bg-slate-200 mx-2"></div>
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs ${user.role === UserRole.ADMIN ? 'bg-emerald-600' : 'bg-blue-600'}`}>
                  {user.name.charAt(0)}
                </div>
                <button 
                  onClick={onLogout}
                  className="text-slate-400 hover:text-red-500 p-2 rounded-full transition-colors"
                  title="Logout"
                >
                  <i className="fas fa-power-off"></i>
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
