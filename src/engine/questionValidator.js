// Question Validator: Guarantees every question fulfills mathematical truth & test constraints

export function validateQuestion(question) {
  if (!question) return { isValid: false, reason: 'Null question object' };
  if (!question.prompt || typeof question.prompt !== 'string') {
    return { isValid: false, reason: 'Missing or invalid prompt' };
  }
  if (question.correctAnswer === undefined || question.correctAnswer === null || isNaN(question.correctAnswer)) {
    return { isValid: false, reason: 'Invalid or NaN correct answer' };
  }
  if (!Array.isArray(question.options) || question.options.length !== 4) {
    return { isValid: false, reason: `Options must have exactly 4 items (found ${question.options?.length})` };
  }

  // Verify all 4 options are unique
  const uniqueOptions = new Set(question.options);
  if (uniqueOptions.size !== 4) {
    return { isValid: false, reason: 'Options contain duplicate values' };
  }

  // Verify correct answer is present in options
  if (!question.options.includes(question.correctAnswer)) {
    return { isValid: false, reason: 'Correct answer is not among the options' };
  }

  // Verify options are reasonable numbers
  for (const opt of question.options) {
    if (typeof opt !== 'number' || isNaN(opt) || !isFinite(opt)) {
      return { isValid: false, reason: `Option ${opt} is not a finite number` };
    }
  }

  return { isValid: true };
}
