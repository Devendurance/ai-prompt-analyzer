import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ScoreVisualization } from './components/ScoreVisualization';
import { FeedbackPanel } from './components/FeedbackPanel';
import { ChallengesSection } from './components/ChallengesSection';
import { evaluatePrompt } from './utils/evaluator';
import { challenges } from './data/challenges';
import { EvaluationResult, UserProgress, Challenge } from './types';

function App() {
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [currentEvaluation, setCurrentEvaluation] = useState<EvaluationResult | null>(null);
  const [userProgress, setUserProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem('promptMasteryProgress');
    return saved
      ? JSON.parse(saved)
      : {
          totalPrompts: 0,
          averageScore: 0,
          level: 'Novice',
          completedChallenges: [],
          bestScore: 0,
        };
  });
  const [currentPrompt, setCurrentPrompt] = useState('');

  useEffect(() => {
    localStorage.setItem('promptMasteryProgress', JSON.stringify(userProgress));
  }, [userProgress]);

  const handleEvaluate = async (prompt: string) => {
    setIsEvaluating(true);
    setCurrentPrompt(prompt);

    // Simulate processing time for better UX
    await new Promise((resolve) => setTimeout(resolve, 800));

    const result = evaluatePrompt(prompt);
    setCurrentEvaluation(result);

    // Update user progress
    setUserProgress((prev) => {
      const newTotalPrompts = prev.totalPrompts + 1;
      const newAverageScore = Math.round(
        (prev.averageScore * prev.totalPrompts + result.score) / newTotalPrompts
      );
      const newBestScore = Math.max(prev.bestScore, result.score);

      return {
        ...prev,
        totalPrompts: newTotalPrompts,
        averageScore: newAverageScore,
        level: result.level,
        bestScore: newBestScore,
      };
    });

    setIsEvaluating(false);
  };

  const handleSelectChallenge = (challenge: Challenge) => {
    setCurrentPrompt(challenge.examplePrompt);
    setCurrentEvaluation(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleChallengeComplete = (challengeId: string) => {
    setUserProgress((prev) => ({
      ...prev,
      completedChallenges: [...prev.completedChallenges, challengeId],
    }));
  };

  // Check if current evaluation completes any challenge
  useEffect(() => {
    if (currentEvaluation) {
      challenges.forEach((challenge) => {
        if (
          currentEvaluation.score >= challenge.targetScore &&
          !userProgress.completedChallenges.includes(challenge.id)
        ) {
          handleChallengeComplete(challenge.id);
        }
      });
    }
  }, [currentEvaluation]);

  return (
    <div className="min-h-screen bg-[#171717]">
      <Header
        level={userProgress.level}
        totalPrompts={userProgress.totalPrompts}
        averageScore={userProgress.averageScore}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Input and Challenges */}
          <div className="lg:col-span-2 space-y-8">
            <PromptInput onEvaluate={handleEvaluate} isEvaluating={isEvaluating} />

            {currentEvaluation && (
              <FeedbackPanel
                feedback={currentEvaluation.feedback}
                originalPrompt={currentPrompt}
                improvedPrompt={currentEvaluation.improvedPrompt}
              />
            )}

            <ChallengesSection
              challenges={challenges}
              completedChallenges={userProgress.completedChallenges}
              onSelectChallenge={handleSelectChallenge}
            />
          </div>

          {/* Right Column - Score Visualization */}
          <div className="lg:col-span-1">
            {currentEvaluation ? (
              <div className="sticky top-8">
                <ScoreVisualization
                  criteria={currentEvaluation.criteria}
                  overallScore={currentEvaluation.score}
                />
              </div>
            ) : (
              <div className="sticky top-8 bg-[#262626] rounded-2xl p-8 border border-[#2F2F2F] text-center">
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#9E7FFF]/20 to-[#7c5fd9]/20 flex items-center justify-center">
                  <Target className="w-12 h-12 text-[#9E7FFF]" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Ready to Start?</h3>
                <p className="text-[#A3A3A3] leading-relaxed">
                  Enter a prompt above to receive instant feedback and improve your AI prompting skills.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-[#2F2F2F] text-center">
          <p className="text-[#A3A3A3] text-sm">
            Built with ❤️ to help you master the art of AI prompting
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
