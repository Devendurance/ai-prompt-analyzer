export interface EvaluationCriteria {
  clarity: number;
  specificity: number;
  structure: number;
  context: number;
  actionability: number;
}

export interface EvaluationResult {
  score: number;
  criteria: EvaluationCriteria;
  feedback: string[];
  improvedPrompt: string;
  level: SkillLevel;
}

export type SkillLevel = 'Novice' | 'Apprentice' | 'Practitioner' | 'Expert' | 'Master';

export interface Challenge {
  id: string;
  title: string;
  description: string;
  targetSkill: keyof EvaluationCriteria;
  difficulty: SkillLevel;
  examplePrompt: string;
  targetScore: number;
}

export interface UserProgress {
  totalPrompts: number;
  averageScore: number;
  level: SkillLevel;
  completedChallenges: string[];
  bestScore: number;
}
