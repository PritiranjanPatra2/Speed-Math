import React, { useState } from 'react';
import { QUESTION_TYPES } from '../data/questionTypes';
import { sound } from '../utils/sound';

export function ModesSelect({
  gameData,
  onStartBattle,
}) {
  const [activeCategory, setActiveCategory] = useState('banking'); // 'banking' | 'topics'
  const soundEnabled = gameData?.settings?.sound !== false;

  const bankingExams = [
    {
      id: 'sbi_po',
      title: 'SBI PO Speed Prelims',
      badge: 'PO Tier',
      color: 'border-blue-500/50 bg-blue-950/40 text-blue-300',
      description: 'Vedic products, 2-digit squares, fast percentages, approximations & BODMAS.',
      allowedTypes: ['multiplication', 'squares', 'percentage', 'approximation', 'simplification', 'mixed'],
      timeLimit: 5.0,
      difficulty: 'hard',
    },
    {
      id: 'sbi_clerk',
      title: 'SBI Clerk Rapid Calc',
      badge: 'Clerk Tier',
      color: 'border-cyan-500/50 bg-cyan-950/40 text-cyan-300',
      description: 'Lightning 10-15 simplification questions, split-addition, unit-digit cancel.',
      allowedTypes: ['addition', 'subtraction', 'multiplication', 'division', 'simplification'],
      timeLimit: 6.0,
      difficulty: 'medium',
    },
    {
      id: 'ibps_po',
      title: 'IBPS PO High-Precision',
      badge: 'PO Tier',
      color: 'border-purple-500/50 bg-purple-950/40 text-purple-300',
      description: 'Square roots, cubes, fractions of numbers, missing numbers & approximation.',
      allowedTypes: ['square_roots', 'cubes', 'fractions', 'missing_number', 'approximation', 'mixed'],
      timeLimit: 4.8,
      difficulty: 'hard',
    },
    {
      id: 'ibps_clerk',
      title: 'IBPS Clerk Speed Drill',
      badge: 'Clerk Tier',
      color: 'border-emerald-500/50 bg-emerald-950/40 text-emerald-300',
      description: 'Pure speed mental arithmetic for 35/35 target score.',
      allowedTypes: ['addition', 'multiplication', 'division', 'squares', 'simplification'],
      timeLimit: 5.5,
      difficulty: 'medium',
    },
    {
      id: 'rrb_assistant',
      title: 'RRB Office Assistant',
      badge: 'RRB Tier',
      color: 'border-amber-500/50 bg-amber-950/40 text-amber-300',
      description: 'Rapid-fire basic calculations under high time pressure.',
      allowedTypes: ['addition', 'subtraction', 'multiplication', 'division', 'squares'],
      timeLimit: 5.0,
      difficulty: 'easy',
    },
    {
      id: 'rbi_assistant',
      title: 'RBI Assistant Elite',
      badge: 'RBI Tier',
      color: 'border-rose-500/50 bg-rose-950/40 text-rose-300',
      description: 'Extreme speed challenge with fractional % and mixed calculations.',
      allowedTypes: ['percentage', 'fractions', 'squares', 'simplification', 'mixed'],
      timeLimit: 4.0,
      difficulty: 'expert',
    },
  ];

  const topicsList = Object.keys(QUESTION_TYPES);

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-4 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
          <span>⚡</span> GAME MODES & DRILLS
        </h2>
        <p className="text-xs text-slate-400 font-medium">
          Select customized speed practice presets
        </p>
      </div>

      {/* Main Special Modes (Quick 60 & Endless) */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => {
            sound.click(soundEnabled);
            onStartBattle({ mode: 'quick60', title: '60s Speed Rush' });
          }}
          className="bg-gradient-to-br from-cyan-950/80 to-slate-900 border border-cyan-500/40 hover:border-cyan-400 p-4 rounded-2xl text-left shadow-lg group transition-all"
        >
          <div className="text-2xl mb-1">⏱</div>
          <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
            60s Rush
          </h3>
          <p className="text-[11px] text-slate-400 mt-1 leading-snug">
            Solve as many as possible before 60 seconds expire!
          </p>
        </button>

        <button
          type="button"
          onClick={() => {
            sound.click(soundEnabled);
            onStartBattle({ mode: 'endless', title: 'Endless Streak', totalQuestions: 999 });
          }}
          className="bg-gradient-to-br from-purple-950/80 to-slate-900 border border-purple-500/40 hover:border-purple-400 p-4 rounded-2xl text-left shadow-lg group transition-all"
        >
          <div className="text-2xl mb-1">🔥</div>
          <h3 className="text-sm font-bold text-white group-hover:text-purple-300 transition-colors">
            Endless Streak
          </h3>
          <p className="text-[11px] text-slate-400 mt-1 leading-snug">
            Survive continuous battles until you take lethal damage.
          </p>
        </button>
      </div>

      {/* Category Toggle Tabs */}
      <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
        <button
          type="button"
          onClick={() => {
            sound.click(soundEnabled);
            setActiveCategory('banking');
          }}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeCategory === 'banking'
              ? 'bg-cyan-500 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          🏛 Banking Exam Presets
        </button>
        <button
          type="button"
          onClick={() => {
            sound.click(soundEnabled);
            setActiveCategory('topics');
          }}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
            activeCategory === 'topics'
              ? 'bg-cyan-500 text-white shadow-md'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          🎯 Topic Practice
        </button>
      </div>

      {/* Banking Exam Presets List */}
      {activeCategory === 'banking' && (
        <div className="space-y-2.5">
          {bankingExams.map((exam) => (
            <button
              key={exam.id}
              type="button"
              onClick={() => {
                sound.click(soundEnabled);
                onStartBattle({
                  mode: 'exam',
                  title: exam.title,
                  allowedTypes: exam.allowedTypes,
                  timeLimit: exam.timeLimit,
                  difficulty: exam.difficulty,
                  totalQuestions: 20,
                });
              }}
              className="w-full text-left p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all flex flex-col gap-1.5 shadow-md group"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {exam.title}
                </span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${exam.color}`}>
                  {exam.badge}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {exam.description}
              </p>
              <div className="flex items-center gap-3 text-[11px] text-slate-400 font-mono pt-1">
                <span>⏱ {exam.timeLimit}s/Q</span>
                <span>•</span>
                <span>20 Questions</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Topic Practice Grid */}
      {activeCategory === 'topics' && (
        <div className="grid grid-cols-2 gap-2.5">
          {topicsList.map((tKey) => {
            const meta = QUESTION_TYPES[tKey];
            return (
              <button
                key={tKey}
                type="button"
                onClick={() => {
                  sound.click(soundEnabled);
                  onStartBattle({
                    mode: 'topic',
                    topic: tKey,
                    title: `${meta.name} Practice`,
                    allowedTypes: [tKey],
                    totalQuestions: 15,
                  });
                }}
                className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 text-left transition-all group"
              >
                <div className="text-xl mb-1">{meta.icon}</div>
                <div className="text-xs font-bold text-white group-hover:text-cyan-300 transition-colors">
                  {meta.name}
                </div>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
