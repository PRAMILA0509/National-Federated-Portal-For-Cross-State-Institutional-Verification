
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Institution } from '../../types';
import { storageService } from '../../services/storageService';

const AdminDashboard: React.FC = () => {
  const [institutions, setInstitutions] = useState<Institution[]>([]);

  useEffect(() => {
    setInstitutions(storageService.getInstitutions());
  }, []);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 mt-2 font-medium flex items-center">
            <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
            National Portal Management System
          </p>
        </div>
        <Link 
          to="/admin/add-institution" 
          className="bg-emerald-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center shadow-lg shadow-emerald-100 hover:bg-emerald-700 hover:scale-[1.02] transition-all"
        >
          <i className="fas fa-plus-circle mr-2 text-lg"></i> Register Institution
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-all">
            <i className="fas fa-university text-xl"></i>
          </div>
          <div className="text-4xl font-black text-slate-900">{institutions.length}</div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-black mt-2">Institutions</div>
        </div>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <i className="fas fa-copy text-xl"></i>
          </div>
          <div className="text-4xl font-black text-slate-900">{storageService.getApplications().length}</div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-black mt-2">Active Applications</div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-all">
            <i className="fas fa-user-friends text-xl"></i>
          </div>
          <div className="text-4xl font-black text-slate-900">{storageService.getStudents().length}</div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-black mt-2">Verified Students</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-black text-slate-800">Academic Institutions</h2>
          <div className="relative w-full sm:w-72">
             <input 
              type="text" 
              placeholder="Search by name, ID or state..."
              className="w-full pl-11 pr-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 focus:bg-white transition-all font-semibold"
             />
             <i className="fas fa-search absolute left-4 top-4 text-slate-300"></i>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 text-slate-400 uppercase text-[10px] font-black tracking-widest">
              <tr>
                <th className="px-8 py-5">Institution</th>
                <th className="px-8 py-5">Registry ID</th>
                <th className="px-8 py-5">State</th>
                <th className="px-8 py-5">Admin Email</th>
                <th className="px-8 py-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {institutions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center text-slate-300">
                    <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <i className="fas fa-ghost text-3xl"></i>
                    </div>
                    <p className="font-bold">No records found in database</p>
                  </td>
                </tr>
              ) : (
                institutions.map(inst => (
                  <tr key={inst.id} className="hover:bg-slate-50/80 transition-all group">
                    <td className="px-8 py-6">
                      <div className="font-black text-slate-800">{inst.name}</div>
                      <div className="text-xs text-slate-400 font-bold uppercase tracking-tighter mt-0.5">National Level Institute</div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="bg-slate-100 px-3 py-1.5 rounded-lg font-mono text-[11px] font-black text-slate-600 border border-slate-200">{inst.uniId}</span>
                    </td>
                    <td className="px-8 py-6">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-700">
                        {inst.state}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-slate-500 font-semibold">{inst.username}@egov.gov.in</td>
                    <td className="px-8 py-6 text-right">
                      <button className="text-emerald-600 hover:bg-emerald-600 hover:text-white px-4 py-2 rounded-xl transition-all font-black text-xs uppercase tracking-widest border border-emerald-100">
                        Config
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
