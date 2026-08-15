// Scoring and Calculation Power Engine

export function calculatePowerRating(stats, recentSessions = []) {
  if (!stats || stats.totalQuestions === 0) return 30; // Base starting power

  const accuracy = stats.totalQuestions > 0 ? (stats.correctQuestions / stats.totalQuestions) : 0;
  const avgTime = stats.correctQuestions > 0 ? (stats.totalTimeSpent / stats.correctQuestions) : 6.0;

  // Accuracy Component (0-45 points): Heavy weight
  const accScore = Math.min(45, accuracy * 45);

  // Speed Component (0-30 points): Target is 2.5s for max points, 8s for 0 points
  const normalizedSpeed = Math.max(0, Math.min(1, (7.5 - avgTime) / 5.0));
  const speedScore = normalizedSpeed * 30;

  // Streak / Consistency Component (0-15 points)
  const streakScore = Math.min(15, (stats.bestStreak / 25) * 15);

  // Experience / Battles Component (0-10 points)
  const expScore = Math.min(10, (stats.monstersDefeated / 30) * 10);

  const total = Math.round(accScore + speedScore + streakScore + expScore);
  return Math.max(10, Math.min(99, total));
}

export function calculateQuestionRewards(hitType, streak = 0) {
  let score = 0;
  let xp = 0;
  let coins = 0;

  if (hitType === 'critical') {
    score = 150;
    xp = 150;
    coins = 12;
  } else if (hitType === 'power') {
    score = 125;
    xp = 125;
    coins = 8;
  } else if (hitType === 'normal') {
    score = 100;
    xp = 100;
    coins = 5;
  } else if (hitType === 'weak') {
    score = 75;
    xp = 75;
    coins = 3;
  }

  // Streak multiplier
  let streakMultiplier = 1.0;
  if (streak >= 20) streakMultiplier = 2.0;
  else if (streak >= 10) streakMultiplier = 1.5;
  else if (streak >= 5) streakMultiplier = 1.25;

  return {
    score: Math.round(score * streakMultiplier),
    xp: Math.round(xp * streakMultiplier),
    coins,
    streakMultiplier,
  };
}

export function calculateBattleStars(accuracy, averageTime, isVictory) {
  if (!isVictory) return 0;
  if (accuracy >= 90 && averageTime <= 4.0) return 3;
  if (accuracy >= 75 && averageTime <= 6.0) return 2;
  return 1;
}

export function getRankTitle(level) {
  if (level >= 80) return 'Divine Math Grandmaster 👑';
  if (level >= 60) return 'Speed Prodigy ⚡';
  if (level >= 40) return 'Calculation Master ⚔️';
  if (level >= 25) return 'Vedic Arithmetician 🧮';
  if (level >= 15) return 'Elite Speed Solver 🎯';
  if (level >= 5) return 'Banking Aspirant 📚';
  return 'Novice Calculator 🌱';
}
