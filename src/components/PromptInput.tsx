import React, { useState } from 'react';
import { Send, Loader2 } from 'lucide-react';

interface PromptInputProps {
  onEvaluate: (prompt: string) => void;
  isEvaluating: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ onEvaluate, isEvaluating }) => {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isEvaluating) {
      onEvaluate(prompt);
    }
  };

  return (
    <div className="bg-[#262626] rounded-2xl p-8 border border-[#2F2F2F] shadow-2xl">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-white mb-2">Enter Your Prompt</h2>
        <p className="text-[#A3A3A3]">Write a prompt and get instant feedback on how to improve it</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Example: Write a blog post about artificial intelligence..."
            className="w-full bg-[#171717] text-white rounded-xl px-6 py-4 pr-14 border border-[#2F2F2F] focus:border-[#9E7FFF] focus:ring-2 focus:ring-[#9E7FFF]/20 outline-none transition-all resize-none min-h-[150px] placeholder:text-[#A3A3A3]"
            disabled={isEvaluating}
          />
          <button
            type="submit"
            disabled={!prompt.trim() || isEvaluating}
            className="absolute bottom-4 right-4 bg-gradient-to-r from-[#9E7FFF] to-[#7c5fd9] text-white p-3 rounded-lg hover:shadow-lg hover:shadow-[#9E7FFF]/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105"
          >
            {isEvaluating ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>

        <div className="mt-4 flex items-center gap-2 text-sm text-[#A3A3A3]">
          <div className="flex-1 h-px bg-[#2F2F2F]"></div>
          <span>Press Enter + Shift for new line</span>
          <div className="flex-1 h-px bg-[#2F2F2F]"></div>
        </div>
      </form>
    </div>
  );
};
