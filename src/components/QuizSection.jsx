import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { quizQuestions } from '../data/quizData';
import { HelpCircle, CheckCircle, XCircle, RotateCcw, Award, Sparkles, ArrowRight } from 'lucide-react';

export default function QuizSection() {
  const [currentStep, setCurrentStep] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = quizQuestions[currentStep];

  const handleSelectOption = (index) => {
    if (isAnswered) return;
    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQ.correctAnswer) {
      setScore(prev => prev + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      if (score >= 6) {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
  };

  const handleRestart = () => {
    setCurrentStep(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setScore(0);
    setIsFinished(false);
  };

  return (
    <section id="quiz" className="py-20 bg-[#0b0f19] relative overflow-hidden border-t border-slate-900">
      {/* Background Orbs */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-saffron-500/10 rounded-full blur-[160px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-slate-900 border border-saffron-500/30 text-saffron-400 text-xs font-semibold uppercase tracking-wider mb-3">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Interactive Knowledge Challenge</span>
          </div>
          <h2 className="font-classical text-3xl sm:text-5xl font-extrabold text-slate-100 mb-3 tracking-tight">
            VANDE MATARAM <span className="saffron-gradient-text">QUIZ</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm">
            Test your knowledge of the Sanskrit lyrics, historical freedom milestones, and modern Indian achievements!
          </p>
        </div>

        {/* Quiz Card */}
        <div className="glass-panel-glow rounded-3xl p-6 sm:p-10 border border-saffron-500/30 shadow-2xl relative">
          {!isFinished ? (
            <div>
              {/* Progress Bar & Header */}
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-saffron-400">
                  Question {currentStep + 1} of {quizQuestions.length}
                </span>
                <span className="text-xs font-mono text-slate-400">
                  Current Score: {score}
                </span>
              </div>

              {/* Question Text */}
              <h3 className="font-classical text-xl sm:text-2xl font-bold text-slate-100 mb-8 leading-snug">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-3.5 mb-8">
                {currentQ.options.map((option, idx) => {
                  let buttonStyle = "bg-slate-900/80 border-slate-800 text-slate-200 hover:border-saffron-500/40";
                  
                  if (isAnswered) {
                    if (idx === currentQ.correctAnswer) {
                      buttonStyle = "bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold shadow-md shadow-emerald-500/10";
                    } else if (idx === selectedOption) {
                      buttonStyle = "bg-red-500/20 border-red-500 text-red-300 font-bold";
                    } else {
                      buttonStyle = "bg-slate-900/40 border-slate-800/40 text-slate-500 opacity-50";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-between group ${buttonStyle}`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center text-xs font-mono text-slate-400 group-hover:text-slate-200">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{option}</span>
                      </div>

                      {isAnswered && idx === currentQ.correctAnswer && (
                        <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                      )}
                      {isAnswered && idx === selectedOption && idx !== currentQ.correctAnswer && (
                        <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Button */}
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4 pt-4 border-t border-slate-800"
                >
                  <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                    <span className="font-bold text-saffron-400 uppercase tracking-wider block mb-1">Explanation:</span>
                    {currentQ.explanation}
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleNextQuestion}
                      className="px-6 py-3 rounded-full bg-saffron-500 hover:bg-saffron-600 text-white font-bold text-xs uppercase tracking-wider shadow-lg shadow-saffron-500/25 transition-all flex items-center space-x-2"
                    >
                      <span>{currentStep < quizQuestions.length - 1 ? 'Next Question' : 'View Results'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          ) : (
            /* Results Screen */
            <div className="text-center py-8 space-y-6">
              <div className="w-20 h-20 rounded-full bg-saffron-500/20 border border-saffron-500/40 flex items-center justify-center mx-auto text-saffron-400 shadow-xl shadow-saffron-500/20">
                <Award className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-saffron-400">
                  QUIZ COMPLETED!
                </span>
                <h3 className="font-classical text-4xl sm:text-5xl font-black text-slate-100 mt-2">
                  Score: <span className="saffron-gradient-text">{score} / {quizQuestions.length}</span>
                </h3>
              </div>

              <p className="text-slate-300 text-sm max-w-md mx-auto leading-relaxed">
                {score >= 8
                  ? "Outstanding! You possess exceptional understanding of Vande Mataram's literary roots and modern India's achievements!"
                  : score >= 5
                  ? "Great effort! You have solid knowledge of Vande Mataram's history and current technological strides."
                  : "Keep exploring! Re-examine the Lyric Explorer and History sections to deepen your knowledge of India's legacy."}
              </p>

              <button
                onClick={handleRestart}
                className="inline-flex items-center space-x-2 px-6 py-3 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-bold text-xs uppercase tracking-wider transition-all"
              >
                <RotateCcw className="w-4 h-4 text-saffron-400" />
                <span>Retake Quiz</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
