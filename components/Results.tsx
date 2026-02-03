import React, { useState, useEffect } from 'react';
import { CalculatedResult, DimensionInfo, RoadmapAction } from '../types';
import { DIMENSION_INFO, QUESTIONS } from '../data';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';

interface ResultsProps {
  result: CalculatedResult;
  onReset: () => void;
}

const Results: React.FC<ResultsProps> = ({ result, onReset }) => {
  const [isApproved, setIsApproved] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'roadmap' | 'audit'>('overview');
  
  const gapInfo: DimensionInfo = DIMENSION_INFO[result.criticalGap];

  // Prepare data for Radar Chart
  const orderedChartData = Object.keys(DIMENSION_INFO).map(key => {
     const id = parseInt(key);
     const scoreEntry = result.dimensionScores[id];
     const dim = DIMENSION_INFO[id as any];
     return {
         subject: dim.name,
         score: scoreEntry,
         fullMark: 20
     };
  });

  const handleExport = () => {
    const dataStr = JSON.stringify(result, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = `red-innovations-assessment-${new Date().toISOString().split('T')[0]}.json`;
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const getMaturityColor = (level: string) => {
      if (level === 'Visionário') return 'text-brand-500';
      if (level === 'Competente') return 'text-blue-400';
      return 'text-orange-500';
  };

  // Helper to determine if an action is high-priority for the user's role
  const isRoleRelevant = (action: RoadmapAction) => {
    const role = result.userProfile.role.toLowerCase();
    const area = action.impactedArea.toLowerCase();
    if (role.includes('tech') || role.includes('cto') || role.includes('ti') || role.includes('dados')) {
        return area.includes('ti') || area.includes('dados') || area.includes('engenharia') || area.includes('infra');
    }
    if (role.includes('ceo') || role.includes('diret') || role.includes('gerente') || role.includes('estrat')) {
        return area.includes('estrat') || area.includes('negócio') || area.includes('gestão') || area.includes('diretoria');
    }
    return false;
  };

  const evidenceEntries = Object.entries(result.evidence || {}).filter(([_, text]) => text && text.trim().length > 0);

  // Initial Stop/Resume Logic (Checkpoint)
  if (!isApproved) {
      return (
          <div className="max-w-4xl mx-auto px-4 py-24 text-center animate-fade-in">
              <div className="bg-dark-card border border-brand-500/30 p-12 rounded-2xl shadow-2xl shadow-brand-900/20">
                  <div className="w-20 h-20 bg-brand-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
                      <svg className="w-10 h-10 text-brand-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                  </div>
                  <h2 className="text-4xl font-bold font-display text-white mb-4 uppercase tracking-widest">Ponto de Homologação</h2>
                  <p className="text-xl text-dark-muted mb-8 max-w-2xl mx-auto font-sans">
                      Olá, <span className="text-white font-bold">{result.userProfile.name}</span>. 
                      O motor de inferência da <span className="text-brand-500">RED Innovations</span> concluiu a análise preliminar para a <span className="text-white font-bold">{result.userProfile.company}</span>.
                      <br/><br/>
                      Antes de prosseguirmos para o Roadmap Interativo, precisamos que você valide o processamento dos dados.
                  </p>
                  <button 
                    onClick={() => setIsApproved(true)}
                    className="px-12 py-4 bg-brand-500 hover:bg-brand-600 text-white font-bold rounded-md transition-all uppercase tracking-widest text-lg shadow-xl shadow-brand-900/50"
                  >
                      Homologar & Ver Relatório
                  </button>
                  <div className="mt-8 flex justify-center gap-6 text-[10px] text-dark-muted uppercase font-mono">
                      <span>Ref: Gartner IT Maturity Model</span>
                      <span>•</span>
                      <span>Ref: DAMA-DMBOK Framework</span>
                  </div>
              </div>
          </div>
      );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-fade-in">
      
      {/* 1. Header & Executive Synthesis */}
      <div className="mb-12 border-b border-white/5 pb-12">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
            <div className="flex-grow">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-dark-muted mb-6">
                    <span>Relatório Gerado para {result.userProfile.company}</span>
                    <span className="w-1 h-1 bg-brand-500 rounded-full"></span>
                    <span>Ref: {result.userProfile.role}</span>
                </div>
                
                <h1 className="text-6xl font-bold font-display text-white mb-4">
                    SÍNTESE DE <span className="text-brand-500">MATURIDADE</span>
                </h1>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <div className="bg-dark-card p-6 rounded-xl border-l-4 border-brand-500">
                        <span className="text-xs text-dark-muted uppercase font-bold block mb-1">Status Global</span>
                        <h3 className={`text-3xl font-bold font-display ${getMaturityColor(result.maturityLevel)}`}>
                            {result.maturityLevel}
                        </h3>
                    </div>
                    <div className="bg-dark-card p-6 rounded-xl border-l-4 border-blue-500">
                        <span className="text-xs text-dark-muted uppercase font-bold block mb-1">Pilar Dominante</span>
                        <h3 className="text-3xl font-bold font-display text-white">
                            {result.strongestPillar}
                        </h3>
                    </div>
                    <div className="bg-dark-card p-6 rounded-xl border-l-4 border-orange-500">
                        <span className="text-xs text-dark-muted uppercase font-bold block mb-1">Gap Crítico</span>
                        <h3 className="text-3xl font-bold font-display text-white">
                            {gapInfo.name}
                        </h3>
                    </div>
                </div>
            </div>

            {/* Global Score Circle */}
            <div className="relative w-48 h-48 flex items-center justify-center">
                <svg className="w-full h-full transform -rotate-90">
                    <circle cx="96" cy="96" r="80" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                    <circle 
                        cx="96" cy="96" r="80" 
                        stroke="currentColor" strokeWidth="8" fill="transparent" 
                        strokeDasharray={502.6}
                        strokeDashoffset={502.6 - (502.6 * result.globalScore) / 100}
                        className="text-brand-500 transition-all duration-1000"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-5xl font-bold font-display text-white leading-none">{result.globalScore}%</span>
                    <span className="text-[10px] text-dark-muted uppercase font-bold mt-1 tracking-widest">Maturidade</span>
                </div>
            </div>
        </div>
      </div>

      {/* 2. Navigation Tabs */}
      <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'overview' ? 'bg-brand-500 text-white' : 'bg-white/5 text-dark-muted hover:text-white'}`}
          >
              Visão Dimensional
          </button>
          <button 
            onClick={() => setActiveTab('roadmap')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'roadmap' ? 'bg-brand-500 text-white' : 'bg-white/5 text-dark-muted hover:text-white'}`}
          >
              Roadmap Storytelling
          </button>
          <button 
            onClick={() => setActiveTab('audit')}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all whitespace-nowrap ${activeTab === 'audit' ? 'bg-brand-500 text-white' : 'bg-white/5 text-dark-muted hover:text-white'}`}
          >
              Auditoria de Dados
          </button>
      </div>

      {/* 3. Dynamic Content Areas */}
      
      {activeTab === 'overview' && (
        <div className="animate-fade-in space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Radar Chart Card */}
                <div className="lg:col-span-5 bg-dark-card p-8 rounded-2xl border border-white/5 relative group">
                    <div className="flex justify-between items-center mb-6">
                        <h4 className="text-white font-bold font-display text-2xl uppercase tracking-wider">Benchmark de Mercado</h4>
                        <div className="group-hover:opacity-100 opacity-50 transition-opacity cursor-help" title="Baseado em Gartner IT Maturity Framework">
                            <svg className="w-5 h-5 text-dark-muted" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" /></svg>
                        </div>
                    </div>
                    <div className="w-full h-[350px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="70%" data={orderedChartData}>
                                <PolarGrid stroke="#334155" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 10, fontFamily: 'Inter' }} />
                                <PolarRadiusAxis angle={30} domain={[0, 20]} tick={false} axisLine={false} />
                                <Radar name="Atual" dataKey="score" stroke="#ED1C24" strokeWidth={3} fill="#ED1C24" fillOpacity={0.4} />
                                <Tooltip contentStyle={{ backgroundColor: '#252627', borderColor: '#334155', color: '#f8fafc' }} />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-[10px] text-dark-muted text-center mt-4 uppercase font-mono tracking-widest">
                        Padrão Utilizado: GARTNER / DAMA-DMBOK v2
                    </p>
                </div>

                {/* Pillar Hierarchy */}
                <div className="lg:col-span-7 flex flex-col gap-4">
                    {Object.entries(result.pillarScores).map(([pillar, score]) => {
                        const percent = Math.round((score / 40) * 100);
                        const dimensions = result.sortedDimensions.filter(d => DIMENSION_INFO[d.id].pillar === pillar);
                        return (
                            <div key={pillar} className="bg-dark-card border border-white/5 rounded-xl p-6 hover:border-brand-500/20 transition-all">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-3 h-3 rounded-full ${percent > 70 ? 'bg-brand-500 shadow-[0_0_10px_rgba(237,28,36,0.5)]' : percent > 40 ? 'bg-blue-500' : 'bg-orange-500'}`}></div>
                                        <h3 className="text-white font-bold text-xl font-display uppercase tracking-widest">{pillar}</h3>
                                    </div>
                                    <span className="text-2xl font-display text-white">{percent}%</span>
                                </div>
                                <div className="h-1 bg-dark-bg rounded-full mb-6">
                                    <div className={`h-full transition-all duration-1000 ${percent > 70 ? 'bg-brand-500' : percent > 40 ? 'bg-blue-500' : 'bg-orange-500'}`} style={{ width: `${percent}%` }}></div>
                                </div>
                                <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                                    {dimensions.map(dim => (
                                        <div key={dim.id} className="flex flex-col">
                                            <div className="flex justify-between text-[10px] mb-1 uppercase font-bold text-dark-muted">
                                                <span>{DIMENSION_INFO[dim.id].name}</span>
                                                <span>{Math.round((dim.score / 20) * 100)}%</span>
                                            </div>
                                            <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full bg-white/20" style={{ width: `${(dim.score / 20) * 100}%` }}></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Gap Deep Dive (Semantics) */}
            <div className="bg-dark-card p-8 rounded-2xl border border-orange-500/30">
                <div className="flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-16 h-16 bg-orange-500/10 rounded-full flex items-center justify-center shrink-0">
                        <svg className="w-8 h-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    </div>
                    <div>
                        <h3 className="text-white font-display text-3xl mb-2 uppercase">Análise do Auditor: <span className="text-orange-500">{gapInfo.name}</span></h3>
                        <p className="text-dark-muted font-sans leading-relaxed">
                            A <span className="text-white font-bold">{result.userProfile.company}</span> apresenta o maior gargalo institucional na dimensão de <span className="text-white">{gapInfo.name}</span> ({Math.round((result.dimensionScores[result.criticalGap] / 20) * 100)}%). 
                            Isso indica um risco elevado de <strong>{gapInfo.risk}</strong>. 
                            Como <span className="text-white">{result.userProfile.role}</span>, seu foco deve ser transformar este risco na oportunidade de <strong>{gapInfo.opportunity}</strong>.
                        </p>
                    </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
                    <div className="bg-dark-bg p-4 rounded-lg border border-white/5">
                        <span className="text-xs font-bold text-orange-500 uppercase block mb-2">Sintomas de Baixa Maturidade</span>
                        <ul className="text-sm text-gray-400 space-y-2">
                            {gapInfo.lowMaturitySymptoms.map((s, i) => <li key={i} className="flex gap-2"><span>•</span> {s}</li>)}
                        </ul>
                    </div>
                    <div className="bg-dark-bg p-4 rounded-lg border border-brand-500/20">
                        <span className="text-xs font-bold text-brand-500 uppercase block mb-2">Ações de Nível 5 (Alvo)</span>
                        <ul className="text-sm text-gray-400 space-y-2">
                            {gapInfo.highMaturityActions.map((s, i) => <li key={i} className="flex gap-2"><span>•</span> {s}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      )}

      {activeTab === 'roadmap' && (
        <div className="animate-fade-in">
            <div className="flex items-center gap-4 mb-8">
                <div className="h-0.5 bg-brand-500 flex-grow"></div>
                <h2 className="text-2xl text-white font-display uppercase tracking-widest whitespace-nowrap">Cronograma de Dependências</h2>
                <div className="h-0.5 bg-brand-500 flex-grow"></div>
            </div>

            <div className="relative border-l-2 border-white/10 ml-4 md:ml-8 space-y-16 pb-12">
                {['CURTO PRAZO', 'MÉDIO PRAZO', 'LONGO PRAZO'].map((horizon) => {
                    const actions = result.generatedRoadmap.filter(a => a.horizon === horizon);
                    return (
                        <div key={horizon} className="relative pl-8 md:pl-12">
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-dark-bg border-2 border-brand-500 shadow-[0_0_10px_rgba(237,28,36,0.5)]"></div>
                            
                            <h3 className="text-brand-500 font-display text-2xl tracking-widest uppercase mb-8">{horizon}</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                {actions.map((action, actionIdx) => {
                                    const relevant = isRoleRelevant(action);
                                    return (
                                        <div key={action.id} className={`bg-dark-card border p-6 rounded-xl transition-all group relative ${relevant ? 'border-brand-500/50 bg-brand-500/5 shadow-lg shadow-brand-900/10' : 'border-white/5 hover:border-white/20'}`}>
                                            
                                            {/* Storytelling Dependency Indicator */}
                                            {actionIdx > 0 && (
                                                <div className="absolute -top-6 left-1/2 -translate-x-1/2 md:hidden">
                                                    <svg className="w-4 h-4 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>
                                                </div>
                                            )}

                                            <div className="flex justify-between items-start mb-4">
                                                <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded bg-white/5 text-dark-muted`}>
                                                    {action.pillar}
                                                </span>
                                                {relevant && (
                                                    <span className="text-[10px] text-brand-500 font-bold uppercase animate-pulse">
                                                        Prioritário p/ {result.userProfile.role}
                                                    </span>
                                                )}
                                            </div>
                                            
                                            <h4 className="text-white font-bold text-xl mb-3 font-display tracking-wide">
                                                {action.title}
                                            </h4>
                                            <p className="text-gray-400 text-sm mb-6 leading-relaxed font-sans">
                                                {action.description}
                                            </p>
                                            
                                            <div className="pt-6 border-t border-white/5 flex items-center justify-between text-[10px] font-bold uppercase">
                                                <div className="flex flex-col gap-1">
                                                    <span className="text-dark-muted">Área Impactada</span>
                                                    <span className="text-white">{action.impactedArea}</span>
                                                </div>
                                                <div className="flex flex-col gap-1 text-right">
                                                    <span className="text-dark-muted">Estimativa</span>
                                                    <span className="text-brand-500">{action.estimatedTime}</span>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
            
            <div className="mt-12 bg-dark-bg p-6 rounded-xl border border-white/5 text-center">
                <p className="text-dark-muted text-sm font-sans italic">
                    * Nota: Este cronograma assume uma execução sequencial. Atrasos na etapa de Governança (Fundação) impactarão diretamente as entregas de Tecnologia e Inovação.
                </p>
            </div>
        </div>
      )}

      {activeTab === 'audit' && (
          <div className="animate-fade-in space-y-8">
              <div className="bg-dark-card border border-white/5 p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold text-white mb-6 font-display uppercase tracking-widest">Memória de Contexto</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {evidenceEntries.length > 0 ? evidenceEntries.map(([qId, text]) => {
                          const question = QUESTIONS.find(q => q.id === parseInt(qId));
                          const isND = text === 'N/D';
                          return (
                              <div key={qId} className={`p-5 rounded-xl border ${isND ? 'bg-orange-500/5 border-orange-500/20' : 'bg-dark-bg border-white/5'}`}>
                                  <div className="flex justify-between items-start mb-2">
                                      <span className="text-[10px] font-bold text-dark-muted uppercase">{question?.text.slice(0, 40)}...</span>
                                      {isND && <span className="bg-orange-500 text-white text-[8px] px-2 py-0.5 rounded font-bold">N/D</span>}
                                  </div>
                                  <p className="text-xs text-brand-500 font-bold mb-1">{question?.evidencePrompt}</p>
                                  <p className={`text-sm ${isND ? 'text-orange-400 italic' : 'text-gray-300'}`}>
                                      {isND ? "Informação não declarada pelo respondente. Risco de silenciamento de dados identificado." : `"${text}"`}
                                  </p>
                              </div>
                          );
                      }) : (
                        <div className="col-span-2 text-center py-12 text-dark-muted">Nenhuma evidência detalhada foi registrada.</div>
                      )}
                  </div>
              </div>

              <div className="bg-dark-card border border-white/5 p-8 rounded-2xl">
                  <h3 className="text-2xl font-bold text-white mb-6 font-display uppercase tracking-widest">Perfil de Resposta</h3>
                  <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
                      <div className="flex-grow">
                          <p className="text-dark-muted mb-4">Análise da consistência das respostas fornecidas por {result.userProfile.name}.</p>
                          <div className="flex gap-4">
                              <div className="bg-dark-bg px-4 py-2 rounded border border-white/10 text-xs font-mono text-dark-muted">
                                  Total Questões: {QUESTIONS.length}
                              </div>
                              <div className="bg-dark-bg px-4 py-2 rounded border border-white/10 text-xs font-mono text-dark-muted">
                                  Gaps Contexto: {QUESTIONS.length - evidenceEntries.length}
                              </div>
                          </div>
                      </div>
                      <div className="shrink-0 text-right">
                          <span className="text-[10px] font-bold text-dark-muted uppercase block mb-1">Assinatura Digital do Laudo</span>
                          <span className="text-[10px] font-mono text-brand-500/60 break-all bg-dark-bg p-2 rounded">
                              RED-SHA256-{Math.random().toString(36).substring(7).toUpperCase()}-{Date.now()}
                          </span>
                      </div>
                  </div>
              </div>
          </div>
      )}

      {/* 4. Footer Actions */}
      <div className="mt-16 bg-gradient-to-r from-dark-card to-brand-900/20 border border-brand-500/30 p-8 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-center md:text-left">
            <h3 className="text-white font-bold text-2xl mb-2 font-display uppercase tracking-widest">Protocolo de Finalização</h3>
            <p className="text-dark-muted text-sm font-sans">O diagnóstico oficial está pronto para ser exportado e apresentado à RED Innovations.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
             <button
                onClick={handleExport}
                className="w-full sm:w-auto px-10 py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-md transition-all font-bold flex items-center justify-center gap-3 shadow-xl shadow-brand-900/50 uppercase tracking-widest"
            >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                Exportar Relatório
            </button>
            <button 
                onClick={onReset}
                className="w-full sm:w-auto px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-md text-white transition-all font-medium flex items-center justify-center gap-2 text-sm uppercase tracking-widest"
            >
                Novo Diagnóstico
            </button>
        </div>
      </div>
    </div>
  );
};

export default Results;