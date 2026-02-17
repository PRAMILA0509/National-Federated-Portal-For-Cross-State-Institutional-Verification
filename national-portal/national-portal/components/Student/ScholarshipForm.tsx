
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Institution, ScholarshipApplication } from '../../types';
import { storageService } from '../../services/storageService';

const STATES = ['Delhi', 'Maharashtra', 'Karnataka', 'Tamil Nadu', 'West Bengal', 'Uttar Pradesh', 'Gujarat', 'Rajasthan', 'Kerala', 'Punjab'];

interface ScholarshipFormProps {
  student: User;
}

const ScholarshipForm: React.FC<ScholarshipFormProps> = ({ student }) => {
  const navigate = useNavigate();
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [formData, setFormData] = useState({
    homeState: student.homeState || '',
    institutionId: '',
    courseDetails: ''
  });

  useEffect(() => {
    setInstitutions(storageService.getInstitutions());
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const selectedInst = institutions.find(i => i.id === formData.institutionId);
    
    if (!selectedInst) {
      alert('Please select an institution');
      return;
    }

    const newApplication: ScholarshipApplication = {
      id: `APP-${Date.now()}`,
      studentId: student.id,
      studentName: student.name,
      homeState: formData.homeState,
      institutionId: selectedInst.id,
      institutionName: selectedInst.name,
      courseDetails: formData.courseDetails,
      status: 'Submitted',
      appliedDate: new Date().toISOString()
    };

    storageService.saveApplication(newApplication);
    alert('Scholarship application submitted successfully!');
    navigate('/student/dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto py-8 px-4">
      <div className="mb-10 flex items-center">
        <button 
          onClick={() => navigate('/student/dashboard')}
          className="mr-6 w-12 h-12 flex items-center justify-center bg-white border border-slate-200 rounded-2xl hover:bg-slate-50 hover:border-slate-300 transition-all shadow-sm"
        >
          <i className="fas fa-arrow-left text-slate-400"></i>
        </button>
        <div>
          <h1 className="text-3xl font-black text-slate-900">Apply for Grant</h1>
          <p className="text-slate-500 font-medium">Step into your future today</p>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-100/50 border border-slate-100 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-5">
           <i className="fas fa-paper-plane text-9xl text-blue-600 -rotate-12"></i>
        </div>

        <div className="mb-10 p-6 bg-blue-50/50 rounded-3xl border border-blue-100 flex items-start space-x-5">
           <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shrink-0 shadow-lg shadow-blue-100">
             <i className="fas fa-lightbulb"></i>
           </div>
           <div>
             <h3 className="font-black text-blue-900 mb-1">Application Tips</h3>
             <p className="text-sm text-blue-700/80 font-semibold leading-relaxed">
               Make sure your <span className="underline decoration-blue-300">Course Details</span> include your current year, roll number, and specialization for faster verification by the authority.
             </p>
           </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 px-1">Domicile Home State</label>
              <select 
                name="homeState"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-600 outline-none transition-all font-bold"
                value={formData.homeState}
                onChange={handleChange}
                required
              >
                <option value="">Choose State</option>
                {STATES.map(state => <option key={state} value={state}>{state}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 px-1">Recognized Institution</label>
              <select 
                name="institutionId"
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-600 outline-none transition-all font-bold"
                value={formData.institutionId}
                onChange={handleChange}
                required
              >
                <option value="">Select University/College</option>
                {institutions.map(inst => <option key={inst.id} value={inst.id}>{inst.name} ({inst.state})</option>)}
              </select>
              {institutions.length === 0 && <p className="text-[10px] text-amber-600 font-bold mt-2 uppercase tracking-tighter">* System updating institution list...</p>}
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-black text-slate-400 uppercase tracking-widest mb-3 px-1">Course & Enrollment Proof</label>
              <textarea 
                name="courseDetails"
                rows={5}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-600 outline-none transition-all font-bold placeholder:text-slate-300"
                placeholder="Ex: Bachelor of Science, Computer Science. Current Sem: 4. Registry Roll: CSC-2023-001"
                value={formData.courseDetails}
                onChange={handleChange}
                required
              ></textarea>
            </div>
          </div>

          <div className="pt-8 flex justify-center">
            <button 
              type="submit"
              className="w-full sm:w-80 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 shadow-2xl shadow-blue-200 transition-all flex items-center justify-center group"
              disabled={institutions.length === 0}
            >
              <span>Submit My Application</span>
              <i className="fas fa-chevron-right ml-3 text-xs group-hover:translate-x-1 transition-transform"></i>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ScholarshipForm;
