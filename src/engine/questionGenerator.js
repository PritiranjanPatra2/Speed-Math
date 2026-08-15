// Comprehensive Banking Speed Math Question Generator
import { generateDistractors } from './distractorGenerator.js';

function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

export const questionGenerators = {
  // 1. ADDITION
  addition(difficulty) {
    let a, b, c;
    if (difficulty === 'tutorial') {
      a = pickRandom([10, 15, 20, 25, 30, 40, 50]);
      b = pickRandom([5, 10, 15, 20, 25]);
      return {
        prompt: `${a} + ${b} = ?`,
        correctAnswer: a + b,
        metadata: { a, b },
      };
    }
    if (difficulty === 'easy') {
      a = randomInt(15, 89);
      b = randomInt(12, 79);
      return {
        prompt: `${a} + ${b} = ?`,
        correctAnswer: a + b,
        metadata: { a, b },
      };
    }
    if (difficulty === 'medium') {
      a = randomInt(125, 680);
      b = randomInt(115, 590);
      return {
        prompt: `${a} + ${b} = ?`,
        correctAnswer: a + b,
        metadata: { a, b },
      };
    }
    // Hard / Expert / Boss: 3 operands or 4-digit numbers
    a = randomInt(340, 990);
    b = randomInt(250, 880);
    c = randomInt(120, 450);
    return {
      prompt: `${a} + ${b} + ${c} = ?`,
      correctAnswer: a + b + c,
      metadata: { a, b, c },
    };
  },

  // 2. SUBTRACTION
  subtraction(difficulty) {
    let a, b;
    if (difficulty === 'easy' || difficulty === 'tutorial') {
      a = randomInt(45, 99);
      b = randomInt(12, a - 5);
    } else if (difficulty === 'medium') {
      // 1000 - X or 3-digit subtractions
      if (Math.random() > 0.5) {
        a = 1000;
        b = randomInt(235, 789);
      } else {
        a = randomInt(450, 995);
        b = randomInt(150, a - 40);
      }
    } else {
      // Hard / Expert: 4-digit or multiple subtractions
      a = randomInt(1200, 3500);
      b = randomInt(340, 980);
    }
    return {
      prompt: `${a} − ${b} = ?`,
      correctAnswer: a - b,
      metadata: { a, b },
    };
  },

  // 3. MULTIPLICATION
  multiplication(difficulty) {
    let a, b;
    if (difficulty === 'easy' || difficulty === 'tutorial') {
      // 1-digit × 2-digit or special ×5, ×11
      a = randomInt(12, 35);
      b = pickRandom([4, 5, 6, 8, 9, 11, 12]);
    } else if (difficulty === 'medium') {
      // Vedic 2-digit (e.g. 47 × 23, 48 × 25, 96 × 15)
      const specialTypes = [
        () => ({ a: randomInt(24, 88), b: 25 }),
        () => ({ a: randomInt(15, 65), b: 15 }),
        () => ({ a: randomInt(21, 59), b: randomInt(11, 29) }),
      ];
      const selected = pickRandom(specialTypes)();
      a = selected.a;
      b = selected.b;
    } else {
      // Hard / Expert / Boss: 125 × 16, 3-digit × 2-digit
      if (Math.random() > 0.5) {
        a = pickRandom([125, 250, 375]);
        b = pickRandom([8, 12, 16, 24, 32]);
      } else {
        a = randomInt(45, 98);
        b = randomInt(25, 65);
      }
    }
    return {
      prompt: `${a} × ${b} = ?`,
      correctAnswer: a * b,
      metadata: { a, b },
    };
  },

  // 4. DIVISION
  division(difficulty) {
    let divisor, quotient;
    if (difficulty === 'easy' || difficulty === 'tutorial') {
      divisor = pickRandom([6, 7, 8, 9, 12, 15]);
      quotient = randomInt(8, 25);
    } else if (difficulty === 'medium') {
      divisor = pickRandom([14, 16, 18, 24, 25, 32]);
      quotient = randomInt(12, 45);
    } else {
      divisor = pickRandom([24, 28, 36, 45, 48, 54, 64]);
      quotient = randomInt(25, 85);
    }
    const dividend = divisor * quotient;
    return {
      prompt: `${dividend} ÷ ${divisor} = ?`,
      correctAnswer: quotient,
      metadata: { dividend, divisor },
    };
  },

  // 5. SQUARES
  squares(difficulty) {
    let base;
    if (difficulty === 'easy' || difficulty === 'tutorial') {
      // 5-ending or standard 11-25
      base = pickRandom([12, 13, 14, 15, 16, 20, 25, 30]);
    } else if (difficulty === 'medium') {
      // 25, 35, 45, 55, 65, 75, 85, 95 or base-50 (41-59)
      base = pickRandom([25, 35, 45, 55, 65, 75, 85, 95, 48, 52, 54, 56]);
    } else {
      // 61 to 99
      base = randomInt(31, 99);
    }
    return {
      prompt: `${base}² = ?`,
      correctAnswer: base * base,
      metadata: { base },
    };
  },

  // 6. CUBES
  cubes(difficulty) {
    let base;
    if (difficulty === 'easy') {
      base = pickRandom([2, 3, 4, 5, 6, 10]);
    } else if (difficulty === 'medium') {
      base = pickRandom([7, 8, 9, 11, 12, 15, 20]);
    } else {
      base = pickRandom([13, 14, 16, 17, 18, 19, 21, 25]);
    }
    return {
      prompt: `${base}³ = ?`,
      correctAnswer: Math.pow(base, 3),
      metadata: { base },
    };
  },

  // 7. SQUARE ROOTS
  square_roots(difficulty) {
    let root;
    if (difficulty === 'easy') {
      root = pickRandom([12, 13, 14, 15, 16, 18, 20, 25]);
    } else if (difficulty === 'medium') {
      root = pickRandom([17, 19, 21, 22, 23, 24, 26, 27, 28, 29, 31, 35]);
    } else {
      root = randomInt(32, 75);
    }
    const val = root * root;
    return {
      prompt: `√${val} = ?`,
      correctAnswer: root,
      metadata: { root, val },
    };
  },

  // 8. PERCENTAGES
  percentage(difficulty) {
    let pct, num, ans;
    if (difficulty === 'easy') {
      pct = pickRandom([10, 20, 25, 50]);
      num = randomInt(4, 30) * (100 / pct);
      ans = (pct / 100) * num;
    } else if (difficulty === 'medium') {
      // 15%, 35%, 45%, 12.5% (1/8), 37.5% (3/8)
      const special = pickRandom([
        { pctStr: '12.5%', frac: 1 / 8, baseMult: 8 },
        { pctStr: '37.5%', frac: 3 / 8, baseMult: 8 },
        { pctStr: '15%', frac: 0.15, baseMult: 20 },
        { pctStr: '35%', frac: 0.35, baseMult: 20 },
        { pctStr: '25%', frac: 0.25, baseMult: 4 },
      ]);
      const mult = randomInt(4, 25);
      num = special.baseMult * mult;
      ans = Math.round(special.frac * num);
      return {
        prompt: `${special.pctStr} of ${num} = ?`,
        correctAnswer: ans,
        metadata: { pct: special.pctStr, num },
      };
    } else {
      // 16.66% (1/6), 62.5% (5/8), 87.5% (7/8), 75%
      const special = pickRandom([
        { pctStr: '16.66%', frac: 1 / 6, baseMult: 6 },
        { pctStr: '62.5%', frac: 5 / 8, baseMult: 8 },
        { pctStr: '87.5%', frac: 7 / 8, baseMult: 8 },
        { pctStr: '45%', frac: 0.45, baseMult: 20 },
        { pctStr: '65%', frac: 0.65, baseMult: 20 },
      ]);
      const mult = randomInt(6, 30);
      num = special.baseMult * mult;
      ans = Math.round(special.frac * num);
      return {
        prompt: `${special.pctStr} of ${num} = ?`,
        correctAnswer: ans,
        metadata: { pct: special.pctStr, num },
      };
    }
    return {
      prompt: `${pct}% of ${num} = ?`,
      correctAnswer: ans,
      metadata: { pct, num },
    };
  },

  // 9. FRACTIONS
  fractions(difficulty) {
    const pairs = [
      { n: 3, d: 5 },
      { n: 7, d: 8 },
      { n: 5, d: 6 },
      { n: 4, d: 7 },
      { n: 5, d: 9 },
      { n: 2, d: 3 },
      { n: 3, d: 4 },
    ];
    const pair = pickRandom(pairs);
    const multiplier = (difficulty === 'easy' ? randomInt(5, 15) : randomInt(15, 60)) * 10;
    const total = pair.d * multiplier;
    const ans = pair.n * multiplier;
    return {
      prompt: `${pair.n}/${pair.d} of ${total} = ?`,
      correctAnswer: ans,
      metadata: { pair, total },
    };
  },

  // 10. RATIO
  ratio(difficulty) {
    const ratioPairs = [
      { r1: 3, r2: 5 },
      { r1: 2, r2: 7 },
      { r1: 4, r2: 5 },
      { r1: 5, r2: 6 },
      { r1: 3, r2: 7 },
    ];
    const r = pickRandom(ratioPairs);
    const sumParts = r.r1 + r.r2;
    const multiplier = randomInt(8, 40) * 5;
    const total = sumParts * multiplier;
    const askFirst = Math.random() > 0.5;
    const ans = (askFirst ? r.r1 : r.r2) * multiplier;
    return {
      prompt: `Divide ${total} in ratio ${r.r1} : ${r.r2}. Find ${askFirst ? 'first' : 'second'} part:`,
      correctAnswer: ans,
      metadata: { total, r, askFirst },
    };
  },

  // 11. AVERAGE
  average(difficulty) {
    const count = difficulty === 'easy' ? 3 : 4;
    const base = randomInt(20, 75);
    const deltas = count === 3 ? [-6, 0, 6] : [-8, -2, 4, 6];
    // Shuffle deltas slightly
    const nums = deltas.map((d) => base + d + randomInt(-2, 2));
    const sum = nums.reduce((acc, v) => acc + v, 0);
    // Adjust last element so sum is divisible by count
    const rem = sum % count;
    nums[0] -= rem;
    const actualSum = nums.reduce((acc, v) => acc + v, 0);
    const ans = actualSum / count;
    return {
      prompt: `Average of ${nums.join(', ')} = ?`,
      correctAnswer: ans,
      metadata: { nums },
    };
  },

  // 12. SIMPLIFICATION (BODMAS)
  simplification(difficulty) {
    if (difficulty === 'easy' || difficulty === 'tutorial') {
      const a = randomInt(15, 50);
      const b = randomInt(4, 12);
      const c = randomInt(3, 8);
      return {
        prompt: `${a} + ${b} × ${c} = ?`,
        correctAnswer: a + b * c,
        metadata: { a, b, c },
      };
    }
    if (difficulty === 'medium') {
      const a = randomInt(100, 250);
      const mult = randomInt(4, 9);
      const b = mult * randomInt(5, 12);
      return {
        prompt: `${a} − ${b} ÷ ${mult} = ?`,
        correctAnswer: a - Math.floor(b / mult),
        metadata: { a, b, mult },
      };
    }
    // Hard / Expert
    const a = randomInt(12, 35);
    const b = pickRandom([5, 10, 15, 20]);
    const c = randomInt(40, 150);
    return {
      prompt: `${a} × ${b} + ${c} = ?`,
      correctAnswer: a * b + c,
      metadata: { a, b, c },
    };
  },

  // 13. APPROXIMATION
  approximation(difficulty) {
    const a = (randomInt(24, 75) + 0.8 + Math.random() * 0.3).toFixed(1);
    const b = (randomInt(10, 30) + 0.1 + Math.random() * 0.2).toFixed(1);
    const roundedA = Math.round(Number(a));
    const roundedB = Math.round(Number(b));
    const ans = roundedA * roundedB;
    return {
      prompt: `${a} × ${b} ≈ ?`,
      correctAnswer: ans,
      metadata: { a, b, roundedA, roundedB },
    };
  },

  // 14. MISSING NUMBER
  missing_number(difficulty) {
    const missing = randomInt(12, 45);
    const factor = pickRandom([12, 15, 16, 20, 24, 25]);
    const prod = missing * factor;
    return {
      prompt: `? × ${factor} = ${prod}`,
      correctAnswer: missing,
      metadata: { missing, factor, prod },
    };
  },

  // 15. MIXED SPEED CALCULATION
  mixed(difficulty) {
    // 25% of 840 + 17^2 or 125 * 16 - 75
    const templates = [
      () => {
        const sq = randomInt(12, 22);
        const mult = randomInt(4, 15) * 4;
        const ans = sq * sq + 0.25 * mult;
        return {
          prompt: `25% of ${mult} + ${sq}² = ?`,
          correctAnswer: ans,
          metadata: { sq, mult },
        };
      },
      () => {
        const a = pickRandom([125, 250]);
        const b = pickRandom([8, 12, 16]);
        const sub = randomInt(45, 120);
        const ans = a * b - sub;
        return {
          prompt: `${a} × ${b} − ${sub} = ?`,
          correctAnswer: ans,
          metadata: { a, b, sub },
        };
      },
      () => {
        const p = randomInt(15, 45);
        const q = randomInt(10, 25);
        const r = randomInt(40, 180);
        return {
          prompt: `${p} × ${q} + ${r} = ?`,
          correctAnswer: p * q + r,
          metadata: { p, q, r },
        };
      }
    ];
    return pickRandom(templates)();
  },
};

export function generateQuestion(category, difficulty = 'medium', history = []) {
  const gen = questionGenerators[category] || questionGenerators.addition;
  let attempts = 0;
  let questionData = null;

  while (attempts < 10) {
    attempts++;
    const generated = gen(difficulty);
    // Ensure no duplicate prompt in current battle session
    if (!history.includes(generated.prompt)) {
      questionData = generated;
      break;
    }
  }

  if (!questionData) {
    questionData = gen(difficulty);
  }

  const { options, correctAnswer } = generateDistractors(
    questionData.correctAnswer,
    category,
    questionData.metadata
  );

  return {
    id: `q_${Date.now()}_${Math.random().toString(36).substr(2, 6)}`,
    category,
    prompt: questionData.prompt,
    correctAnswer,
    options,
    difficulty,
  };
}
