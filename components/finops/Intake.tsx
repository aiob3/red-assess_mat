import React from 'react';
import BillingBreakdown from './BillingBreakdown';

const Intake: React.FC = () => {
  const checklist = [
    { label: "Exportar CSV/Excel do Azure Cost Management", critical: true },
    { label: "Identificar período de faturamento (mínimo 3 meses)", critical: true },
    { label: "Coletar dados de licenciamento Office 365", critical: false },
    { label: "Mapear ConsumedService -> ServiceFamily -> ProductName", critical: true },
    { label: "Validar moeda (USD vs BRL)", critical: false },
  ];

  const breakdownItems = [
    { label: "Compute", value: "~$23.3K", percentage: 85, colorClass: "bg-primary", shadowClass: "shadow-[0_0_10px_rgba(239,68,68,0.5)]" },
    { label: "Databases", value: "$14.8K", percentage: 45, colorClass: "bg-blue-500", shadowClass: "shadow-[0_0_10px_rgba(59,130,246,0.5)]" },
    { label: "AI + ML", value: "$15.4K", percentage: 50, colorClass: "bg-teal-400", shadowClass: "shadow-[0_0_10px_rgba(45,212,191,0.5)]" },
    { label: "Storage", value: "$11.1K", percentage: 35, colorClass: "bg-purple-500", shadowClass: "shadow-[0_0_10px_rgba(168,85,247,0.5)]" },
    { label: "Analytics", value: "$7.3K", percentage: 25, colorClass: "bg-indigo-400", shadowClass: "shadow-[0_0_10px_rgba(129,140,248,0.5)]" },
    { label: "Networking", value: "$2.5K", percentage: 10, colorClass: "bg-emerald-400", shadowClass: "shadow-[0_0_10px_rgba(52,211,153,0.5)]" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-2">
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h1 className="text-4xl font-light text-slate-800 dark:text-white mb-2">
            <span className="font-bold opacity-40">01</span> <span className="font-bold">INTAKE</span>
          </h1>
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200">Recebimento da Fatura</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-xl text-sm leading-relaxed">
            Preparação e coleta inicial de todos os dados de faturamento e licenciamento da nuvem.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-light rounded-xl shadow-xl p-8 border-l-4 border-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-100 to-transparent dark:from-slate-200 opacity-50 rounded-bl-full pointer-events-none"></div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">CHECKLIST OPERACIONAL</h3>

            <div className="space-y-5">
                {checklist.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-4 group">
                        <input className="mt-1 w-5 h-5 text-primary border-slate-300 rounded focus:ring-primary" type="checkbox" />
                        <div className="flex-1">
                            <div className="flex justify-between items-start">
                                <label className="text-slate-800 font-medium text-sm leading-tight group-hover:text-primary transition-colors cursor-pointer">
                                    {item.label}
                                </label>
                                {item.critical && (
                                    <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ml-2 shadow-sm whitespace-nowrap">CRÍTICO</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-slate-100 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase mb-2">
                    <span className="material-icons-round text-base">info</span> API Hint
                </div>
                <code className="block font-mono text-xs text-slate-700 leading-relaxed bg-white p-3 rounded border border-slate-200 shadow-inner">
                    POST /api/v1/ingest/azure-billing {'{ "file_type": "csv", "period_months": 3 }'}
                </code>
            </div>

            <div className="mt-6">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">ENTREGÁVEIS</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {['Planilha AS-IS normalizada', 'Mapa de serviços por categoria', 'Baseline de custo mensal'].map((label) => (
                        <div key={label} className="bg-surface-light border border-green-500/50 rounded-lg p-3 shadow-sm flex items-center justify-center text-center">
                            <span className="text-xs font-semibold text-green-700">{label}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </div>

      <div className="lg:col-span-1">
        <BillingBreakdown items={breakdownItems} />
      </div>
    </div>
  );
};

export default Intake;
