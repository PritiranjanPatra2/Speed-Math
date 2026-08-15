import React from 'react';

export function Timer({ timeRemaining, maxTime, isPaused = false }) {
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.max(0, Math.min(1, timeRemaining / maxTime));
  const strokeDashoffset = circumference - progress * circumference;

  const isUrgent = timeRemaining <= 2.0;
  const isWarning = timeRemaining <= 3.5;

  let strokeColor = '#10b981'; // emerald
  let glowColor = 'rgba(16, 185, 129, 0.4)';
  if (isUrgent) {
    strokeColor = '#ef4444'; // red
    glowColor = 'rgba(239, 68, 68, 0.7)';
  } else if (isWarning) {
    strokeColor = '#f59e0b'; // amber
    glowColor = 'rgba(245, 158, 11, 0.5)';
  }

  return (
    <div className={`timer-container relative flex items-center justify-center ${isUrgent ? 'timer-urgent-pulse' : isWarning ? 'timer-warning-pulse' : ''}`}>
      <svg width="74" height="74" viewBox="0 0 74 74" className="transform -rotate-90">
        {/* Background Circle */}
        <circle
          cx="37"
          cy="37"
          r={radius}
          stroke="#1e293b"
          strokeWidth="6"
          fill="#0f172a"
          fillOpacity="0.8"
        />

        {/* Animated Countdown Progress Ring */}
        <circle
          cx="37"
          cy="37"
          r={radius}
          stroke={strokeColor}
          strokeWidth="6"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          fill="none"
          style={{
            transition: 'stroke-dashoffset 100ms linear, stroke 300ms ease',
            filter: `drop-shadow(0 0 6px ${glowColor})`,
          }}
        />
      </svg>

      {/* Numerical Time Display */}
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span
          className={`font-mono font-black text-sm tracking-tighter ${
            isUrgent ? 'text-red-400 font-extrabold animate-bounce' : isWarning ? 'text-amber-300' : 'text-emerald-300'
          }`}
        >
          {timeRemaining.toFixed(1)}s
        </span>
      </div>
    </div>
  );
}
