import React, { useState, useEffect } from 'react';
import Intro from './components/Intro';
import Quiz from './components/Quiz';
import Results from './components/Results';
import { QUESTIONS, DIMENSION_INFO } from './data';
import { CalculatedResult, DimensionId, MaturityPillar, PillarScoreMap, ScoreMap, QuizProgress, UserProfile, RoadmapAction } from './types';

type ViewState = 'intro' | 'quiz' | 'results';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('intro');
  const [result, setResult] = useState<CalculatedResult | null>(null);
  const [hasSavedResult, setHasSavedResult] = useState(false);
  const [savedProgress, setSavedProgress] = useState<QuizProgress | null>(null);
  
  // User Profile State
  const [userProfile, setUserProfile] = useState<UserProfile>({
      name: '', email: '', company: '', role: ''
  });

  useEffect(() => {
    // 1. Check if there is a completed result
    const savedResult = localStorage.getItem('red_corp_last_result');
    if (savedResult) {
      setHasSavedResult(true);
    }

    // 2. Check if there is a session in progress
    const inProgress = localStorage.getItem('red_corp_progress');
    if (inProgress) {
        try {
            const parsed = JSON.parse(inProgress);
            setSavedProgress(parsed);
            if (parsed.userProfile) {
                setUserProfile(parsed.userProfile);
            }
        } catch (e) {
            console.error("Failed to parse progress", e);
            localStorage.removeItem('red_corp_progress');
        }
    }
  }, [result]);

  const loadLastResult = () => {
    try {
      const saved = localStorage.getItem('red_corp_last_result');
      if (saved) {
        setResult(JSON.parse(saved));
        setView('results');
      }
    } catch (e) {
      console.error("Failed to load result", e);
    }
  };

  const handleResume = () => {
      if (savedProgress) {
          setView('quiz');
      }
  };

  const importResult = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const json = JSON.parse(e.target?.result as string);
        if (json.globalScore && json.dimensionScores) {
            setResult(json);
            setView('results');
            
            localStorage.setItem('red_corp_last_result', JSON.stringify(json));
            setHasSavedResult(true);
        } else {
            alert("O arquivo não parece ser um diagnóstico válido da RED Innovations.");
        }
      } catch (err) {
        alert("Erro ao ler o arquivo. Verifique se é um JSON válido.");
      }
    };
    reader.readAsText(file);
  };

  const calculateResults = (answers: Record<number, number>, evidence: Record<number, string>) => {
    // 1. Initialize scores for dimensions
    const rawDimensionScores: ScoreMap = { 1:0, 2:0, 3:0, 4:0, 5:0, 6:0, 7:0, 8:0 };
    
    // 2. Sum up scores
    Object.entries(answers).forEach(([questionId, score]) => {
      const q = QUESTIONS.find(q => q.id === parseInt(questionId));
      if (q) {
        rawDimensionScores[q.targetDimension] += score;
      }
    });

    // 3. Calculate Pillar Scores
    const pillarScores: PillarScoreMap = { 'GOVERNANÇA': 0, 'PESSOAS': 0, 'TECNOLOGIA': 0, 'NEGÓCIOS': 0 };
    
    Object.entries(rawDimensionScores).forEach(([dimId, score]) => {
        const dId = parseInt(dimId) as DimensionId;
        const info = DIMENSION_INFO[dId];
        if (info) {
            pillarScores[info.pillar] += score;
        }
    });

    // 4. Global Score & Levels
    const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
    const maxPossible = QUESTIONS.length * 5;
    const globalPercentage = Math.round((totalScore / maxPossible) * 100);

    let maturityLevel: 'Tático' | 'Competente' | 'Visionário' = 'Tático';
    if (globalPercentage > 60) maturityLevel = 'Visionário';
    else if (globalPercentage > 40) maturityLevel = 'Competente';

    // 5. Sort Dimensions
    const sortedDimensions = Object.entries(rawDimensionScores)
        .map(([id, score]) => ({ id: parseInt(id) as DimensionId, score }))
        .sort((a, b) => b.score - a.score);

    const criticalGap = sortedDimensions[sortedDimensions.length - 1].id;

    // 6. Find Strongest Pillar
    let strongestPillar: MaturityPillar = 'GOVERNANÇA';
    let maxPillarScore = -1;
    Object.entries(pillarScores).forEach(([pillar, score]) => {
        if (score > maxPillarScore) {
            maxPillarScore = score;
            strongestPillar = pillar as MaturityPillar;
        }
    });

    // 7. Generate Executive Roadmap (Logic Engine)
    // Rule: Identify dimensions with low score (< 12 out of 20, i.e., < 60%)
    // Sort logic: Governance -> People -> Tech -> Business (Dependency Chain)
    const pillarPriority = { 'GOVERNANÇA': 1, 'PESSOAS': 2, 'TECNOLOGIA': 3, 'NEGÓCIOS': 4 };
    const horizonPriority = { 'CURTO PRAZO': 1, 'MÉDIO PRAZO': 2, 'LONGO PRAZO': 3 };

    let generatedRoadmap: RoadmapAction[] = [];
    
    // Collect actions from weak dimensions
    sortedDimensions.forEach(({ id, score }) => {
        // If score is less than 70% of max (20), consider it an opportunity area
        if (score < 14) { 
            const dimActions = DIMENSION_INFO[id].suggestedActions;
            generatedRoadmap.push(...dimActions);
        }
    });

    // Fallback: If company is very good, pick actions from the lowest 2 dimensions anyway
    if (generatedRoadmap.length === 0) {
        const weakestId1 = sortedDimensions[sortedDimensions.length - 1].id;
        const weakestId2 = sortedDimensions[sortedDimensions.length - 2].id;
        generatedRoadmap.push(...DIMENSION_INFO[weakestId1].suggestedActions);
        generatedRoadmap.push(...DIMENSION_INFO[weakestId2].suggestedActions);
    }

    // Deduplicate and Sort
    // We only want unique IDs
    generatedRoadmap = generatedRoadmap.filter((action, index, self) => 
        index === self.findIndex((t) => (t.id === action.id))
    );

    generatedRoadmap.sort((a, b) => {
        // 1. Sort by Horizon (Short first)
        if (horizonPriority[a.horizon] !== horizonPriority[b.horizon]) {
            return horizonPriority[a.horizon] - horizonPriority[b.horizon];
        }
        // 2. Sort by Pillar Priority (Gov first)
        return pillarPriority[a.pillar] - pillarPriority[b.pillar];
    });

    const calcResult: CalculatedResult = {
      userProfile,
      globalScore: globalPercentage,
      maturityLevel,
      dimensionScores: rawDimensionScores,
      pillarScores,
      sortedDimensions,
      criticalGap,
      strongestPillar,
      answers,
      evidence,
      generatedRoadmap // The new dynamic roadmap
    };

    setResult(calcResult);
    localStorage.removeItem('red_corp_progress');
    setSavedProgress(null);
    setView('results');
    localStorage.setItem('red_corp_last_result', JSON.stringify(calcResult));
  };

  return (
    <div className="min-h-screen bg-dark-bg text-dark-text font-sans selection:bg-brand-500 selection:text-white flex flex-col">
      {/* Header / Nav */}
      <nav className="border-b border-white/5 p-4 flex justify-between items-center sticky top-0 bg-dark-bg/80 backdrop-blur-md z-50">
        <div className="font-bold text-xl tracking-tight flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-teal-700 flex items-center justify-center text-white font-sans font-bold shadow-lg shadow-brand-500/20">
            R
          </div>
          <span>RED<span className="text-brand-500">INNOVATIONS</span></span>
        </div>
        <div className="text-xs text-dark-muted font-mono bg-white/5 px-3 py-1 rounded-full border border-white/10">
          Maturity Engine v3.1 (Executive)
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto py-8 flex-grow">
        {view === 'intro' && (
          <Intro 
            onStart={(profile) => {
                setUserProfile(profile);
                setSavedProgress(null);
                localStorage.removeItem('red_corp_progress');
                setView('quiz');
            }}
            onResume={handleResume}
            hasProgress={!!savedProgress}
            onLoadLast={hasSavedResult ? loadLastResult : undefined}
            onImport={importResult}
          />
        )}
        
        {view === 'quiz' && (
          <Quiz 
            questions={QUESTIONS} 
            onComplete={calculateResults}
            savedProgress={savedProgress}
          />
        )}

        {view === 'results' && result && (
          <Results 
            result={result} 
            onReset={() => {
              setResult(null);
              const inProgress = localStorage.getItem('red_corp_progress');
              if (inProgress) setSavedProgress(JSON.parse(inProgress));
              else setSavedProgress(null);
              setView('intro');
            }} 
          />
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/5 py-6 px-4 bg-dark-card/30">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <p className="text-dark-muted text-sm font-medium">
            © 2026 RED Innovations. | Asset Intelligence by: indygo-lab.com
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;