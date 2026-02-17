
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ScholarshipApplication } from '../../types';
import { storageService } from '../../services/storageService';

interface StudentDashboardProps {
  studentId: string;
}

const StudentDashboard: React.FC<StudentDashboardProps> = ({ studentId }) => {
  const [applications, setApplications] = useState<ScholarshipApplication[]>([]);

  useEffect(() => {
    setApplications(storageService.getApplicationsByStudent(studentId));
  }, [studentId]);

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900">Student Portal</h1>
          <p className="text-slate-500 mt-2 font-medium">Empowering your academic journey</p>
        </div>
        <Link 
          to="/student/apply" 
          className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold flex items-center shadow-lg shadow-blue-100 hover:bg-blue-700 hover:scale-[1.02] transition-all"
        >
          <i className="fas fa-file-signature mr-2 text-lg"></i> New Application
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all">
            <i className="fas fa-folder-open text-xl"></i>
          </div>
          <div className="text-4xl font-black text-slate-900">{applications.length}</div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-black mt-2">Applications</div>
        </div>
        
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center text-amber-600 mb-6">
            <i className="fas fa-hourglass-half text-xl"></i>
          </div>
          <div className="text-4xl font-black text-slate-900">{applications.filter(a => a.status === 'Submitted').length}</div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-black mt-2">Awaiting Review</div>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group hover:shadow-md transition-all">
          <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600 mb-6">
            <i className="fas fa-check-double text-xl"></i>
          </div>
          <div className="text-4xl font-black text-slate-900">0</div>
          <div className="text-xs text-slate-400 uppercase tracking-widest font-black mt-2">Grants Received</div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-8 px-2">
          <h2 className="text-2xl font-black text-slate-800">My Grant Submissions</h2>
          <div className="text-xs font-black text-slate-400 uppercase tracking-widest">Recent Activity</div>
        </div>
        
        {applications.length === 0 ? (
          <div className="py-20 text-center bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-6 shadow-sm">
              <i className="fas fa-search text-slate-200 text-3xl"></i>
            </div>
            <h3 className="text-xl font-black text-slate-800 mb-2">Start your first application</h3>
            <p className="text-slate-400 font-semibold mb-8 max-w-sm mx-auto">Discover scholarships available for your state and institution.</p>
            <Link to="/student/apply" className="bg-blue-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all inline-block shadow-md shadow-blue-50">Get Started</Link>
          </div>
        ) : (
          <div className="grid gap-6">
            {applications.map(app => (
              <div key={app.id} className="bg-white p-8 rounded-3xl border border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-50/50 transition-all group">
                <div className="flex gap-6 items-center">
                  <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 text-2xl group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                    <i className="fas fa-university"></i>
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                       <h3 className="text-xl font-black text-slate-800">{app.institutionName}</h3>
                       <span className="bg-amber-100 text-amber-700 text-[9px] px-2.5 py-1 rounded-full uppercase font-black tracking-widest border border-amber-200">Pending</span>
                    </div>
                    <div className="flex items-center text-slate-400 text-sm font-bold gap-4">
                      <span className="flex items-center"><i className="fas fa-graduation-cap mr-2 text-blue-400"></i> {app.courseDetails.substring(0, 30)}...</span>
                      <span className="flex items-center"><i className="fas fa-calendar-alt mr-2 text-blue-400"></i> {new Date(app.appliedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                   <button className="flex-1 md:flex-none px-6 py-3 bg-slate-50 text-slate-600 font-bold text-sm hover:bg-slate-100 rounded-xl transition-all border border-slate-100">View Details</button>
                   <button className="flex-1 md:flex-none px-6 py-3 bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 rounded-xl transition-all shadow-md shadow-blue-50">Track Live</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentDashboard;
