
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Institution } from '../../types';
import { storageService } from '../../services/storageService';

const STATES = ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Kerala', 'Punjab'];

const AddInstitution: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    state: '',
    uniId: '',
    username: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newInstitution: Institution = {
      id: Date.now().toString(),
      ...formData
    };

    storageService.saveInstitution(newInstitution);
    alert('Institution added successfully!');
    navigate('/admin/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <div className="mb-10 flex items-center justify-between">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/admin/dashboard')}
            className="mr-6 w-12 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
          >
            <i className="fas fa-chevron-left text-slate-400"></i>
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-900">Institution Setup</h1>
            <p className="text-slate-500 font-medium">Add a new academic partner to the system</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
              <span className="w-8 h-px bg-slate-200 mr-3"></span>
              Identity Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Legal Institution Name</label>
                <input 
                  name="name"
                  type="text" 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all font-semibold"
                  placeholder="Ex: Indian Institute of Management"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Registry State</label>
                <select 
                  name="state"
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all font-semibold appearance-none cursor-pointer"
                  value={formData.state}
                  onChange={handleChange}
                  required
                >
                  <option value="">Choose State</option>
                  {STATES.map(state => <option key={state} value={state}>{state}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">UNI-ID (Registry ID)</label>
                <input 
                  name="uniId"
                  type="text" 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all font-semibold uppercase"
                  placeholder="IIM-9028"
                  value={formData.uniId}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="space-y-6 pt-6">
            <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
              <span className="w-8 h-px bg-slate-200 mr-3"></span>
              Administrative Access
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Portal Username</label>
                <input 
                  name="username"
                  type="text" 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all font-semibold"
                  placeholder="admin_iim"
                  value={formData.username}
                  onChange={handleChange}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 px-1">Access Token (Password)</label>
                <input 
                  name="password"
                  type="password" 
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-emerald-50 focus:border-emerald-600 outline-none transition-all font-semibold"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
          </div>

          <div className="pt-10 flex flex-col sm:flex-row justify-end gap-4">
            <button 
              type="button"
              onClick={() => navigate('/admin/dashboard')}
              className="px-8 py-4 border-2 border-slate-100 rounded-2xl font-bold text-slate-500 hover:bg-slate-50 transition-all text-center order-2 sm:order-1"
            >
              Discard Changes
            </button>
            <button 
              type="submit"
              className="px-10 py-4 bg-emerald-600 text-white rounded-2xl font-black hover:bg-emerald-700 shadow-xl shadow-emerald-200/50 transition-all text-center order-1 sm:order-2 flex items-center justify-center"
            >
              <i className="fas fa-check-circle mr-2"></i> Confirm Registration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddInstitution;
