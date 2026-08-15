import React from 'react';

export function SpeedTrendChart({ history = [], width = 340, height = 160 }) {
  if (!history || history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-slate-500 text-xs font-mono">
        <span>No speed data recorded yet.</span>
      </div>
    );
  }

  const dataPoints = history.slice(-10);
  const padding = 30;
  const chartW = width - padding * 2;
  const chartH = height - padding * 2;

  const maxTimeBound = 8.0; // 8.0s top
  const minTimeBound = 1.0; // 1.0s bottom

  const stepX = dataPoints.length > 1 ? chartW / (dataPoints.length - 1) : chartW / 2;

  const points = dataPoints.map((item, idx) => {
    const rawTime = Number(item.averageTime) || 5.0;
    const clamped = Math.max(minTimeBound, Math.min(maxTimeBound, rawTime));
    const x = padding + idx * stepX;
    // Lower time is higher up (better)
    const normalized = (clamped - minTimeBound) / (maxTimeBound - minTimeBound);
    const y = padding + normalized * chartH;
    return { x, y, rawTime };
  });

  const pathD = points.reduce((acc, pt, idx) => {
    return `${acc} ${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
  }, '');

  return (
    <div className="w-full flex flex-col items-center">
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
        {/* Grid lines (2s, 4s, 6s, 8s) */}
        {[2, 4, 6, 8].map((sec) => {
          const normalized = (sec - minTimeBound) / (maxTimeBound - minTimeBound);
          const y = padding + normalized * chartH;
          return (
            <g key={sec}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />
              <text x={padding - 6} y={y + 3} fill="#64748b" fontSize="9" textAnchor="end" fontFamily="monospace">
                {sec}s
              </text>
            </g>
          );
        })}

        {/* Line */}
        <path d={pathD} fill="none" stroke="#06b6d4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Data points */}
        {points.map((pt, idx) => (
          <g key={idx}>
            <circle cx={pt.x} cy={pt.y} r="4.5" fill="#06b6d4" stroke="#0f172a" strokeWidth="2" />
            <text x={pt.x} y={pt.y - 8} fill="#67e8f9" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              {pt.rawTime.toFixed(1)}s
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
