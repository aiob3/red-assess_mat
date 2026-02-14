import React, { useState, useEffect } from 'react';

interface LayoutProps {
  currentPhase: number;
  onPhaseChange: (phase: number) => void;
  children: React.ReactNode;
}

const PHASES = [
  { id: 1, label: 'INTAKE', icon: 'download' },
  { id: 2, label: 'CLASSIFY', icon: 'label' },
  { id: 3, label: 'ANALISAR', icon: 'search' },
  { id: 4, label: 'PROPOR', icon: 'back_hand' },
  { id: 5, label: 'DECIDIR', icon: 'balance' },
];

const Layout: React.FC<LayoutProps> = ({ currentPhase, onPhaseChange, children }) => {
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="bg-background-light dark:bg-background-dark text-slate-800 dark:text-slate-200 min-h-screen flex flex-col font-sans transition-colors duration-300">
      <div className="max-w-7xl mx-auto w-full p-4 flex flex-col gap-6">

        {/* Navigation */}
        <nav className="bg-surface-light dark:bg-surface-dark rounded-lg shadow-sm border border-slate-200 dark:border-slate-800 overflow-hidden">
          <ul className="flex flex-wrap text-sm font-medium text-slate-500 dark:text-slate-400">
            <li className="bg-slate-700 dark:bg-[#2A3B4F] text-white px-4 py-3 flex items-center gap-2 cursor-pointer border-r border-slate-600">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
              Microsoft Azure
            </li>
            {['Google Cloud', 'Amazon AWS', 'Huawei Cloud', 'Oracle OCI'].map((cloud) => (
               <li key={cloud} className="px-6 py-3 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition-colors border-r border-slate-200 dark:border-slate-800">
                 {cloud}
               </li>
            ))}
          </ul>
        </nav>

        {/* Phase Stepper */}
        <div className="grid grid-cols-5 gap-1 text-center bg-surface-light dark:bg-surface-dark rounded-lg overflow-hidden border border-slate-200 dark:border-slate-800 text-xs sm:text-sm font-bold tracking-wider">
          {PHASES.map((phase) => {
            const isActive = currentPhase === phase.id;
            return (
              <div
                key={phase.id}
                onClick={() => onPhaseChange(phase.id)}
                className={`py-4 flex flex-col justify-center items-center cursor-pointer transition relative
                  ${isActive
                    ? 'bg-primary text-white shadow-lg z-10'
                    : 'bg-slate-800 text-slate-400 dark:bg-[#16181C] hover:bg-slate-700'
                  }`}
              >
                <span className={`text-xs font-normal ${isActive ? 'opacity-80' : 'opacity-60'}`}>0{phase.id}</span>
                <span className="flex items-center gap-1">
                  {isActive && <span className="material-icons-round text-sm">{phase.icon}</span>}
                  {phase.label}
                </span>
                {isActive && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rotate-45"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        {children}

        {/* Footer Pipeline Visual */}
        <div className="mt-6">
          <h3 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest mb-4">Fluxo de Decisão • Pipeline Visual</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {PHASES.map((phase) => {
               const isCurrent = currentPhase === phase.id;
               const isPast = currentPhase > phase.id;

               return (
                <div
                  key={phase.id}
                  onClick={() => onPhaseChange(phase.id)}
                  className={`${isCurrent ? 'bg-primary shadow-lg shadow-primary/30 relative overflow-hidden transform scale-105 border-t-4 border-white/20' : 'bg-slate-800 dark:bg-[#15171B] border border-slate-700 dark:border-slate-800 hover:border-slate-600'}
                    rounded-lg p-4 flex flex-col items-center justify-between h-28 transition cursor-pointer group`}
                >
                  <span className={`material-icons-round text-3xl transition ${isCurrent ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                    {phase.icon === 'download' ? 'perm_identity' : phase.icon} {/* Using perm_identity for INTAKE as per design */}
                  </span>
                  <span className={`text-xs font-bold tracking-wider ${isCurrent ? 'text-white' : 'text-slate-300'}`}>
                    {phase.label}
                  </span>
                  <div className={`w-full h-1.5 rounded-full mt-2 ${isCurrent ? 'bg-black/20' : 'bg-slate-700'}`}>
                    <div
                      className={`h-1.5 rounded-full ${isCurrent ? 'bg-white' : 'bg-slate-500'}`}
                      style={{ width: isPast ? '100%' : (isCurrent ? '40%' : '0%') }}
                    ></div>
                  </div>
                  {isCurrent && <div className="absolute -top-6 -right-6 w-12 h-12 bg-white opacity-20 rotate-45"></div>}
                </div>
               );
            })}
          </div>
        </div>

      </div>

      {/* Dark Mode Toggle */}
      <div className="fixed bottom-4 right-4 z-50">
        <button
          className="bg-surface-light dark:bg-surface-dark p-3 rounded-full shadow-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white hover:scale-110 transition"
          onClick={() => setDarkMode(!darkMode)}
        >
          <span className={`material-icons-round ${darkMode ? 'hidden' : 'block'}`}>dark_mode</span>
          <span className={`material-icons-round ${darkMode ? 'block' : 'hidden'}`}>light_mode</span>
        </button>
      </div>
    </div>
  );
};

export default Layout;
