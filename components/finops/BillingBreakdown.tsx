import React from 'react';

interface BreakdownItem {
  label: string;
  value: string;
  percentage: number;
  colorClass: string;
  shadowClass?: string;
}

interface BillingBreakdownProps {
  title?: string;
  subtitle?: string;
  total?: string;
  items: BreakdownItem[];
  showDecisionMatrix?: boolean;
}

const BillingBreakdown: React.FC<BillingBreakdownProps> = ({
  title = "Billing Breakdown",
  subtitle = "Exemplo • ~$23.3K/mês",
  items,
  showDecisionMatrix = true
}) => {
  return (
    <div className="bg-slate-900 dark:bg-surface-dark rounded-xl p-6 shadow-xl border border-slate-800 text-white h-full relative overflow-hidden flex flex-col">
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500 blur-[80px] opacity-20 pointer-events-none"></div>

      <div className="mb-6 relative z-10">
        <h3 className="text-lg font-bold">{title}</h3>
        <p className="text-xs text-slate-400 flex items-center gap-1">
          {subtitle}
        </p>
      </div>

      <div className="flex justify-between text-xs text-slate-400 mb-1 relative z-10">
        <span>70%</span>
        <span>30%</span>
      </div>
      <div className="w-full bg-slate-800 rounded-full h-2 mb-8 overflow-hidden relative z-10">
        <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full" style={{ width: '70%' }}></div>
      </div>

      <div className="space-y-5 relative z-10 flex-1">
        {items.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <span className="font-medium text-slate-200">{item.label}</span>
              <span className="font-bold text-white">{item.value}</span>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-1.5">
              <div
                className={`h-1.5 rounded-full ${item.colorClass} ${item.shadowClass || ''}`}
                style={{ width: `${item.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {showDecisionMatrix && (
        <div className="mt-8 pt-6 border-t border-slate-800 space-y-4 relative z-20">
          <button className="w-full flex justify-between items-center text-sm font-medium text-slate-300 hover:text-white transition">
            Matriz de Decisão
            <span className="material-icons-round text-sm">expand_more</span>
          </button>
          <div className="space-y-2">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3">Referência Rápida</p>
            <a className="block text-xs text-blue-400 hover:text-blue-300 underline underline-offset-2 decoration-blue-400/30" href="#">Cloud Billing Analytics</a>
            <a className="block text-xs text-blue-400 hover:text-blue-300 underline underline-offset-2 decoration-blue-400/30" href="#">Azure Billing Framework</a>
            <a className="block text-xs text-blue-400 hover:text-blue-300 underline underline-offset-2 decoration-blue-400/30" href="#">Cloud Billing Automation</a>
          </div>
        </div>
      )}
    </div>
  );
};

export default BillingBreakdown;
