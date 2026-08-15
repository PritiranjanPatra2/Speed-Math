// Turn-based real-time combat resolution engine
import { DIFFICULTY_CONFIG } from './difficulty';
import { calculateQuestionRewards } from './scoring';

export function evaluatePlayerAnswer(question, selectedAnswer, timeRemaining, maxTime, difficultyTier = 'medium', currentStreak = 0) {
  const config = DIFFICULTY_CONFIG[difficultyTier] || DIFFICULTY_CONFIG.medium;
  const timeTaken = Math.max(0.1, Number((maxTime - timeRemaining).toFixed(2)));
  const isCorrect = Number(selectedAnswer) === Number(question.correctAnswer);

  if (!isCorrect) {
    return {
      outcome: 'wrong',
      isCorrect: false,
      hitType: 'none',
      playerDamageDealt: 0,
      playerDamageTaken: config.monsterDmg,
      timeTaken,
      streak: 0,
      scoreGained: 0,
      xpGained: 0,
      coinsGained: 0,
    };
  }

  // Determine hit type based on speed
  let hitType = 'normal';
  let playerDamage = config.damageNormal;

  if (timeTaken <= config.speedThresholdCrit) {
    hitType = 'critical';
    playerDamage = config.damageCrit;
  } else if (timeTaken <= config.speedThresholdPower) {
    hitType = 'power';
    playerDamage = config.damagePower;
  } else if (timeRemaining <= 1.0) {
    hitType = 'weak';
    playerDamage = config.damageWeak;
  }

  const newStreak = currentStreak + 1;
  const rewards = calculateQuestionRewards(hitType, newStreak);

  return {
    outcome: 'correct',
    isCorrect: true,
    hitType,
    playerDamageDealt: playerDamage,
    playerDamageTaken: 0,
    timeTaken,
    streak: newStreak,
    scoreGained: rewards.score,
    xpGained: rewards.xp,
    coinsGained: rewards.coins,
  };
}

export function evaluateTimeout(difficultyTier = 'medium') {
  const config = DIFFICULTY_CONFIG[difficultyTier] || DIFFICULTY_CONFIG.medium;
  return {
    outcome: 'timeout',
    isCorrect: false,
    hitType: 'none',
    playerDamageDealt: 0,
    playerDamageTaken: Math.round(config.monsterDmg * 1.2), // Timeout penalty
    timeTaken: config.timeLimit,
    streak: 0,
    scoreGained: 0,
    xpGained: 0,
    coinsGained: 0,
  };
}
