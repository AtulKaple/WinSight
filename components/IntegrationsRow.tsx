import React from 'react';
import { Globe, Activity, Layers, Plus } from 'lucide-react';

const IntegrationsRow: React.FC = () => {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
      <ModuleSlot 
        icon={<Globe size={18} />} 
        name="Hivebrite" 
        status="CONNECTED" 
        theme="orange"
      />
      <ModuleSlot 
        icon={<Activity size={18} />} 
        name="iHealthSphere" 
        status="SYNCING" 
        theme="rose"
      />
      <ModuleSlot 
        icon={<Layers size={18} />} 
        name="Analytics 360" 
        status="AVAILABLE" 
        theme="blue"
      />
      
      {/* Empty Slot - Scaffolding Look */}
      <div className="h-28 rounded-lg border border-dashed border-slate-300 bg-slate-50/50 flex flex-col items-center justify-center gap-3 group cursor-pointer hover:bg-slate-100 hover:border-slate-400 transition-all bg-tech-dots">
        <div className="w-8 h-8 rounded bg-white border border-slate-200 flex items-center justify-center text-slate-400 shadow-sm group-hover:text-slate-600 group-hover:scale-110 transition-all">
          <Plus size={16} />
        </div>
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Add Module</span>
      </div>
    </div>
  );
};

interface ModuleSlotProps {
  icon: React.ReactNode;
  name: string;
  status: string;
  theme: 'orange' | 'rose' | 'blue';
}

const ModuleSlot: React.FC<ModuleSlotProps> = ({ icon, name, status, theme }) => {
  
  const themeColors = {
    orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-100', indicator: 'bg-orange-500' },
    rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-100', indicator: 'bg-rose-500' },
    blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100', indicator: 'bg-blue-500' },
  };
  
  const t = themeColors[theme];

  return (
    <div className="h-28 rounded-lg bg-white border border-slate-200 shadow-sm flex flex-col items-center justify-center p-4 group hover:shadow-md transition-all relative overflow-hidden">
      
      {/* "Snap-in" Notch visual */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-slate-200 to-transparent opacity-50"></div>
      
      <div className={`p-2 rounded-md ${t.bg} ${t.text} mb-3 shadow-sm ring-1 ring-inset ${t.border}`}>
        {icon}
      </div>
      
      <div className="text-center">
        <h4 className="text-xs font-bold text-slate-700">{name}</h4>
        <div className="flex items-center justify-center gap-1.5 mt-2">
          <span className={`w-1 h-1 rounded-full ${t.indicator} ${status === 'SYNCING' ? 'animate-pulse' : ''}`}></span>
          <span className="text-[9px] font-mono text-slate-400 font-medium tracking-wider">{status}</span>
        </div>
      </div>
    </div>
  );
};

export default IntegrationsRow;