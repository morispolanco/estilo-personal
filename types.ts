export interface LexicalAnalysis {
  richness: number;
  description: string;
}

export interface SyntacticAnalysis {
  avgSentenceLength: number;
  complexity: number;
  voiceUsage: {
    active: number;
    passive: number;
  };
}

export interface PunctuationAnalysis {
  comma: number;
  period: number;
  colon: number;
  semicolon: number;
  emDash: number;
}

export interface PsychologicalProfile {
  sentiment: string;
  formality: string;
  tone: string[];
}

export interface DetailedAnalysis {
  lexicalAnalysis: LexicalAnalysis;
  syntacticAnalysis: SyntacticAnalysis;
  punctuationAnalysis: PunctuationAnalysis;
  psychologicalProfile: PsychologicalProfile;
}

export interface AnalysisReport {
  summary: string;
  keyTraits: string[];
  detailedAnalysis: DetailedAnalysis;
}

export enum LoadingState {
  IDLE,
  ANALYZING,
  CREATING_STYLE,
  ADAPTING,
}

export interface AdData {
    imageUrl: string;
    link: string;
    text: string;
}
