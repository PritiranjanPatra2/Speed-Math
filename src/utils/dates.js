// Date and streak calculations

export function getTodayDateString() {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

export function calculateDailyStreak(lastDateStr, currentStreak = 0) {
  const todayStr = getTodayDateString();
  if (!lastDateStr) {
    return { current: 1, lastActiveDate: todayStr, isNewDay: true };
  }

  if (lastDateStr === todayStr) {
    return { current: Math.max(1, currentStreak), lastActiveDate: todayStr, isNewDay: false };
  }

  const today = new Date(todayStr);
  const last = new Date(lastDateStr);
  const diffTime = Math.abs(today - last);
  const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 1) {
    return { current: currentStreak + 1, lastActiveDate: todayStr, isNewDay: true };
  } else {
    // Streak broken
    return { current: 1, lastActiveDate: todayStr, isNewDay: true };
  }
}

export function formatTime(seconds) {
  if (isNaN(seconds) || seconds === null) return '0.0s';
  return `${Number(seconds).toFixed(1)}s`;
}

export function formatNumber(num) {
  if (num === null || num === undefined) return '0';
  return Number(num).toLocaleString();
}
