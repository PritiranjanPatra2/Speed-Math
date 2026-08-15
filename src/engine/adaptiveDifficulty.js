// Adaptive Difficulty and Weak Area Analysis

export function analyzeWeakAreas(topicStats = {}) {
  const categories = Object.keys(topicStats);
  const evaluated = [];

  for (const cat of categories) {
    const data = topicStats[cat];
    if (data && data.attempts >= 3) {
      const accuracy = (data.correct / data.attempts) * 100;
      const avgTime = data.correct > 0 ? (data.totalTime / data.correct) : 7.0;
      evaluated.push({
        category: cat,
        attempts: data.attempts,
        accuracy: Math.round(accuracy),
        avgTime: Number(avgTime.toFixed(1)),
        // Higher score = weaker topic
        weaknessScore: (100 - accuracy) * 0.7 + Math.min(30, (avgTime / 8) * 30),
      });
    }
  }

  evaluated.sort((a, b) => b.weaknessScore - a.weaknessScore);
  return evaluated;
}

export function getRecommendedWeakAreaBattle(topicStats = {}) {
  const weakAreas = analyzeWeakAreas(topicStats);
  if (weakAreas.length > 0) {
    return weakAreas[0];
  }
  // Default recommendation if not enough data
  return {
    category: 'percentage',
    accuracy: 65,
    avgTime: 5.8,
    weaknessScore: 40,
    attempts: 0,
  };
}
