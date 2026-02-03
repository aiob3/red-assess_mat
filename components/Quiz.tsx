import React, { useState, useEffect, useCallback } from 'react';
import { Question, QuizProgress } from '../types';

interface QuizProps {
  questions: Question[];
  onComplete: (answers: Record<number, number>, evidence: Record<number, string>) => void;
  savedProgress?: QuizProgress | null;
}

// Utility to shuffle array
function shuffleArray<T>(array: readonly T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

const Quiz = ({ questions, onComplete, savedProgress }: QuizProps) => {
  // We use chunks of 2 for the split view
  const [shuffledChunks, setShuffledChunks] = useState<Question[][]>([]);
  const [currentChunkIndex, setCurrentChunkIndex] = useState(0);
  
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [evidence, setEvidence] = useState<Record<number, string>>({});
  
  // UX States
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [shakingFieldId, setShakingFieldId] = useState<number | null>(null);
  const [warnedQuestionId, setWarnedQuestionId] = useState<number | null>(null);

  // Initialize State (Shuffling or Restoring)
  useEffect(() => {
    if (savedProgress) {
        // Restore from saved progress
        const orderedQuestions = savedProgress.shuffledQuestionIds
            .map(id => questions.find(q => q.id === id))
            .filter((q): q is Question => !!q);
        
        const chunks: Question[][] = [];
        for (let i = 0; i < orderedQuestions.length; i += 2) {
            chunks.push(orderedQuestions.slice(i, i + 2));
        }
        
        setShuffledChunks(chunks);
        setAnswers(savedProgress.answers);
        setEvidence(savedProgress.evidence);
        setCurrentChunkIndex(savedProgress.currentChunkIndex);
    } else {
        // New Game - Randomize
        const randomized = shuffleArray(questions);
        const chunks: Question[][] = [];
        for (let i = 0; i < randomized.length; i += 2) {
          chunks.push(randomized.slice(i, i + 2));
        }
        setShuffledChunks(chunks);
    }
  }, [questions, savedProgress]);

  // PROGRESS SAVER: Save to localStorage whenever critical state changes
  useEffect(() => {
    if (shuffledChunks.length > 0) {
        const flattenedIds = shuffledChunks.flat().map(q => q.id);
        const progress: QuizProgress = {
            answers,
            evidence,
            currentChunkIndex,
            shuffledQuestionIds: flattenedIds,
            timestamp: Date.now()
        };
        localStorage.setItem('red_corp_progress', JSON.stringify(progress));
    }
  }, [answers, evidence, currentChunkIndex, shuffledChunks]);

  // Total individual questions processed so far
  const totalQuestions = questions.length;
  const questionsAnsweredCount = Object.keys(answers).length;
  const progress = (questionsAnsweredCount / totalQuestions) * 100;

  const currentQuestions = shuffledChunks[currentChunkIndex] || [];

  const handleAnswer = (questionId: number, score: number, questionHasPrompt: boolean) => {
    // Validation: Check if evidence is missing for this specific question
    const currentEvidenceText = evidence[questionId];
    // Check if it's empty AND not marked as N/D (which we will store as "N/D")
    const isEmptyContext = questionHasPrompt && (!currentEvidenceText || currentEvidenceText.trim() === '');

    if (isEmptyContext) {
        // Soft Block Logic:
        // If we haven't warned the user about this specific question yet, stop them once.
        if (warnedQuestionId !== questionId) {
            setWarnedQuestionId(questionId);
            setShakingFieldId(questionId);
            
            // Remove shake class after animation completes to allow re-triggering visual effect
            setTimeout(() => setShakingFieldId(null), 500);
            
            // STOP execution here. User must click again to confirm.
            return; 
        }
        // If warnedQuestionId === questionId, it means they clicked AGAIN. 
        // We allow them to proceed (skip context).
    }

    // Clear warning state since we are proceeding
    setWarnedQuestionId(null);

    const newAnswers = { ...answers, [questionId]: score };
    setAnswers(newAnswers);
    checkAndAdvance(newAnswers, evidence);
  };

  const handleEvidenceChange = (questionId: number, text: string) => {
      const newEvidence = { ...evidence, [questionId]: text };
      setEvidence(newEvidence);
      
      // If user starts typing, reset the warning block
      if (warnedQuestionId === questionId) {
          setWarnedQuestionId(null);
      }
  };

  const toggleND = (questionId: number) => {
      const current = evidence[questionId];
      if (current === 'N/D') {
          // Untoggle: Clear it so user can type
          handleEvidenceChange(questionId, '');
          // Allow user to select score again (remove answer if any, or keep it? Better to keep it but user can change)
      } else {
          // Toggle On: Set to N/D
          handleEvidenceChange(questionId, 'N/D');
          // INFERENCE RULE: If you don't know the context, you likely have low maturity in this area.
          // Auto-select "Discordo" (1) and maybe inform user?
          // We will update the answer to 1 automatically.
          const newAnswers = { ...answers, [questionId]: 1 };
          setAnswers(newAnswers);
          
          // Clear warning if it existed
          setWarnedQuestionId(null);
          
          // We do NOT auto-advance here, let the user see what happened.
      }
  };

  const handlePrevious = () => {
      if (currentChunkIndex > 0 && !isTransitioning) {
        setIsTransitioning(true);
        setTimeout(() => {
            setCurrentChunkIndex(prev => prev - 1);
            setIsTransitioning(false);
            // Reset UX states
            setWarnedQuestionId(null);
            setShakingFieldId(null);
        }, 300); // Faster transition for back
      }
  };

  const checkAndAdvance = (currentAnswers: Record<number, number>, currentEvidence: Record<number, string>) => {
    // Check if both questions in the current chunk are answered (have a score)
    const currentChunkIds = currentQuestions.map(q => q.id);
    const allChunkAnswered = currentChunkIds.every(id => currentAnswers[id] !== undefined);

    if (allChunkAnswered) {
      setIsTransitioning(true);
      setTimeout(() => {
        if (currentChunkIndex < shuffledChunks.length - 1) {
          setCurrentChunkIndex(prev => prev + 1);
          setIsTransitioning(false);
          // Reset interaction states for new page
          setShakingFieldId(null);
          setWarnedQuestionId(null);
        } else {
          // Finished: Clear progress and complete
          localStorage.removeItem('red_corp_progress');
          onComplete(currentAnswers, currentEvidence);
        }
      }, 500); // Wait a bit for user to see their selection
    }
  };

  // Adjusted options to fit Red/Black theme
  const options = [
    { label: "Discordo", score: 1, color: "bg-dark-muted/10 text-dark-muted border-dark-muted/20 hover:bg-dark-muted/20" },
    { label: "Neutro", score: 3, color: "bg-gray-800/50 text-gray-400 border-gray-700 hover:bg-gray-800" },
    { label: "Concordo", score: 5, color: "bg-brand-500/10 text-brand-500 border-brand-500/20 hover:bg-brand-500/20" },
  ];

  if (shuffledChunks.length === 0) return <div className="p-8 text-center text-white">Carregando...</div>;

  return (
    <div className="max-w-6xl mx-auto w-full px-4 min-h-[80vh] flex flex-col justify-center">
      
      {/* Progress Bar */}
      <div className="mb-8 sticky top-20 z-10 bg-dark-bg/90 backdrop-blur pb-4 pt-2">
        <div className="flex justify-between text-xs text-dark-muted mb-2 uppercase tracking-wider">
          <span>Progresso</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-dark-card rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-brand-700 to-brand-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Split View Container */}
      <div className={`
        grid grid-cols-1 md:grid-cols-2 gap-6
        transition-all duration-500 transform
        ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}
      `}>
        {currentQuestions.map((q, idx) => {
           const currentAnswer = answers[q.id];
           const currentEvidence = evidence[q.id] || '';
           const isND = currentEvidence === 'N/D';
           const isShaking = shakingFieldId === q.id;
           const isWarned = warnedQuestionId === q.id;
           
           return (
            <div key={q.id} className="bg-dark-card p-6 md:p-8 rounded-2xl border border-white/5 shadow-xl flex flex-col animate-fade-in-up relative" style={{ animationDelay: `${idx * 100}ms` }}>
              <div className="flex-grow mb-6">
                 <span className="text-xs text-dark-muted font-mono mb-2 block">
                    Indicador {Object.keys(answers).length < totalQuestions ? 'em avaliação' : 'Final'}
                 </span>
                 <h2 className="text-lg md:text-xl font-medium text-white leading-snug mb-4 font-display">
                  "{q.text}"
                </h2>
                
                {/* Contextual Inference Input (Dialog) */}
                {q.evidencePrompt && (
                    <div className={`mb-4 bg-dark-bg/50 p-4 rounded-lg border transition-all duration-300 ${isShaking ? 'border-orange-500 animate-shake' : 'border-white/5'}`}>
                        <div className="flex justify-between items-center mb-2">
                            <label className={`text-xs font-bold uppercase tracking-wide transition-colors ${isShaking ? 'text-orange-500' : 'text-brand-500'}`}>
                                Contexto de Calibragem
                            </label>
                            
                            {/* N/D Toggle Button */}
                            <button 
                                onClick={() => toggleND(q.id)}
                                className={`text-[10px] px-2 py-1 rounded border transition-colors ${isND ? 'bg-orange-500 text-white border-orange-500' : 'bg-transparent text-dark-muted border-white/20 hover:border-white/50'}`}
                            >
                                {isND ? 'N/D Selecionado' : 'Não se aplica / Desconheço'}
                            </button>
                        </div>
                        
                        <p className="text-sm text-gray-300 mb-2 font-sans">{q.evidencePrompt}</p>
                        
                        <input 
                            type="text"
                            value={isND ? '' : currentEvidence}
                            onChange={(e) => handleEvidenceChange(q.id, e.target.value)}
                            disabled={isND}
                            placeholder={isND ? "Opção N/D marcada (Score reduzido)" : q.evidencePlaceholder}
                            className={`w-full bg-dark-bg border rounded p-2 text-sm text-white placeholder-gray-600 outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed ${isShaking ? 'border-orange-500 ring-1 ring-orange-500' : 'border-white/10 focus:border-brand-500 focus:ring-1 focus:ring-brand-500'}`}
                        />
                        
                        {isWarned && !isND && (
                            <p className="text-xs text-orange-400 mt-2 font-bold animate-fade-in">
                                Este dado é importante. Preencha ou marque "N/D" acima. Clique na resposta novamente para forçar sem preencher.
                            </p>
                        )}
                        {isND && (
                            <p className="text-xs text-orange-400/80 mt-2 animate-fade-in italic">
                                * A ausência desta informação impacta negativamente o índice de governança.
                            </p>
                        )}
                    </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2">
                {options.map((option) => {
                  const isSelected = currentAnswer === option.score;
                  // If ND is selected, disable other options to enforce the '1' score logic
                  const isDisabled = isND && option.score !== 1;
                  
                  return (
                    <button
                      key={option.score}
                      onClick={() => !isDisabled && handleAnswer(q.id, option.score, !!q.evidencePrompt)}
                      disabled={isDisabled}
                      className={`
                        py-3 px-2 rounded-lg border text-center transition-all duration-200 text-sm font-medium
                        ${isSelected 
                          ? 'bg-brand-500 text-white border-brand-500 ring-2 ring-brand-500/50' 
                          : `${option.color} opacity-70 hover:opacity-100`
                        }
                        ${isDisabled ? 'opacity-20 cursor-not-allowed' : ''}
                      `}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>
           );
        })}
      </div>
      
      <div className="flex justify-between items-center mt-8 px-2">
        {currentChunkIndex > 0 ? (
            <button 
                onClick={handlePrevious}
                className="text-sm text-dark-muted hover:text-white flex items-center gap-2 transition-colors px-4 py-2 rounded-lg hover:bg-white/5"
            >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
                Voltar
            </button>
        ) : (
            <div></div> // Spacer
        )}
        <p className="text-center text-dark-muted text-sm opacity-60">
            Preencha os dados de contexto e selecione a pontuação.
        </p>
        <div className="w-[80px]"></div> {/* Spacer to balance center text */}
      </div>
    </div>
  );
};

export default Quiz;