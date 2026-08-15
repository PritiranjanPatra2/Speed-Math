import React from 'react';

export function AnswerOption({
  option,
  index,
  onSelect,
  disabled = false,
  isSelected = false,
  isCorrect = false,
  isWrong = false,
  showCorrectHighlight = false,
}) {
  // Key tag (1, 2, 3, 4)
  const keyMap = ['1', '2', '3', '4'];
  const keyLabel = keyMap[index] || '';

  let stateClasses = 'bg-slate-800/90 text-slate-100 border-slate-700/80 hover:bg-slate-700/90 hover:border-cyan-500/60 active:scale-[0.98] shadow-md';
  let badgeColor = 'bg-slate-700/80 text-slate-300 border-slate-600';

  if (isCorrect) {
    stateClasses = 'bg-gradient-to-r from-emerald-600 to-teal-500 text-white border-emerald-400 shadow-lg shadow-emerald-500/30 scale-[1.02] ring-2 ring-emerald-400';
    badgeColor = 'bg-emerald-800 text-emerald-100 border-emerald-400';
  } else if (isWrong) {
    stateClasses = 'bg-gradient-to-r from-red-600 to-rose-600 text-white border-red-400 shadow-lg shadow-red-500/30 scale-[0.98] ring-2 ring-red-400 animate-shake';
    badgeColor = 'bg-red-800 text-red-100 border-red-400';
  } else if (showCorrectHighlight) {
    stateClasses = 'bg-emerald-950/70 text-emerald-300 border-emerald-500/60 ring-2 ring-emerald-500/50';
    badgeColor = 'bg-emerald-900 text-emerald-300 border-emerald-500';
  }

  return (
    <button
      type="button"
      id={`answer-btn-${index}`}
      onClick={() => !disabled && onSelect(option)}
      disabled={disabled}
      className={`relative w-full py-3.5 px-4 rounded-xl border-2 font-mono font-bold text-lg sm:text-xl flex items-center justify-between transition-all duration-150 cursor-pointer disabled:cursor-not-allowed select-none ${stateClasses}`}
    >
      {/* Keyboard Shortcut Badge */}
      <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-sans font-bold border transition-colors ${badgeColor}`}>
        {keyLabel}
      </span>

      {/* Answer Value */}
      <span className="flex-1 text-center font-mono tracking-wider">
        {option}
      </span>

      {/* Status icon / spacer */}
      <span className="w-7 h-7 flex items-center justify-center text-sm font-bold">
        {isCorrect && '✓'}
        {isWrong && '✕'}
        {showCorrectHighlight && !isCorrect && '✓'}
      </span>
    </button>
  );
}
