import React from 'react';
import BillingBreakdown from './BillingBreakdown';

const Classify: React.FC = () => {
    const breakdownItems = [
        { label: "Compute", value: "37%", percentage: 37, colorClass: "bg-blue-500", shadowClass: "shadow-[0_0_8px_rgba(59,130,246,0.6)]" },
        { label: "Databases", value: "25%", percentage: 25, colorClass: "bg-indigo-500", shadowClass: "shadow-[0_0_8px_rgba(99,102,241,0.6)]" },
        { label: "AI + ML", value: "17%", percentage: 17, colorClass: "bg-teal-400", shadowClass: "shadow-[0_0_8px_rgba(45,212,191,0.6)]" },
        { label: "Storage", value: "10%", percentage: 10, colorClass: "bg-purple-500", shadowClass: "shadow-[0_0_8px_rgba(168,85,247,0.6)]" },
        { label: "Analytics", value: "6%", percentage: 6, colorClass: "bg-pink-500", shadowClass: "shadow-[0_0_8px_rgba(236,72,153,0.6)]" },
      ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-2">
      <div className="lg:col-span-2 flex flex-col gap-6">
        <div>
          <h1 className="text-4xl font-light text-slate-800 dark:text-white mb-2">
            <span className="font-bold opacity-40">02</span> <span className="font-bold">CLASSIFY</span>
          </h1>
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200">Segmentation by Category</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-xl text-sm leading-relaxed">
            Categorizar workloads por família de serviço e criticidade para permitir análises granulares de custo e performance.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-light rounded-xl shadow-lg border border-slate-200 p-6 relative overflow-hidden flex-1">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <span className="material-icons-round text-primary text-base">grid_view</span>
              Heatmap de gastos por categoria
            </h3>
            <span className="bg-slate-100 text-slate-600 text-[10px] font-bold px-2 py-1 rounded border border-slate-200 uppercase">Live Preview</span>
          </div>

          <div className="grid grid-cols-3 gap-3 h-64">
            <div className="col-span-2 row-span-2 bg-slate-50 border border-slate-200 rounded-lg p-4 relative group hover:border-blue-400 transition cursor-pointer overflow-hidden">
              <div className="absolute inset-0 bg-blue-500/5 opacity-0 group-hover:opacity-100 transition"></div>
              <div className="flex flex-col h-full justify-between relative z-10">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-slate-700">Compute</span>
                  <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full">+12%</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-slate-800">$23.3K</div>
                  <div className="text-xs text-slate-400">VMs, AKS, App Service</div>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-blue-500 rounded-b-lg"></div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 relative group hover:border-indigo-400 transition cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition"></div>
                <div className="flex flex-col h-full justify-between relative z-10">
                    <span className="font-bold text-slate-700 text-sm">Databases</span>
                    <div className="text-right">
                    <div className="text-lg font-bold text-slate-800">$14.8K</div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-indigo-500 rounded-b-lg"></div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 relative group hover:border-teal-400 transition cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-teal-500/5 opacity-0 group-hover:opacity-100 transition"></div>
                <div className="flex flex-col h-full justify-between relative z-10">
                    <span className="font-bold text-slate-700 text-sm">AI + ML</span>
                    <div className="text-right">
                    <div className="text-lg font-bold text-slate-800">$15.4K</div>
                    </div>
                </div>
                <div className="absolute bottom-0 left-0 w-full h-1 bg-teal-400 rounded-b-lg"></div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 mt-3">
             {[
                { label: 'Storage', val: '$11.1K', color: 'bg-purple-500' },
                { label: 'Analytics', val: '$7.3K', color: 'bg-pink-500' },
                { label: 'Network', val: '$2.5K', color: 'bg-emerald-400' }
             ].map((item) => (
                <div key={item.label} className="bg-slate-50 border border-slate-200 rounded-lg p-3 relative overflow-hidden">
                    <div className="text-xs font-semibold text-slate-600">{item.label}</div>
                    <div className="text-sm font-bold text-slate-800 mt-1">{item.val}</div>
                    <div className={`absolute bottom-0 left-0 w-full h-1 ${item.color} rounded-b-lg`}></div>
                </div>
             ))}
             <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 relative flex items-center justify-center cursor-pointer hover:bg-slate-100 text-slate-400 hover:text-primary transition border-dashed">
                <span className="text-xs font-bold">+ View All</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
                    <span className="material-icons-round text-primary text-base">check_circle</span>
                    Checklist Operacional
                </h3>
                <div className="space-y-3">
                    {['Segmentar por ServiceFamily', 'Classificar criticidade (Tags)', 'Identificar recursos ociosos', 'Mapear interdependências'].map((label, idx) => (
                        <div key={idx} className="flex items-start gap-3 group">
                            <input className="w-4 h-4 text-primary border-slate-300 rounded focus:ring-primary cursor-pointer mt-0.5" type="checkbox" />
                            <span className="text-xs font-medium text-slate-700 group-hover:text-primary transition-colors cursor-pointer pt-0.5">{label}</span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-slate-100 rounded-xl p-5 border border-slate-200 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase mb-2">
                    <span className="material-icons-round text-base">code</span> API Hint
                </div>
                <code className="block font-mono text-[11px] text-slate-600 leading-relaxed bg-white p-3 rounded border border-slate-200 shadow-inner break-all">
                    $filter=serviceFamily eq 'Compute' and armRegionName eq 'brazilsouth'
                </code>
            </div>
        </div>
      </div>

      <div className="lg:col-span-1">
        <BillingBreakdown items={breakdownItems} />
      </div>
    </div>
  );
};

export default Classify;
