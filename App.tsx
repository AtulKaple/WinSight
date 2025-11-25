import React from 'react';
import Header from './components/Header';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import DashboardPreview from './components/DashboardPreview';
import ResearcherConsole from './components/ResearcherConsole';
import AdminStrip from './components/AdminStrip';
import IntegrationsRow from './components/IntegrationsRow';
import { ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full relative overflow-x-hidden bg-[#F8FAFC]">
      
      {/* Legal Disclaimer Banner */}
      <div className="relative z-50 bg-slate-950 text-slate-400 text-[9px] md:text-[10px] py-2.5 px-4 text-center font-mono uppercase tracking-widest border-b border-indigo-900/30 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 md:gap-4 overflow-hidden whitespace-nowrap md:whitespace-normal">
          <span className="text-amber-500 font-bold flex items-center gap-1.5 shrink-0">
             <span>⚠</span> DEMO VERSION
          </span>
          <span className="opacity-80 truncate">
            Developed by Sid for Ideation & Visualization Only • Non-Functional Prototype • Not a Certified Medical Device
          </span>
        </div>
      </div>

      {/* Cinematic Background Layer */}
      <div className="fixed inset-0 pointer-events-none">
        {/* Faint Grid */}
        <div className="absolute inset-0 bg-grid-subtle opacity-60"></div>
        
        {/* Elegant Spotlight (Top Center) */}
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[1200px] h-[800px] bg-gradient-to-b from-white via-indigo-50/40 to-transparent rounded-[100%] blur-[80px]" />
        
        {/* Architecture Glow (Center) */}
        <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-100/20 rounded-full blur-[120px]" />
      </div>
      
      <div className="relative max-w-[1280px] mx-auto px-6 sm:px-8 lg:px-12 py-12 md:py-20 space-y-28">
        
        {/* Section 1: Hero Header */}
        <header className="relative z-10">
          <Header />
        </header>

        {/* Section 2: Architecture Constellation */}
        <section className="relative z-10">
          <div className="max-w-6xl mx-auto">
             <ArchitectureDiagram />
          </div>
        </section>

        {/* Section 3 & 4: Functional Consoles */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
             <div className="flex items-center justify-between mb-4 px-1">
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"></div>
                 <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.2em] font-mono">Patient View</h3>
               </div>
             </div>
            <DashboardPreview />
          </div>
          <div className="lg:col-span-7 flex flex-col">
             <div className="flex items-center justify-between mb-4 px-1">
               <div className="flex items-center gap-2">
                 <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.6)]"></div>
                 <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.2em] font-mono">Researcher Console</h3>
               </div>
             </div>
            <ResearcherConsole />
          </div>
        </section>

        {/* Section 5: Administration */}
        <section className="max-w-5xl mx-auto w-full">
           <div className="flex items-center gap-2 mb-6 px-1 justify-center lg:justify-start opacity-70">
             <ShieldCheck size={14} className="text-slate-400" />
             <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.2em] font-mono">Admin Controls</h3>
          </div>
          <AdminStrip />
        </section>

        {/* Section 6: Integrations */}
        <section className="pb-8 max-w-6xl mx-auto w-full pt-12 border-t border-slate-200/50">
          <div className="flex items-center justify-between mb-10 px-1">
            <h3 className="text-[11px] font-semibold text-slate-400 uppercase tracking-[0.2em] font-mono">Ecosystem Extensions</h3>
            <span className="text-[10px] font-mono text-slate-400 opacity-60">System v2.4.0 • Stable</span>
          </div>
          <IntegrationsRow />
        </section>

        {/* Cinematic Footer */}
        <footer className="text-center py-12 border-t border-slate-200/50">
          <div className="flex flex-col items-center justify-center gap-4">
            
            {/* SidLabs Monochrome Logo Placeholder */}
            <div className="opacity-40 grayscale hover:opacity-60 transition-opacity">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-slate-800">
                 <rect x="4" y="4" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                 <rect x="13" y="4" width="7" height="7" rx="1" fill="currentColor" />
                 <rect x="4" y="13" width="7" height="7" rx="1" fill="currentColor" />
                 <rect x="13" y="13" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
              </svg>
            </div>

            <p className="text-slate-400 text-[10px] uppercase tracking-[0.15em] font-medium max-w-md leading-relaxed">
              Winsights Hub • SidLabs Internal Demo • Confidential<br/>
              HIPAA Compliant Architecture • ISO 27001 Certified
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default App;