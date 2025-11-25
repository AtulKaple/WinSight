import React from 'react';
import { 
  Shield, 
  Database, 
  FileCheck, 
  BrainCircuit, 
  BellRing, 
  Users, 
  Activity, 
  Globe
} from 'lucide-react';

const ArchitectureDiagram: React.FC = () => {
  return (
    <div className="w-full py-10 flex justify-center relative">
      
      {/* Background Ambient Glow for the entire section */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[500px] bg-gradient-to-r from-blue-50/0 via-indigo-50/30 to-blue-50/0 blur-3xl -z-10" />

      <div className="relative w-full max-w-5xl h-[500px]">
        
        {/* Constellation Connectors (Luminous SVG) */}
        <svg className="absolute inset-0 w-full h-full -z-10 pointer-events-none overflow-visible" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <linearGradient id="connect-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#6366f1" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Central Hub Lines */}
          <g stroke="url(#connect-gradient)" strokeWidth="1" fill="none">
             {/* To Top Left (Patient Data) */}
             <path d="M50% 50% C 45% 40%, 35% 35%, 25% 25%" />
             {/* To Top Right (SLM) */}
             <path d="M50% 50% C 55% 40%, 65% 35%, 75% 25%" />
             {/* To Bottom Left (Community) */}
             <path d="M50% 50% C 45% 60%, 35% 65%, 25% 75%" />
             {/* To Bottom Right (HealthSphere) */}
             <path d="M50% 50% C 55% 60%, 65% 65%, 75% 75%" />
             {/* To Top Center (Assessments) */}
             <path d="M50% 50% L 50% 15%" />
             {/* To Bottom Center (Notifications) */}
             <path d="M50% 50% L 50% 85%" />
          </g>

          {/* Animated "Data Packets" travelling on lines */}
          <circle r="1.5" fill="#818cf8" filter="url(#glow)">
            <animateMotion repeatCount="indefinite" dur="6s" path="M50% 50% C 45% 40%, 35% 35%, 25% 25%" keyPoints="0;1" keyTimes="0;1" />
          </circle>
          <circle r="1.5" fill="#34d399" filter="url(#glow)">
            <animateMotion repeatCount="indefinite" dur="8s" path="M50% 50% C 55% 40%, 65% 35%, 75% 25%" keyPoints="0;1" keyTimes="0;1" />
          </circle>
          <circle r="1.5" fill="#f59e0b" filter="url(#glow)">
            <animateMotion repeatCount="indefinite" dur="7s" path="M50% 50% C 45% 60%, 35% 65%, 25% 75%" keyPoints="1;0" keyTimes="0;1" />
          </circle>
        </svg>

        {/* --- CENTRAL HUB --- */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
          <div className="relative group">
             {/* Breathing Halo */}
             <div className="absolute inset-0 bg-indigo-500/10 rounded-full blur-xl animate-pulse-slow"></div>
             
             {/* Core */}
             <div className="w-48 h-48 bg-white/90 backdrop-blur-xl rounded-full shadow-[0_0_60px_-10px_rgba(99,102,241,0.2)] border border-indigo-50 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-700 hover:scale-105">
                <div className="absolute inset-0 bg-gradient-to-tr from-white via-transparent to-transparent opacity-80"></div>
                <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-indigo-200 to-transparent"></div>
                
                <div className="relative z-10 flex flex-col items-center p-6 text-center">
                  <div className="p-3.5 bg-indigo-50/80 rounded-2xl mb-3 text-indigo-600 shadow-inner">
                    <Shield size={32} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-sm font-bold text-slate-800 tracking-tight">Identity Provider</h3>
                  <p className="text-[10px] font-mono text-slate-400 mt-1 tracking-wider">account.winsights.life</p>
                </div>
             </div>
          </div>
        </div>

        {/* --- SATELLITES --- */}

        {/* Top Left: Patient Data */}
        <div className="absolute top-[20%] left-[20%] -translate-x-1/2 -translate-y-1/2">
          <Satellite 
            icon={<Database size={16} />} 
            title="Patient Data Hub" 
            label="PHI Vault"
            align="right"
            color="emerald"
          />
        </div>

        {/* Top Center: Assessments */}
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 -translate-y-1/2">
          <Satellite 
            icon={<FileCheck size={16} />} 
            title="Assessments" 
            label="Survey Engine"
            align="center"
            color="emerald"
          />
        </div>

        {/* Top Right: SLM/RAG */}
        <div className="absolute top-[20%] right-[20%] translate-x-1/2 -translate-y-1/2">
          <Satellite 
            icon={<BrainCircuit size={16} />} 
            title="SLM/RAG Layer" 
            label="Intelligence"
            align="left"
            color="violet"
          />
        </div>

        {/* Bottom Right: HealthSphere */}
        <div className="absolute bottom-[20%] right-[20%] translate-x-1/2 translate-y-1/2">
          <Satellite 
            icon={<Activity size={16} />} 
            title="HealthSphere" 
            label="FHIR Integration"
            align="left"
            color="amber"
          />
        </div>

        {/* Bottom Center: Notifications */}
        <div className="absolute bottom-[10%] left-1/2 -translate-x-1/2 translate-y-1/2">
           <Satellite 
            icon={<BellRing size={16} />} 
            title="Notifications" 
            label="Alert Service"
            align="center"
            color="blue"
          />
        </div>

        {/* Bottom Left: Community */}
        <div className="absolute bottom-[20%] left-[20%] -translate-x-1/2 translate-y-1/2">
           <Satellite 
            icon={<Globe size={16} />} 
            title="Community" 
            label="Hivebrite Adapter"
            align="right"
            color="amber"
          />
        </div>

      </div>
    </div>
  );
};

interface SatelliteProps {
  icon: React.ReactNode;
  title: string;
  label: string;
  align: 'left' | 'center' | 'right';
  color: 'emerald' | 'violet' | 'amber' | 'blue';
}

const Satellite: React.FC<SatelliteProps> = ({ icon, title, label, align, color }) => {
  const colors = {
    emerald: 'text-emerald-600 bg-emerald-50 border-emerald-100',
    violet: 'text-violet-600 bg-violet-50 border-violet-100',
    amber: 'text-amber-600 bg-amber-50 border-amber-100',
    blue: 'text-blue-600 bg-blue-50 border-blue-100',
  };

  const alignClass = {
    left: 'items-start text-left flex-row',
    right: 'items-end text-right flex-row-reverse',
    center: 'items-center text-center flex-col',
  };

  return (
    <div className={`flex gap-3 group cursor-default ${alignClass[align]}`}>
      <div className={`
        relative w-12 h-12 rounded-xl flex items-center justify-center 
        shadow-[0_4px_20px_-2px_rgba(0,0,0,0.05)] bg-white border transition-all duration-300
        group-hover:scale-110 group-hover:shadow-[0_8px_30px_-4px_rgba(0,0,0,0.1)]
        ${colors[color]}
      `}>
        {icon}
      </div>
      <div className="flex flex-col justify-center">
        <span className="text-xs font-bold text-slate-700 whitespace-nowrap">{title}</span>
        <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">{label}</span>
      </div>
    </div>
  );
};

export default ArchitectureDiagram;