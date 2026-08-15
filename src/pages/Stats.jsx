import React from 'react';
import { AccuracyTrendChart } from '../components/charts/AccuracyTrendChart';
import { SpeedTrendChart } from '../components/charts/SpeedTrendChart';
import { TopicBreakdownBar } from '../components/charts/TopicBreakdownBar';
import { calculatePowerRating } from '../engine/scoring';

export function Stats({ gameData }) {
  const { stats, topicStats, sessionHistory = [] } = gameData;
  const powerRating = calculatePowerRating(stats, sessionHistory);

  const overallAccuracy = stats.totalQuestions > 0
    ? Math.round((stats.correctQuestions / stats.totalQuestions) * 100)
    : 0;

  const avgSpeed = stats.correctQuestions > 0
    ? (stats.totalTimeSpent / stats.correctQuestions).toFixed(1)
    : '0.0';

  return (
    <div className="w-full max-w-lg mx-auto pb-24 px-4 pt-3 space-y-5 animate-fadeIn">
      {/* Header */}
      <div>
        <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
          <span>📊</span> PERFORMANCE ANALYTICS
        </h2>
        <p className="text-xs text-slate-400 font-medium">
          Detailed metrics from your real gameplay
        </p>
      </div>

      {/* Top 4 Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-3 text-center">
          <span className="text-[10px] text-cyan-400 font-bold uppercase block">Calc Power</span>
          <span className="text-2xl font-black font-mono text-white">{powerRating}</span>
        </div>
        <div className="bg-slate-900/90 border border-emerald-500/30 rounded-2xl p-3 text-center">
          <span className="text-[10px] text-emerald-400 font-bold uppercase block">Accuracy</span>
          <span className="text-2xl font-black font-mono text-emerald-300">{overallAccuracy}%</span>
        </div>
        <div className="bg-slate-900/90 border border-amber-500/30 rounded-2xl p-3 text-center">
          <span className="text-[10px] text-amber-400 font-bold uppercase block">Avg Latency</span>
          <span className="text-2xl font-black font-mono text-amber-300">{avgSpeed}s</span>
        </div>
        <div className="bg-slate-900/90 border border-purple-500/30 rounded-2xl p-3 text-center">
          <span className="text-[10px] text-purple-400 font-bold uppercase block">Questions</span>
          <span className="text-2xl font-black font-mono text-purple-300">{stats.totalQuestions}</span>
        </div>
      </div>

      {/* Accuracy Trend Chart (Pure SVG) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Accuracy Over Recent Battles (%)
          </h3>
          <span className="text-[10px] font-mono text-emerald-400 font-bold">100% Target</span>
        </div>
        <AccuracyTrendChart history={sessionHistory} />
      </div>

      {/* Speed Trend Chart (Pure SVG) */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Solving Speed Trend (Seconds per Problem)
          </h3>
          <span className="text-[10px] font-mono text-cyan-400 font-bold">Lower is Faster</span>
        </div>
        <SpeedTrendChart history={sessionHistory} />
      </div>

      {/* Topic Breakdown Bars */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300">
          Topic Proficiency & Exam Readiness
        </h3>
        <TopicBreakdownBar topicStats={topicStats} />
      </div>
    </div>
  );
}
