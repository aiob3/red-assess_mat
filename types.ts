
export type MaturityPillar = 'GOVERNANÇA' | 'PESSOAS' | 'TECNOLOGIA' | 'NEGÓCIOS';

// IDs from 1 to 8 representing the 8 dimensions defined in the PRD
export type DimensionId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;

export type Horizon = 'CURTO PRAZO' | 'MÉDIO PRAZO' | 'LONGO PRAZO';

export interface UserProfile {
  name: string;
  email: string;
  company: string;
  role: string;
}

export interface Question {
  id: number;
  text: string;
  targetDimension: DimensionId;
  evidencePrompt?: string; 
  evidencePlaceholder?: string; 
}

export interface RoadmapAction {
  id: string;
  title: string;
  description: string;
  horizon: Horizon;
  estimatedTime: string; // Ex: "2 semanas", "3 meses"
  impactedArea: string; // Ex: "TI", "Negócios", "RH"
  pillar: MaturityPillar;
}

export interface DimensionInfo {
  id: DimensionId;
  pillar: MaturityPillar;
  name: string;
  focus: string; 
  risk: string; 
  opportunity: string; 
  description: string;
  lowMaturitySymptoms: string[]; 
  highMaturityActions: string[]; 
  suggestedActions: RoadmapAction[]; // Changed from RoadmapSuggestions to Array of Actions
}

export interface ScoreMap {
  [key: number]: number; 
}

export interface PillarScoreMap {
  [key: string]: number; 
}

export interface CalculatedResult {
  userProfile: UserProfile; 
  globalScore: number;
  // Adjusted maturity levels to align with the strings actually used in App.tsx logic and Results.tsx rendering
  maturityLevel: 'Tático' | 'Competente' | 'Visionário';
  dimensionScores: ScoreMap;
  pillarScores: PillarScoreMap;
  sortedDimensions: { id: DimensionId; score: number }[];
  criticalGap: DimensionId; 
  strongestPillar: MaturityPillar;
  answers: Record<number, number>;
  evidence: Record<number, string>;
  
  // New Generated Roadmap
  generatedRoadmap: RoadmapAction[];
  executiveComments?: string;
}

export interface QuizProgress {
  userProfile?: UserProfile;
  answers: Record<number, number>;
  evidence: Record<number, string>;
  currentChunkIndex: number;
  shuffledQuestionIds: number[]; 
  timestamp: number;
}
