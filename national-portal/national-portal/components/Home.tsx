
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto py-12">
      <div className="text-center mb-16">
        <span className="inline-block px-4 py-1.5 bg-blue-50 text-blue-600 rounded-full text-sm font-bold tracking-wide mb-6 uppercase">Official Government Portal</span>
        <h1 className="text-6xl font-black text-slate-900 mb-8 leading-tight">
          Invest in Your <span className="text-blue-600">Future</span><br/>With Academic <span className="text-emerald-600">Grants</span>
        </h1>
        <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
          The National Scholarship Portal is a one-stop solution for student financial aid. We bridge the gap between education and opportunity.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 px-4">
        <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 text-left hover:-translate-y-1 transition-all group">
          <div className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-blue-200">
            <i className="fas fa-graduation-cap text-2xl"></i>
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-4">Student Portal</h3>
          <p className="text-slate-500 mb-8 leading-relaxed">Discover eligible scholarships, register your unique academic ID, and track your application status in real-time.</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/login/student" className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all text-center shadow-md shadow-blue-100">
              Sign In
            </Link>
            <Link to="/register/student" className="bg-white text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-blue-50 transition-all text-center">
              Register
            </Link>
          </div>
        </div>

        <div className="bg-white p-10 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100 text-left hover:-translate-y-1 transition-all group">
          <div className="w-14 h-14 bg-emerald-600 rounded-2xl flex items-center justify-center text-white mb-8 shadow-lg shadow-emerald-200">
            <i className="fas fa-shield-alt text-2xl"></i>
          </div>
          <h3 className="text-2xl font-black text-slate-800 mb-4">Administration</h3>
          <p className="text-slate-500 mb-8 leading-relaxed">Manage national academic institutions, verify documentation, and oversee the disbursement of public funds.</p>
          <Link to="/login/admin" className="inline-block bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-md shadow-emerald-100">
            Access Admin Console
          </Link>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
        <div>
          <div className="text-3xl font-black text-blue-600">5M+</div>
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Active Students</div>
        </div>
        <div>
          <div className="text-3xl font-black text-emerald-600">12k+</div>
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Institutions</div>
        </div>
        <div>
          <div className="text-3xl font-black text-blue-600">98%</div>
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Success Rate</div>
        </div>
        <div>
          <div className="text-3xl font-black text-emerald-600">$2B+</div>
          <div className="text-sm font-bold text-slate-400 uppercase tracking-widest mt-2">Grants Disbursed</div>
        </div>
      </div>
    </div>
  );
};

export default Home;
