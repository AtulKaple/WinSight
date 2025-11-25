import React from 'react';
import { Search, Sparkles, Database, AlignLeft, Filter } from 'lucide-react';

const ResearcherConsole: React.FC = () => {
  return (
    <div className="glass-panel-premium rounded-2xl overflow-hidden h-full flex holographic-border">
      
      {/* Sidebar Filters */}
      <div className="w-56 bg-slate-50/50 border-r border-slate-200/60 hidden sm:flex flex-col p-5 gap-8 backdrop-blur-sm">
        <div>
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Filter size={10} /> Data Filters
          </h4>
          <div className="space-y-1">
            <FilterItem label="De-identified Only" active />
            <FilterItem label="IRB Approved" active />
            <FilterItem label="Longitudinal" />
          </div>
        </div>
        <div>
           <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center gap-2">
             <Database size={10} /> Sources
           </h4>
           <div className="space-y-1">
             <FilterItem label="Survey Data" active />
             <FilterItem label="Wearables" />
             <FilterItem label="EHR Extracts" />
           </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-white/80">
        
        {/* Console Header */}
        <div className="px-6 py-4 border-b border-slate-100/60 flex items-center justify-between">
           <div className="flex items-center gap-3">
             <div className="p-1.5 bg-indigo-50 border border-indigo-100 text-indigo-600 rounded-md">
               <AlignLeft size={14} />
             </div>
             <span className="text-sm font-semibold text-slate-700">Cohort Explorer</span>
           </div>
           
           <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 text-white shadow-[0_4px_10px_-2px_rgba(99,102,241,0.3)] border border-slate-700">
             <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse shadow-[0_0_5px_rgba(129,140,248,1)]" />
             <span className="text-[10px] font-medium tracking-wide">Policy Layer Active</span>
           </div>
        </div>

        <div className="p-6 flex flex-col gap-6">
          
          {/* Search Bar */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={14} className="text-slate-400" />
            </div>
            <input 
              type="text" 
              value="Correlation: sleep quality vs post-treatment fatigue markers"
              readOnly
              className="block w-full pl-9 pr-12 py-3 border border-slate-200 rounded-lg bg-slate-50/50 text-slate-700 text-sm font-medium shadow-inner"
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="px-1.5 py-0.5 rounded border border-slate-200 bg-white text-[10px] text-slate-400 font-mono">RUN QUERY</span>
            </div>
          </div>

          {/* RAG Output Card */}
          <div className="flex-1 rounded-xl border border-indigo-100 bg-gradient-to-br from-white to-indigo-50/30 shadow-sm overflow-hidden flex flex-col relative">
            
            {/* Top accent line */}
            <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-indigo-400 to-purple-400"></div>

            <div className="px-5 py-3 border-b border-indigo-50 flex justify-between items-center">
               <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider flex items-center gap-1.5">
                 <Sparkles size={12} className="text-indigo-500" /> AI Synthesis
               </span>
               <span className="text-[10px] font-mono text-slate-400">t=0.42s</span>
            </div>
            
            <div className="p-6 space-y-6">
               <p className="text-sm text-slate-700 leading-relaxed font-light">
                 Analysis of <strong className="text-slate-900 font-semibold bg-indigo-50 px-1 rounded">n=4,520</strong> de-identified records indicates a statistically significant correlation <span className="font-mono text-xs text-slate-500">(p &lt; 0.01)</span> between interrupted sleep patterns and elevated fatigue scores in weeks 2-4 post-treatment.
               </p>

               <div className="rounded-lg border border-slate-100 bg-white p-4 shadow-sm">
                 <div className="flex items-center gap-2 mb-3">
                   <div className="w-1 h-3 bg-slate-200 rounded-full"></div>
                   <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Supporting Evidence</span>
                 </div>
                 <div className="space-y-2">
                   <SourceRow name="Sleep_Logs_Q3_2024.csv" confidence="98%" />
                   <SourceRow name="Symptom_Survey_Aggregated.json" confidence="94%" />
                 </div>
               </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

const FilterItem: React.FC<{ label: string; active?: boolean }> = ({ label, active }) => (
  <div className={`flex items-center gap-2.5 px-3 py-2 rounded-lg cursor-pointer text-[11px] transition-all ${active ? 'bg-white shadow-sm border border-slate-200 text-slate-800 font-semibold' : 'text-slate-500 hover:bg-slate-100'}`}>
    <div className={`w-2 h-2 rounded-full ${active ? 'bg-indigo-500' : 'bg-slate-300'}`} />
    <span>{label}</span>
  </div>
);

const SourceRow: React.FC<{ name: string; confidence: string }> = ({ name, confidence }) => (
  <div className="flex justify-between items-center px-3 py-2 bg-slate-50 border border-slate-100 rounded-md">
    <span className="text-[11px] font-mono text-slate-600 truncate max-w-[200px]">{name}</span>
    <span className="text-[10px] font-bold text-emerald-600 bg-white px-1.5 py-0.5 rounded border border-emerald-100 shadow-sm">{confidence}</span>
  </div>
);

export default ResearcherConsole;