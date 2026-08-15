import { getMonsterForLevel } from './monsters.js';

export const TOTAL_LEVELS = 100;

export function getLevelConfig(levelNum) {
  const num = Math.max(1, Math.min(TOTAL_LEVELS, levelNum));
  const monster = getMonsterForLevel(num);

  let difficulty = 'easy';
  let allowedTypes = ['addition', 'subtraction'];
  let timeLimit = 8.0;
  let questionsCount = 20;

  if (num === 1) {
    // Level 1: Gentle introductory tutorial
    difficulty = 'tutorial';
    allowedTypes = ['addition'];
    timeLimit = 10.0;
    questionsCount = 10;
  } else if (num <= 5) {
    // Level 2-5: Basic addition and subtraction
    difficulty = 'easy';
    allowedTypes = ['addition', 'subtraction'];
    timeLimit = 8.0;
  } else if (num <= 10) {
    // Level 6-10: Multiplication and division
    difficulty = 'easy';
    allowedTypes = ['addition', 'subtraction', 'multiplication', 'division'];
    timeLimit = 7.5;
  } else if (num <= 20) {
    // Level 11-20: Squares, cubes, square roots
    difficulty = 'medium';
    allowedTypes = ['multiplication', 'division', 'squares', 'cubes', 'square_roots'];
    timeLimit = 7.0;
  } else if (num <= 30) {
    // Level 21-30: Percentages and fractions
    difficulty = 'medium';
    allowedTypes = ['percentage', 'fractions', 'squares', 'multiplication'];
    timeLimit = 6.5;
  } else if (num <= 40) {
    // Level 31-40: Ratio, average, simplification
    difficulty = 'medium';
    allowedTypes = ['ratio', 'average', 'simplification', 'percentage'];
    timeLimit = 6.0;
  } else if (num <= 50) {
    // Level 41-50: Approximation and mixed calculations
    difficulty = 'hard';
    allowedTypes = ['approximation', 'missing_number', 'simplification', 'percentage', 'mixed'];
    timeLimit = 5.5;
  } else if (num <= 70) {
    // Level 51-70: Elite mixed banking calculations
    difficulty = 'hard';
    allowedTypes = ['multiplication', 'division', 'squares', 'percentage', 'simplification', 'approximation', 'mixed'];
    timeLimit = 5.0;
  } else if (num <= 90) {
    // Level 71-90: Expert speed calculations
    difficulty = 'expert';
    allowedTypes = ['percentage', 'fractions', 'squares', 'cubes', 'simplification', 'approximation', 'mixed', 'missing_number'];
    timeLimit = 4.5;
  } else if (num <= 99) {
    // Level 91-99: Extreme speed tests
    difficulty = 'expert';
    allowedTypes = ['multiplication', 'division', 'squares', 'percentage', 'simplification', 'approximation', 'mixed', 'missing_number'];
    timeLimit = 4.0;
  } else {
    // Level 100: The Calculation King Boss Battle
    difficulty = 'boss';
    allowedTypes = ['percentage', 'fractions', 'squares', 'cubes', 'simplification', 'approximation', 'mixed', 'missing_number'];
    timeLimit = 3.5;
    questionsCount = 25;
  }

  return {
    level: num,
    title: num === 100 ? '👑 The Calculation King' : `Battle ${num}: ${monster.name}`,
    monster,
    difficulty,
    allowedTypes,
    timeLimit,
    questionsCount,
    isBoss: num % 10 === 0 || num === 100,
  };
}
