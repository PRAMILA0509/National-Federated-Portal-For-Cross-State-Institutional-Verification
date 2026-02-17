
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import { User, UserRole } from './types';
import { storageService } from './services/storageService';
import Navbar from './components/Navbar';
import Home from './components/Home';
import AdminLogin from './components/Auth/AdminLogin';
import StudentLogin from './components/Auth/StudentLogin';
import StudentRegister from './components/Auth/StudentRegister';
import AdminDashboard from './components/Admin/AdminDashboard';
import AddInstitution from './components/Admin/AddInstitution';
import StudentDashboard from './components/Student/StudentDashboard';
import ScholarshipForm from './components/Student/ScholarshipForm';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const sessionUser = storageService.getSession();
    if (sessionUser) {
      setUser(sessionUser);
    }
    setLoading(false);
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    storageService.setSession(userData);
    if (userData.role === UserRole.ADMIN) {
      navigate('/admin/dashboard');
    } else {
      navigate('/student/dashboard');
    }
  };

  const handleLogout = () => {
    setUser(null);
    storageService.setSession(null);
    navigate('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
      <Navbar user={user} onLogout={handleLogout} />
      <main className="flex-grow container mx-auto px-4 py-8 max-w-7xl">
        <Routes>
          <Route path="/" element={<Home />} />
          
          {/* Auth Routes */}
          <Route path="/login/admin" element={!user ? <AdminLogin onLogin={handleLogin} /> : <Navigate to="/admin/dashboard" />} />
          <Route path="/login/student" element={!user ? <StudentLogin onLogin={handleLogin} /> : <Navigate to="/student/dashboard" />} />
          <Route path="/register/student" element={!user ? <StudentRegister /> : <Navigate to="/student/dashboard" />} />

          {/* Admin Protected Routes */}
          <Route 
            path="/admin/dashboard" 
            element={user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/login/admin" />} 
          />
          <Route 
            path="/admin/add-institution" 
            element={user?.role === UserRole.ADMIN ? <AddInstitution /> : <Navigate to="/login/admin" />} 
          />

          {/* Student Protected Routes */}
          <Route 
            path="/student/dashboard" 
            element={user?.role === UserRole.STUDENT ? <StudentDashboard studentId={user.id} /> : <Navigate to="/login/student" />} 
          />
          <Route 
            path="/student/apply" 
            element={user?.role === UserRole.STUDENT ? <ScholarshipForm student={user} /> : <Navigate to="/login/student" />} 
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <footer className="bg-white border-t py-8 text-center text-slate-400 text-sm">
        <div className="container mx-auto px-4">
          <div className="flex justify-center space-x-6 mb-4">
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-blue-600 cursor-pointer transition-colors">Contact Support</span>
          </div>
          <p>&copy; {new Date().getFullYear()} e-Governance National Scholarship Portal. Government of Excellence.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
