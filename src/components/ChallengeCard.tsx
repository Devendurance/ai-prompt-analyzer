import React from 'react';
import { Challenge } from '../types';
import { Trophy, Target, Zap } from 'lucide-react';

interface ChallengeCardProps {
  challenge: Challenge;
  isCompleted: boolean;
  onSelect: (challenge: Challenge) => void;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ challenge, isCompleted, onSelect }) => {
  const difficultyColors = {
    Novice: '#10b981',
    Apprentice: '#38bdf8',
    Practitioner: '#9E7FFF',
    Expert: '#f59e0b',
    Master: '#ef4444',
  };

  return (
    <div
      onClick={() => onSelect(challenge)}
      className="bg-[#262626] rounded-xl p-6 border border-[#2F2F2F] hover:border-[#9E7FFF] transition-all cursor-pointer group hover:shadow-xl hover:shadow-[#9E7FFF]/10 hover:scale-[1.02]"
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            {isCompleted && <Trophy className="w-5 h-5 text-[#f59e0b]" />}
            <h4 className="text-lg font-bold text-white group-hover:text-[#9E7FFF] transition-colors">
              {challenge.title}
            </h4>
          </div>
          <p className="text-[#A3A3A3] text-sm leading-relaxed">{challenge.description}</p>
        </div>
      </div>

      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <Zap className="w-4 h-4" style={{ color: difficultyColors[challenge.difficulty] }} />
          <span className="text-[#A3A3A3]">{challenge.difficulty}</span>
        </div>
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-[#9E7FFF]" />
          <span className="text-[#A3A3A3]">Target: {challenge.targetScore}%</span>
        </div>
      </div>

      {isCompleted && (
        <div className="mt-4 pt-4 border-t border-[#2F2F2F]">
          <div className="flex items-center gap-2 text-[#10b981]">
            <div className="w-2 h-2 rounded-full bg-[#10b981]"></div>
            <span className="text-sm font-medium">Completed</span>
          </div>
        </div>
      )}
    </div>
  );
};
