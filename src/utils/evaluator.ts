import { EvaluationCriteria, EvaluationResult, SkillLevel } from '../types';

export function evaluatePrompt(prompt: string): EvaluationResult {
  const criteria: EvaluationCriteria = {
    clarity: evaluateClarity(prompt),
    specificity: evaluateSpecificity(prompt),
    structure: evaluateStructure(prompt),
    context: evaluateContext(prompt),
    actionability: evaluateActionability(prompt),
  };

  const score = Math.round(
    (criteria.clarity +
      criteria.specificity +
      criteria.structure +
      criteria.context +
      criteria.actionability) /
      5
  );

  const feedback = generateFeedback(prompt, criteria);
  const improvedPrompt = generateImprovedPrompt(prompt, criteria);
  const level = getSkillLevel(score);

  return {
    score,
    criteria,
    feedback,
    improvedPrompt,
    level,
  };
}

function evaluateClarity(prompt: string): number {
  let score = 50;

  // Check for clear intent
  const intentWords = ['create', 'generate', 'write', 'design', 'build', 'explain', 'analyze', 'summarize'];
  if (intentWords.some(word => prompt.toLowerCase().includes(word))) score += 15;

  // Check for ambiguous words
  const ambiguousWords = ['something', 'stuff', 'thing', 'maybe', 'kind of', 'sort of'];
  const ambiguousCount = ambiguousWords.filter(word => prompt.toLowerCase().includes(word)).length;
  score -= ambiguousCount * 10;

  // Check for question marks (good for clarity)
  if (prompt.includes('?')) score += 10;

  // Penalize very short prompts
  if (prompt.length < 20) score -= 20;

  return Math.max(0, Math.min(100, score));
}

function evaluateSpecificity(prompt: string): number {
  let score = 40;

  // Check for specific details (numbers, names, formats)
  const hasNumbers = /\d+/.test(prompt);
  if (hasNumbers) score += 15;

  // Check for format specifications
  const formatWords = ['format', 'style', 'tone', 'length', 'words', 'paragraphs', 'bullet points', 'list'];
  const formatCount = formatWords.filter(word => prompt.toLowerCase().includes(word)).length;
  score += formatCount * 10;

  // Check for examples
  if (prompt.toLowerCase().includes('example') || prompt.toLowerCase().includes('like')) score += 15;

  // Check for constraints
  const constraintWords = ['must', 'should', 'need', 'require', 'only', 'without'];
  const constraintCount = constraintWords.filter(word => prompt.toLowerCase().includes(word)).length;
  score += constraintCount * 8;

  // Reward longer, more detailed prompts
  if (prompt.length > 100) score += 10;
  if (prompt.length > 200) score += 10;

  return Math.max(0, Math.min(100, score));
}

function evaluateStructure(prompt: string): number {
  let score = 50;

  // Check for proper capitalization
  if (prompt[0] === prompt[0].toUpperCase()) score += 10;

  // Check for punctuation
  if (prompt.endsWith('.') || prompt.endsWith('?') || prompt.endsWith('!')) score += 10;

  // Check for multiple sentences (better structure)
  const sentences = prompt.split(/[.!?]+/).filter(s => s.trim().length > 0);
  if (sentences.length > 1) score += 15;
  if (sentences.length > 2) score += 10;

  // Check for sections or organization
  if (prompt.includes(':') || prompt.includes('-') || prompt.includes('•')) score += 15;

  return Math.max(0, Math.min(100, score));
}

function evaluateContext(prompt: string): number {
  let score = 45;

  // Check for audience specification
  const audienceWords = ['for', 'audience', 'readers', 'users', 'beginners', 'experts', 'professionals'];
  if (audienceWords.some(word => prompt.toLowerCase().includes(word))) score += 15;

  // Check for purpose/goal
  const purposeWords = ['to', 'in order to', 'so that', 'because', 'goal', 'purpose', 'objective'];
  if (purposeWords.some(word => prompt.toLowerCase().includes(word))) score += 15;

  // Check for background information
  const contextWords = ['background', 'context', 'currently', 'existing', 'previous'];
  if (contextWords.some(word => prompt.toLowerCase().includes(word))) score += 15;

  // Check for domain/topic clarity
  if (prompt.length > 50) score += 10;

  return Math.max(0, Math.min(100, score));
}

function evaluateActionability(prompt: string): number {
  let score = 50;

  // Check for clear action verbs
  const actionVerbs = ['create', 'write', 'design', 'build', 'generate', 'develop', 'make', 'produce'];
  if (actionVerbs.some(verb => prompt.toLowerCase().includes(verb))) score += 20;

  // Check for deliverable specification
  const deliverables = ['document', 'report', 'list', 'guide', 'plan', 'strategy', 'code', 'article'];
  if (deliverables.some(word => prompt.toLowerCase().includes(word))) score += 15;

  // Check for success criteria
  const criteriaWords = ['should', 'must', 'include', 'contain', 'cover', 'address'];
  const criteriaCount = criteriaWords.filter(word => prompt.toLowerCase().includes(word)).length;
  score += criteriaCount * 8;

  return Math.max(0, Math.min(100, score));
}

function generateFeedback(prompt: string, criteria: EvaluationCriteria): string[] {
  const feedback: string[] = [];

  if (criteria.clarity < 70) {
    feedback.push('💡 Clarity: Be more explicit about what you want. Use clear action verbs like "create", "analyze", or "explain".');
  }

  if (criteria.specificity < 70) {
    feedback.push('🎯 Specificity: Add more details! Include format preferences, length requirements, or specific examples.');
  }

  if (criteria.structure < 70) {
    feedback.push('📐 Structure: Organize your prompt better. Use proper capitalization, punctuation, and consider breaking it into sections.');
  }

  if (criteria.context < 70) {
    feedback.push('🌍 Context: Provide background information. Who is the audience? What\'s the purpose? What\'s the current situation?');
  }

  if (criteria.actionability < 70) {
    feedback.push('⚡ Actionability: Make it more actionable! Specify what deliverable you want and what success looks like.');
  }

  if (feedback.length === 0) {
    feedback.push('🌟 Excellent prompt! You\'ve mastered the key elements of effective prompting.');
  }

  return feedback;
}

function generateImprovedPrompt(prompt: string, criteria: EvaluationCriteria): string {
  let improved = prompt;

  // Capitalize first letter if needed
  if (improved[0] !== improved[0].toUpperCase()) {
    improved = improved.charAt(0).toUpperCase() + improved.slice(1);
  }

  // Add period if missing
  if (!improved.endsWith('.') && !improved.endsWith('?') && !improved.endsWith('!')) {
    improved += '.';
  }

  // Add structure suggestions
  if (criteria.structure < 70 && !improved.includes(':')) {
    const parts = improved.split('.');
    if (parts.length > 1) {
      improved = `Task: ${parts[0]}.\n\nRequirements:\n- ${parts.slice(1).join('\n- ')}`;
    }
  }

  // Add specificity
  if (criteria.specificity < 70) {
    if (!improved.toLowerCase().includes('format')) {
      improved += ' Please provide the response in a clear, structured format.';
    }
  }

  // Add context
  if (criteria.context < 70) {
    if (!improved.toLowerCase().includes('for')) {
      improved += ' This is for a professional audience.';
    }
  }

  return improved;
}

function getSkillLevel(score: number): SkillLevel {
  if (score >= 90) return 'Master';
  if (score >= 80) return 'Expert';
  if (score >= 70) return 'Practitioner';
  if (score >= 60) return 'Apprentice';
  return 'Novice';
}
