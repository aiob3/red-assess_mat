import React from 'react';
import BillingBreakdown from './BillingBreakdown';

const Decide: React.FC = () => {
  const checklist = [
    { label: "Ponderar critérios de decisão (Custo, Risco, Velocidade, Modernização, Compliance)", critical: true },
    { label: "Validar viabilidade técnica com Leads Técnicos (LTs) e dependências", critical: true },
    { label: "Alinhar condições comerciais (TD SYNNEX, CSP/EA/MACC)", critical: true },
    { label: "Preparar proposta de valor (value pitch) e definir SLAs", critical: true },
  ];

  const breakdownItems = [
    { label: "Custo Operacional Reduzido", value: "~$18.0K", percentage: 85, colorClass: "bg-primary", shadowClass: "shadow-[0_0_10px_rgba(239,68,68,0.5)]" },
    { label: "Mitigação de Riscos", value: "~$15.0K", percentage: 70, colorClass: "bg-blue-500", shadowClass: "shadow-[0_0_10px_rgba(59,130,246,0.5)]" },
    { label: "Tempo de Mercado Otimizado", value: "~$12.0K", percentage: 55, colorClass: "bg-teal-400", shadowClass: "shadow-[0_0_10px_rgba(45,212,191,0.5)]" },
    { label: "Inovação e Modernização", value: "~$9.0K", percentage: 45, colorClass: "bg-purple-500", shadowClass: "shadow-[0_0_10px_rgba(168,85,247,0.5)]" },
    { label: "Conformidade e Segurança", value: "~$6.0K", percentage: 30, colorClass: "bg-indigo-400", shadowClass: "shadow-[0_0_10px_rgba(129,140,248,0.5)]" },
    { label: "Experiência do Usuário (SLA)", value: "~$3.0K", percentage: 15, colorClass: "bg-emerald-400", shadowClass: "shadow-[0_0_10px_rgba(52,211,153,0.5)]" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-2">
      <div className="lg:col-span-2 space-y-6">
        <div>
          <h1 className="text-4xl font-light text-slate-800 dark:text-white mb-2">
            <span className="font-bold opacity-40">05</span> <span className="font-bold uppercase">DECIDIR</span>
          </h1>
          <h2 className="text-xl font-semibold text-slate-700 dark:text-slate-200">Framework de Decisão Consolidado</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-2 max-w-xl text-sm leading-relaxed">
            Consolidar a decisão final através de critérios ponderados, validação técnica, alinhamento comercial e definição de SLAs, com foco na proposta de valor e recomendação fundamentada.
          </p>
        </div>

        <div className="bg-surface-light dark:bg-surface-light rounded-xl shadow-xl p-8 border-l-4 border-primary relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-slate-100 to-transparent dark:from-slate-200 opacity-50 rounded-bl-full pointer-events-none"></div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-6 border-b border-slate-200 pb-2">CHECKLIST DE DECISÃO</h3>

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
                                    <span className="bg-primary text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider ml-2 shadow-sm whitespace-nowrap">Crítico</span>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-8 bg-slate-100 rounded-lg p-4 border border-slate-200">
                <div className="flex items-center gap-2 text-slate-500 text-xs font-bold uppercase mb-2">
                    <span className="material-icons-round text-base">info</span> AÇÕES SUGERIDAS
                </div>
                <code className="block font-mono text-xs text-slate-700 leading-relaxed bg-white p-3 rounded border border-slate-200 shadow-inner">
                    $action=consolidate_decision&scenario=modernizacao
                </code>
            </div>
        </div>
      </div>

      <div className="lg:col-span-1">
        <BillingBreakdown
            title="Resumo da Decisão e Impacto"
            subtitle="Recomendação Final • ROI Projetado ~25%"
            items={breakdownItems}
        />
      </div>
    </div>
  );
};

export default Decide;
