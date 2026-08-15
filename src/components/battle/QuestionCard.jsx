import React from 'react';
import { QUESTION_TYPES } from '../../data/questionTypes';

export function QuestionCard({
  question,
  questionNumber = 1,
  totalQuestions = 20,
  streak = 0,
}) {
  if (!question) return null;

  const categoryMeta = QUESTION_TYPES[question.category] || {
    name: 'Mental Math',
    icon: '⚡',
  };

  return (
    <div className="w-full bg-slate-900/95 border border-cyan-500/30 rounded-2xl p-4 shadow-xl backdrop-blur-md relative overflow-hidden transition-all duration-300">
      {/* Background Subtle Cyber Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

      {/* Header bar: Question Number & Category Pill */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-800/90 border border-slate-700 rounded-full text-xs font-semibold text-slate-300">
          <span className="text-cyan-400 font-bold">Q{String(questionNumber).padStart(2, '0')}</span>
          <span className="text-slate-500">/</span>
          <span className="text-slate-400">{String(totalQuestions).padStart(2, '0')}</span>
        </div>

        <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-950/80 border border-indigo-500/40 rounded-full text-xs font-semibold text-indigo-300 shadow-sm">
          <span>{categoryMeta.icon}</span>
          <span className="uppercase tracking-wider text-[11px] font-bold">{categoryMeta.name}</span>
        </div>
      </div>

      {/* Main Math Question Prompt */}
      <div className="py-3 px-2 text-center min-h-[68px] flex items-center justify-center">
        <div className="text-2xl sm:text-3xl font-black text-white tracking-wide font-mono drop-shadow-md select-none">
          {question.prompt}
        </div>
      </div>
    </div>
  );
}
