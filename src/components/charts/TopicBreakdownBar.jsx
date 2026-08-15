import React from 'react';
import { QUESTION_TYPES } from '../../data/questionTypes';

export function TopicBreakdownBar({ topicStats = {} }) {
  const topics = Object.keys(QUESTION_TYPES);

  return (
    <div className="w-full space-y-3">
      {topics.map((key) => {
        const meta = QUESTION_TYPES[key];
        const data = topicStats[key] || { attempts: 0, correct: 0, totalTime: 0 };
        const accuracy = data.attempts > 0 ? Math.round((data.correct / data.attempts) * 100) : 0;
        const avgTime = data.correct > 0 ? (data.totalTime / data.correct).toFixed(1) : '-';

        return (
          <div key={key} className="bg-slate-900/80 border border-slate-800 rounded-xl p-3 shadow-sm">
            <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
              <div className="flex items-center gap-1.5 text-slate-200">
                <span>{meta.icon}</span>
                <span className="font-bold">{meta.name}</span>
              </div>
              <div className="flex items-center gap-3 font-mono text-[11px]">
                <span className="text-slate-400">{data.attempts} Qs</span>
                <span className={accuracy >= 80 ? 'text-emerald-400 font-bold' : accuracy >= 50 ? 'text-amber-400' : 'text-slate-400'}>
                  {data.attempts > 0 ? `${accuracy}%` : 'N/A'}
                </span>
                <span className="text-cyan-400 font-bold">{avgTime}s</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  accuracy >= 80
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-400'
                    : accuracy >= 50
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-400'
                    : 'bg-gradient-to-r from-red-500 to-rose-400'
                }`}
                style={{ width: `${data.attempts > 0 ? accuracy : 0}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
