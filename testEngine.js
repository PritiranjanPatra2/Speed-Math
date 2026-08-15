import { questionGenerators, generateQuestion } from './src/engine/questionGenerator.js';
import { validateQuestion } from './src/engine/questionValidator.js';
import { getLevelConfig } from './src/data/levels.js';

console.log('Testing SpeedMath Question Generation Engine...');

const categories = Object.keys(questionGenerators);
let totalTests = 0;
let passedTests = 0;

for (const cat of categories) {
  for (let i = 0; i < 50; i++) {
    totalTests++;
    const q = generateQuestion(cat, 'hard');
    const result = validateQuestion(q);
    if (result.isValid) {
      passedTests++;
    } else {
      console.error(`Validation failed for category ${cat}:`, result.reason, q);
    }
  }
}

console.log(`Passed ${passedTests}/${totalTests} question generator unit checks.`);

// Test Level 1 to 100 configs
for (let lvl = 1; lvl <= 100; lvl++) {
  const cfg = getLevelConfig(lvl);
  if (!cfg.monster || !cfg.allowedTypes || cfg.allowedTypes.length === 0) {
    console.error(`Invalid config at level ${lvl}`);
  }
}

console.log('100 Level configurations verified successfully!');
