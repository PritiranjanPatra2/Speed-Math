import React from 'react';

export function AccuracyTrendChart({ history = [], width = 340, height = 160 }) {
  if (!history || history.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-6 text-slate-500 text-xs font-mono">
        <span>No battle history yet.</span>
        <span>Play battles to view your accuracy trend!</span>
      </div>
    );
  }

  const dataPoints = history.slice(-10); // Last 10 sessions
  const padding = 30;
  const chartW = width - padding * 2;
  const chartH = height - padding * 2;

  // X coords
  const stepX = dataPoints.length > 1 ? chartW / (dataPoints.length - 1) : chartW / 2;

  // Map accuracy (0 - 100%) to Y
  const points = dataPoints.map((item, idx) => {
    const acc = Math.max(0, Math.min(100, item.accuracy || 0));
    const x = padding + idx * stepX;
    const y = padding + chartH - (acc / 100) * chartH;
    return { x, y, acc, label: item.mode || 'Battle' };
  });

  // Build SVG path
  const pathD = points.reduce((acc, pt, idx) => {
    return `${acc} ${idx === 0 ? 'M' : 'L'} ${pt.x} ${pt.y}`;
  }, '');

  // Fill area under path
  const areaD = `${pathD} L ${points[points.length - 1].x} ${padding + chartH} L ${points[0].x} ${padding + chartH} Z`;

  return (
    <div className="w-full flex flex-col items-center">
      <svg width="100%" height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
        <defs>
          <linearGradient id="accGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
          </linearGradient>
        </defs>

        {/* Grid lines (100%, 75%, 50%, 25%) */}
        {[100, 75, 50, 25].map((val) => {
          const y = padding + chartH - (val / 100) * chartH;
          return (
            <g key={val}>
              <line x1={padding} y1={y} x2={width - padding} y2={y} stroke="#334155" strokeWidth="1" strokeDasharray="3,3" />
              <text x={padding - 6} y={y + 3} fill="#64748b" fontSize="9" textAnchor="end" fontFamily="monospace">
                {val}%
              </text>
            </g>
          );
        })}

        {/* Area fill */}
        <path d={areaD} fill="url(#accGradient)" />

        {/* Line */}
        <path d={pathD} fill="none" stroke="#10b981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Data points */}
        {points.map((pt, idx) => (
          <g key={idx}>
            <circle cx={pt.x} cy={pt.y} r="4.5" fill="#10b981" stroke="#0f172a" strokeWidth="2" />
            <text x={pt.x} y={pt.y - 8} fill="#34d399" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace">
              {Math.round(pt.acc)}%
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
