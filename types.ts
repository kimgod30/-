
export interface Algorithm {
  name: string;
  difficulty: string;
  description: string;
  types: string[];
  howItWorks: string[];
  pros: string[];
  cons: string[];
  useCases: string[];
  whenToUse: string[];
  generation: string;
  paradigm: string;
  keyConcept: string;
  studyResources: string[];
}

export interface Algorithms {
  [key: string]: Algorithm;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: string;
  timeline: string;
  impact: string;
  domains: string[];
}

export interface ProjectsByAlgorithm {
  [key: string]: Project[];
}

export interface DataDetail {
  name: string;
  format: string;
  example: string;
  minSize?: string;
  benefit?: string;
}

export interface DataRequirement {
  essential: DataDetail[];
  optional: DataDetail[];
  preparation: string[];
}

export interface DataRequirements {
  [key: string]: DataRequirement;
}

export interface RecommendedLibrary {
  name: string;
  description: string;
  url: string;
}

export interface EvaluationMetric {
  name: string;
  description: string;
  idealValue: '높을수록 좋음' | '낮을수록 좋음';
}

export interface ImplementationGuide {
  recommendedLibraries: RecommendedLibrary[];
  prototypingSteps: string[];
  evaluationMetrics: EvaluationMetric[];
}

export interface ImplementationGuides {
  [key:string]: ImplementationGuide;
}
