import React from 'react';
import { EvaluationCriteria } from '../types';
import { TrendingUp, Target, Layout, Globe, Zap } from 'lucide-react';

interface ScoreVisualizationProps {
  criteria: EvaluationCriteria;
  overallScore: number;
}

export const ScoreVisualization: React.FC<ScoreVisualizationProps> = ({ criteria, overallScore }) => {
  const criteriaData = [
    { name: 'Clarity', score: criteria.clarity, icon: Target, color: '#9E7FFF' },
    { name: 'Specificity', score: criteria.specificity, icon: TrendingUp, color: '#38bdf8' },
    { name: 'Structure', score: criteria.structure, icon: Layout, color: '#f472b6' },
    { name: 'Context', score: criteria.context, icon: Globe, color: '#10b981' },
    { name: 'Actionability', score: criteria.actionability, icon: Zap, color: '#f59e0b' },
  ];

  const getScoreColor = (score: number) => {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="bg-[#262626] rounded-2xl p-8 border border-[#2F2F2F]">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-[#9E7FFF] to-[#7c5fd9] mb-4 relative">
          <div className="absolute inset-2 bg-[#262626] rounded-full flex items-center justify-center">
            <span className="text-5xl font-bold text-white">{overallScore}</span>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Overall Score</h3>
        <p className="text-[#A3A3A3]">
          {overallScore >= 90 && 'Outstanding! Master level prompting.'}
          {overallScore >= 80 && overallScore < 90 && 'Excellent! Expert level prompting.'}
          {overallScore >= 70 && overallScore < 80 && 'Great! Practitioner level prompting.'}
          {overallScore >= 60 && overallScore < 70 && 'Good! Apprentice level prompting.'}
          {overallScore < 60 && 'Keep practicing! Novice level prompting.'}
        </p>
      </div>

      <div className="space-y-6">
        {criteriaData.map(({ name, score, icon: Icon, color }) => (
          <div key={name} className="group">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <Icon className="w-5 h-5" style={{ color }} />
                <span className="text-white font-medium">{name}</span>
              </div>
              <span className="text-[#A3A3A3] font-bold">{score}%</span>
            </div>
            <div className="relative h-3 bg-[#171717] rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-all duration-1000 ease-out"
                style={{
                  width: `${score}%`,
                  backgroundColor: getScoreColor(score),
                  boxShadow: `0 0 20px ${getScoreColor(score)}40`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
