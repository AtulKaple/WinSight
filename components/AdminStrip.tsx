import React from 'react';
import { PlusCircle, UserPlus, BarChart3, Settings, FileEdit } from 'lucide-react';

const AdminStrip: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
      <AdminButton 
        icon={<FileEdit size={16} />} 
        label="Create Assessment" 
        subtext="Survey Builder"
      />
      <AdminButton 
        icon={<UserPlus size={16} />} 
        label="Add User Role" 
        subtext="IAM Controls"
      />
      <AdminButton 
        icon={<BarChart3 size={16} />} 
        label="View Engagement" 
        subtext="Analytics Dashboard"
      />
      <AdminButton 
        icon={<Settings size={16} />} 
        label="Platform Config" 
        subtext="System Settings"
      />
    </div>
  );
};

const AdminButton: React.FC<{ icon: React.ReactNode; label: string; subtext: string }> = ({ icon, label, subtext }) => {
  return (
    <button className="group relative flex items-center gap-4 p-4 rounded-xl bg-white border border-slate-200 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.05)] transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 hover:border-slate-300 text-left w-full overflow-hidden">
      
      {/* Background Hover Highlight */}
      <div className="absolute inset-0 bg-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative p-2.5 rounded-lg bg-slate-50 border border-slate-100 text-slate-400 group-hover:text-white group-hover:bg-slate-900 group-hover:border-slate-800 transition-all shadow-sm">
        {icon}
      </div>
      
      <div className="relative">
        <div className="text-sm font-bold text-slate-700 group-hover:text-slate-900">{label}</div>
        <div className="text-[10px] text-slate-400 group-hover:text-slate-500 font-mono mt-0.5">{subtext}</div>
      </div>
    </button>
  );
};

export default AdminStrip;