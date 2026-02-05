import React from 'react';
import { Challenge } from '../types';
import { ChallengeCard } from './ChallengeCard';
import { Target } from 'lucide-react';

interface ChallengesSectionProps {
  challenges: Challenge[];
  completedChallenges: string[];
  onSelectChallenge: (challenge: Challenge) => void;
}

export const ChallengesSection: React.FC<ChallengesSectionProps> = ({
  challenges,
  completedChallenges,
  onSelectChallenge,
}) => {
  return (
    <div className="bg-[#262626] rounded-2xl p-8 border border-[#2F2F2F]">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-gradient-to-br from-[#9E7FFF] to-[#7c5fd9] rounded-xl">
          <Target className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Skill Challenges</h3>
          <p className="text-[#A3A3A3] text-sm">Practice specific skills and level up</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {challenges.map((challenge) => (
          <ChallengeCard
            key={challenge.id}
            challenge={challenge}
            isCompleted={completedChallenges.includes(challenge.id)}
            onSelect={onSelectChallenge}
          />
        ))}
      </div>

      <div className="mt-6 pt-6 border-t border-[#2F2F2F]">
        <div className="flex items-center justify-between text-sm">
          <span className="text-[#A3A3A3]">Progress</span>
          <span className="text-white font-bold">
            {completedChallenges.length} / {challenges.length} Completed
          </span>
        </div>
        <div className="mt-3 h-2 bg-[#171717] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#9E7FFF] to-[#7c5fd9] transition-all duration-500"
            style={{ width: `${(completedChallenges.length / challenges.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};
