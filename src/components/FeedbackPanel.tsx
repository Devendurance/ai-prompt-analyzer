import React from 'react';
import { Lightbulb, ArrowRight } from 'lucide-react';

interface FeedbackPanelProps {
  feedback: string[];
  originalPrompt: string;
  improvedPrompt: string;
}

export const FeedbackPanel: React.FC<FeedbackPanelProps> = ({ feedback, originalPrompt, improvedPrompt }) => {
  return (
    <div className="space-y-6">
      {/* Feedback Section */}
      <div className="bg-[#262626] rounded-2xl p-8 border border-[#2F2F2F]">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-gradient-to-br from-[#f59e0b] to-[#d97706] rounded-xl">
            <Lightbulb className="w-6 h-6 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-white">Improvement Suggestions</h3>
        </div>

        <div className="space-y-4">
          {feedback.map((item, index) => (
            <div
              key={index}
              className="bg-[#171717] rounded-xl p-4 border border-[#2F2F2F] hover:border-[#9E7FFF]/50 transition-colors"
            >
              <p className="text-white leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Before/After Comparison */}
      <div className="bg-[#262626] rounded-2xl p-8 border border-[#2F2F2F]">
        <h3 className="text-2xl font-bold text-white mb-6">Before & After</h3>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Original */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#ef4444]"></div>
              <span className="text-sm font-medium text-[#A3A3A3] uppercase tracking-wide">Original</span>
            </div>
            <div className="bg-[#171717] rounded-xl p-6 border border-[#2F2F2F] min-h-[150px]">
              <p className="text-white/70 leading-relaxed">{originalPrompt}</p>
            </div>
          </div>

          {/* Improved */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-[#10b981]"></div>
              <span className="text-sm font-medium text-[#A3A3A3] uppercase tracking-wide">Improved</span>
            </div>
            <div className="bg-gradient-to-br from-[#9E7FFF]/10 to-[#7c5fd9]/10 rounded-xl p-6 border border-[#9E7FFF]/30 min-h-[150px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#9E7FFF]/5 rounded-full blur-2xl"></div>
              <p className="text-white leading-relaxed relative z-10">{improvedPrompt}</p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-center">
          <div className="flex items-center gap-3 text-[#A3A3A3]">
            <ArrowRight className="w-5 h-5" />
            <span className="text-sm">Enhanced with AI-powered suggestions</span>
          </div>
        </div>
      </div>
    </div>
  );
};
