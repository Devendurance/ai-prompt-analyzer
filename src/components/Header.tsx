import React from 'react';
import { Sparkles, Trophy, Target } from 'lucide-react';

interface HeaderProps {
  level: string;
  totalPrompts: number;
  averageScore: number;
}

export const Header: React.FC<HeaderProps> = ({ level, totalPrompts, averageScore }) => {
  return (
    <header className="relative overflow-hidden bg-gradient-to-br from-[#9E7FFF] via-[#7c5fd9] to-[#6b4ec4] text-white">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-white rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#f472b6] rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between flex-wrap gap-6">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-white/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-white/10 backdrop-blur-sm p-4 rounded-2xl border border-white/20">
                <Sparkles className="w-8 h-8" />
              </div>
            </div>
            <div>
              <h1 className="text-4xl font-bold tracking-tight">Prompt Mastery</h1>
              <p className="text-white/80 mt-1">Elevate your AI prompting skills</p>
            </div>
          </div>

          <div className="flex gap-6">
            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <Trophy className="w-4 h-4 text-[#f59e0b]" />
                <span className="text-sm text-white/70">Level</span>
              </div>
              <p className="text-2xl font-bold">{level}</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <Target className="w-4 h-4 text-[#10b981]" />
                <span className="text-sm text-white/70">Avg Score</span>
              </div>
              <p className="text-2xl font-bold">{averageScore}%</p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm px-6 py-3 rounded-xl border border-white/20">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-4 h-4 text-[#38bdf8]" />
                <span className="text-sm text-white/70">Prompts</span>
              </div>
              <p className="text-2xl font-bold">{totalPrompts}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave decoration */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 48h1440V0c-240 48-480 48-720 24C480 0 240 0 0 24v24z" fill="#171717"/>
        </svg>
      </div>
    </header>
  );
};
