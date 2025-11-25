import React from 'react';
import { Lock, FileText, Key, ChevronRight } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <div className="relative flex flex-col items-center justify-center text-center space-y-12 pt-6 pb-4">
      
      <div className="space-y-6 max-w-4xl relative z-10">
        
        {/* Micro-label */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200/60 shadow-sm mb-4 backdrop-blur-sm">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse-slow" />
          <span className="text-[10px] font-mono font-medium text-slate-500 uppercase tracking-widest">
            Winsights • Clinical Intelligence
          </span>
        </div>
        
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-medium tracking-tight text-slate-900 leading-[1.05]">
          Winsights Hub
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-500 font-light max-w-3xl mx-auto leading-relaxed antialiased">
          A unified platform for identity, PHI, research, <br className="hidden md:block"/> and community intelligence.
        </p>
      </div>

      {/* Trust Badges - Metallic/Secure Feel */}
      <div className="flex flex-wrap justify-center gap-4">
        <TrustBadge icon={<Lock size={12} />} text="Encrypted Storage" />
        <TrustBadge icon={<FileText size={12} />} text="Audit Trails" />
        <TrustBadge icon={<Key size={12} />} text="SSO / OIDC" />
      </div>

      {/* Decorative Horizontal Line */}
      <div className="w-24 h-px bg-gradient-to-r from-transparent via-slate-300 to-transparent mt-8"></div>
    </div>
  );
};

const TrustBadge: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
  <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/40 border border-slate-200/80 backdrop-blur-md text-[11px] font-semibold text-slate-600 tracking-wide uppercase shadow-sm">
    <div className="text-slate-400">{icon}</div>
    <span>{text}</span>
  </div>
);

export default Header;