import React, { useRef, useState, useEffect } from 'react';
import { UserProfile } from '../types';

interface IntroProps {
  onStart: (profile: UserProfile) => void;
  onResume?: () => void;
  hasProgress?: boolean;
  onLoadLast?: () => void;
  onImport: (file: File) => void;
}

const Intro: React.FC<IntroProps> = ({ onStart, onResume, hasProgress, onLoadLast, onImport }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  
  // User Profile Form State
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    email: '',
    company: '',
    role: ''
  });
  const [isFormValid, setIsFormValid] = useState(false);

  useEffect(() => {
    const isValid = 
      profile.name.trim().length > 2 &&
      profile.email.trim().includes('@') &&
      profile.company.trim().length > 1 &&
      profile.role.trim().length > 1;
    setIsFormValid(isValid);
  }, [profile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImport(file);
    }
  };

  const faqs = [
    {
      question: "Contexto & Roadmap",
      answer: "O assessment inclui perguntas de contexto (Ex: 'Qual ferramenta vocês usam?'). Essas respostas são cruciais para gerar um Roadmap Executivo personalizado. Se não souber a resposta, utilize a opção 'N/D', o que indicará um gap de comunicação no relatório final."
    },
    {
      question: "Qual o propósito deste assessment?",
      answer: "Este diagnóstico tem como objetivo mapear a maturidade analítica da sua organização através de 4 pilares: Governança, Pessoas, Tecnologia e Negócios, identificando oportunidades de melhoria e gaps estratégicos."
    },
    {
      question: "Quanto tempo leva para preencher?",
      answer: "O tempo estimado é de 8 a 10 minutos. São 32 indicadores que exigem uma reflexão sobre o estado atual dos processos da empresa."
    },
    {
      question: "Como os dados são utilizados?",
      answer: "Os dados são processados localmente no seu navegador para gerar o relatório preliminar. Nenhuma informação é enviada para servidores externos antes que você decida exportar o relatório final para a equipe da RED Innovations."
    }
  ];

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] text-center px-4 animate-fade-in pb-12">
      <div className="mb-8 relative mt-8">
        <div className="absolute inset-0 bg-brand-500 blur-[100px] opacity-20 rounded-full"></div>
        {/* Corporate Icon: Data Graph */}
        <svg 
          className="w-32 h-32 text-brand-500 relative z-10 opacity-90 drop-shadow-2xl" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        >
          <path d="M3 3v18h18" />
          <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" />
          <path d="M18.7 8l-5.1 5.2-2.8-2.7L7 14.3" strokeOpacity="0.5" transform="translate(0, 4)" />
        </svg>
      </div>
      
      <h2 className="text-brand-500 font-bold tracking-[0.2em] uppercase text-sm mb-2 font-display">RED Innovations</h2>
      <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight font-display">
        Maturity Engine<br/>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-brand-600">
          Entrevista Preliminar (Assessment)
        </span>
      </h1>
      
      <p className="text-dark-muted text-lg max-w-2xl mb-8 leading-relaxed font-sans">
        Uma avaliação estruturada baseada em 4 pilares estratégicos: Governança, Pessoas, Tecnologia e Negócios. 
        Identifique gaps institucionais e oportunidades de aceleração.
      </p>

      {/* Identificação do Respondente (New Section) */}
      {!hasProgress && (
          <div className="w-full max-w-2xl bg-dark-card border border-white/10 rounded-xl p-8 mb-12 text-left shadow-2xl shadow-black/50">
            <h3 className="text-white font-display text-xl mb-6 flex items-center gap-2">
                <span className="bg-brand-500 w-1 h-6 rounded-full"></span>
                Identificação do Respondente
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-dark-muted uppercase">Nome Completo *</label>
                    <input 
                        type="text" 
                        name="name"
                        value={profile.name}
                        onChange={handleInputChange}
                        placeholder="Seu nome"
                        className="bg-dark-bg border border-white/10 rounded-md p-3 text-white focus:border-brand-500 outline-none transition-colors"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-dark-muted uppercase">E-mail Corporativo *</label>
                    <input 
                        type="email" 
                        name="email"
                        value={profile.email}
                        onChange={handleInputChange}
                        placeholder="seu@email.com"
                        className="bg-dark-bg border border-white/10 rounded-md p-3 text-white focus:border-brand-500 outline-none transition-colors"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-dark-muted uppercase">Empresa *</label>
                    <input 
                        type="text" 
                        name="company"
                        value={profile.company}
                        onChange={handleInputChange}
                        placeholder="Nome da Organização"
                        className="bg-dark-bg border border-white/10 rounded-md p-3 text-white focus:border-brand-500 outline-none transition-colors"
                    />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-dark-muted uppercase">Cargo / Função *</label>
                    <input 
                        type="text" 
                        name="role"
                        value={profile.role}
                        onChange={handleInputChange}
                        placeholder="Ex: CTO, Gerente de Dados..."
                        className="bg-dark-bg border border-white/10 rounded-md p-3 text-white focus:border-brand-500 outline-none transition-colors"
                    />
                </div>
            </div>
            <p className="text-xs text-dark-muted mt-4 italic">
                * Campos obrigatórios para geração do Roadmap segmentado por área.
            </p>
          </div>
      )}

      <div className="flex flex-col items-center gap-6 w-full max-w-md mb-16">
        
        {/* Main Actions */}
        <div className="w-full flex flex-col gap-4">
            {hasProgress && onResume ? (
                <button
                    onClick={onResume}
                    className="w-full group relative px-8 py-4 bg-gradient-to-r from-orange-600 to-brand-500 hover:from-orange-500 hover:to-brand-400 text-white font-bold rounded-md transition-all shadow-lg shadow-brand-900/50 flex justify-center items-center gap-2"
                >
                    <span className="relative z-10 flex items-center gap-2 uppercase tracking-wide font-sans">
                        Continuar Preenchimento
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7" /></svg>
                    </span>
                    <div className="absolute top-0 right-0 p-1">
                        <span className="flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
                        </span>
                    </div>
                </button>
            ) : null}

            {!hasProgress && (
                <button
                    onClick={() => isFormValid ? onStart(profile) : null}
                    disabled={!isFormValid}
                    className={`w-full group relative px-8 py-4 ${isFormValid ? 'bg-brand-500 hover:bg-brand-600 shadow-lg shadow-brand-900/50 cursor-pointer' : 'bg-gray-800 text-gray-500 cursor-not-allowed'} text-white font-bold rounded-md transition-all flex justify-center items-center gap-2`}
                >
                    <span className="relative z-10 flex items-center gap-2 uppercase tracking-wide font-sans">
                        Iniciar Diagnóstico
                        <svg className={`w-4 h-4 ${isFormValid ? 'group-hover:translate-x-1' : ''} transition-transform`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                    </span>
                </button>
            )}
            
            {hasProgress && (
                 <button
                    onClick={() => {
                        // Forcing restart implies new profile, handled by onStart in logic or parent
                        // But here we might want to just show the form again?
                        // For simplicity, we assume restart clears everything including profile.
                        if(window.confirm("Reiniciar apagará o progresso atual. Deseja continuar?")) {
                             // Logic to clear progress is in parent. 
                             // We effectively want to 'unmount' or 'reset' to show form.
                             // This is a UI limitation in this snippet, effectively handled by parent clearing state.
                             onStart({name:'', email:'', company:'', role:''}); 
                        }
                    }}
                    className="w-full bg-dark-card border border-white/10 hover:bg-white/5 text-white font-bold rounded-md px-8 py-4 transition-all flex justify-center items-center gap-2 uppercase tracking-wide font-sans"
                >
                    Reiniciar (Apagar Progresso)
                </button>
            )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          {onLoadLast && (
            <button
              onClick={onLoadLast}
              className="px-6 py-2 text-sm text-brand-300 border border-brand-500/20 hover:bg-brand-500/10 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              Último Resultado
            </button>
          )}
          
          <button
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-2 text-sm text-dark-muted border border-white/10 hover:bg-white/5 rounded-md transition-colors flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            Importar Histórico
          </button>
          <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".json"
              onChange={handleFileChange}
          />
        </div>
        <p className="text-xs text-dark-muted mt-4 font-sans">
            Tempo estimado: 8 minutos | 32 indicadores
        </p>
      </div>

      {/* Collapsible FAQ Section */}
      <div className="w-full max-w-3xl border-t border-white/5 pt-12">
        <h3 className="text-dark-muted font-display tracking-widest uppercase text-sm mb-6">Instruções & Dúvidas</h3>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-dark-card border border-white/5 rounded-lg overflow-hidden transition-all duration-300 hover:border-brand-500/30">
              <button
                onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                className="w-full px-6 py-4 flex justify-between items-center text-left focus:outline-none"
              >
                <span className="text-white font-medium font-display text-lg">{faq.question}</span>
                <svg 
                  className={`w-5 h-5 text-brand-500 transition-transform duration-300 ${openFaqIndex === index ? 'rotate-180' : ''}`} 
                  fill="none" viewBox="0 0 24 24" stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div 
                className={`px-6 overflow-hidden transition-all duration-300 ease-in-out ${openFaqIndex === index ? 'max-h-40 py-4 border-t border-white/5' : 'max-h-0'}`}
              >
                <p className="text-dark-muted text-sm leading-relaxed text-left font-sans">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Intro;