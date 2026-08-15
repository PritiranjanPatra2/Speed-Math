// Intelligent Distractor Generator for Banking Speed Math
// Generates realistic, plausible distractors reflecting common mental math errors

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateDistractors(correctAnswer, type, metadata = {}) {
  const correct = Number(correctAnswer);
  const distractors = new Set();
  const isInteger = Number.isInteger(correct);

  // Technique 1: Off-by-Ten / Off-by-Hundred (common carry-over mistakes)
  if (Math.abs(correct) >= 50) {
    distractors.add(correct + 10);
    distractors.add(correct - 10);
    distractors.add(correct + 20);
    distractors.add(correct - 20);
    if (Math.abs(correct) >= 200) {
      distractors.add(correct + 100);
      distractors.add(correct - 100);
    }
  }

  // Technique 2: Unit-digit traps (same last digit or off-by-one last digit)
  if (isInteger) {
    distractors.add(correct + 1);
    distractors.add(correct - 1);
    distractors.add(correct + 2);
    distractors.add(correct - 2);
    distractors.add(correct + 5);
    distractors.add(correct - 5);

    // Swap last two digits if 2+ digits (e.g. 1081 -> 1018)
    const str = Math.abs(correct).toString();
    if (str.length >= 2) {
      const chars = str.split('');
      const len = chars.length;
      const temp = chars[len - 1];
      chars[len - 1] = chars[len - 2];
      chars[len - 2] = temp;
      const swapped = (correct < 0 ? -1 : 1) * parseInt(chars.join(''), 10);
      if (swapped !== correct && swapped > 0) {
        distractors.add(swapped);
      }
    }
  } else {
    // Decimal distractors
    distractors.add(Number((correct + 0.5).toFixed(1)));
    distractors.add(Number((correct - 0.5).toFixed(1)));
    distractors.add(Number((correct + 1.0).toFixed(1)));
    distractors.add(Number((correct - 1.0).toFixed(1)));
    distractors.add(Number((correct + 0.1).toFixed(1)));
    distractors.add(Number((correct - 0.1).toFixed(1)));
  }

  // Specific distractors based on question type
  if (type === 'multiplication' && metadata.a && metadata.b) {
    // Vedic error: miscalculating cross product
    const lastDigitsProd = (metadata.a % 10) * (metadata.b % 10);
    distractors.add(correct + (lastDigitsProd % 10));
    distractors.add(correct - (lastDigitsProd % 10));
  } else if (type === 'squares' && metadata.base) {
    // Near squares error (e.g. (n-1)^2 or (n+1)^2)
    distractors.add(Math.pow(metadata.base - 1, 2));
    distractors.add(Math.pow(metadata.base + 1, 2));
    distractors.add(Math.pow(metadata.base - 5, 2));
    distractors.add(Math.pow(metadata.base + 5, 2));
  } else if (type === 'square_roots' && metadata.root) {
    distractors.add(metadata.root - 1);
    distractors.add(metadata.root + 1);
    distractors.add(metadata.root - 2);
    distractors.add(metadata.root + 2);
    distractors.add(metadata.root + 10);
    distractors.add(metadata.root - 10);
  } else if (type === 'percentage') {
    // Misapplying 10% vs 20% or 1/8 vs 1/6
    distractors.add(Math.round(correct * 1.1));
    distractors.add(Math.round(correct * 0.9));
    distractors.add(Math.round(correct * 1.25));
    distractors.add(Math.round(correct * 0.75));
  }

  // Clean candidates: exclude original correct value and negative/zero if problem is positive
  const candidates = Array.from(distractors).filter(
    (val) => val !== correct && (correct <= 0 || val > 0) && !isNaN(val)
  );

  // Pick 3 unique plausible distractors closest to correct
  candidates.sort((a, b) => Math.abs(a - correct) - Math.abs(b - correct));

  const chosenDistractors = [];
  for (const c of candidates) {
    if (!chosenDistractors.includes(c) && c !== correct) {
      chosenDistractors.push(c);
    }
    if (chosenDistractors.length === 3) break;
  }

  // Fallback if not enough unique options
  let offset = 3;
  while (chosenDistractors.length < 3) {
    const fallback = correct + offset;
    if (fallback !== correct && !chosenDistractors.includes(fallback) && fallback > 0) {
      chosenDistractors.push(fallback);
    }
    offset = offset > 0 ? -offset - 2 : -offset + 3;
  }

  const allOptions = shuffle([correct, ...chosenDistractors]);

  return {
    options: allOptions,
    correctAnswer: correct,
  };
}
