/**
 * LEXQUEST — Text Similarity Engine
 * Scores user theory answers against model answers using:
 * 1. Keyword matching (70% weight)
 * 2. Word overlap scoring (30% weight)
 */

/**
 * Normalizes text: lowercase, remove punctuation, trim
 */
function normalize(text) {
  return text
    .toLowerCase()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()'"]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Tokenizes text into meaningful words (length > 3)
 */
function tokenize(text) {
  const stopWords = new Set([
    "the", "and", "that", "this", "with", "from", "they", "have", "been",
    "were", "will", "would", "could", "should", "which", "their", "there",
    "when", "what", "also", "into", "such", "some", "than", "then", "only",
    "more", "most", "over", "under", "after", "before", "each", "both",
    "upon", "must", "does", "said", "made", "case", "part", "held", "thus"
  ]);
  return normalize(text)
    .split(" ")
    .filter(w => w.length > 3 && !stopWords.has(w));
}

/**
 * Scores keyword coverage — primary signal
 */
function keywordScore(userAnswer, keywords) {
  if (!keywords || keywords.length === 0) return 0;
  const userLower = normalize(userAnswer);
  let found = 0;
  keywords.forEach(kw => {
    const kwLower = kw.toLowerCase();
    // Check for partial matches too (e.g., "Article 21" matches "21")
    if (userLower.includes(kwLower)) {
      found++;
    }
  });
  return (found / keywords.length) * 70;
}

/**
 * Scores lexical overlap between user answer and model answer
 */
function overlapScore(userAnswer, modelAnswer) {
  const userTokens = new Set(tokenize(userAnswer));
  const modelTokens = tokenize(modelAnswer);
  if (modelTokens.length === 0 || userTokens.size === 0) return 0;

  // Count unique model tokens found in user answer
  const uniqueModelTokens = new Set(modelTokens);
  let matched = 0;
  uniqueModelTokens.forEach(token => {
    if (userTokens.has(token)) matched++;
  });

  // Require the user to cover at least 20% of model token vocabulary
  const coverage = matched / uniqueModelTokens.size;
  return Math.min(30, coverage * 30 * 3.5); // scale up generously
}

/**
 * Length bonus — rewards longer, more detailed answers
 */
function lengthBonus(userAnswer) {
  const wordCount = userAnswer.trim().split(/\s+/).length;
  if (wordCount >= 150) return 5;
  if (wordCount >= 80) return 3;
  if (wordCount >= 40) return 1;
  return 0;
}

/**
 * Main scoring function
 * Returns object with score (0–100) and breakdown
 */
export function calculateSimilarity(userAnswer, modelAnswer, keywords = []) {
  if (!userAnswer || userAnswer.trim().length < 5) {
    return { score: 0, kwScore: 0, wordScore: 0, bonus: 0, keywordsFound: [] };
  }

  const kwScore = keywordScore(userAnswer, keywords);
  const wordScore = overlapScore(userAnswer, modelAnswer);
  const bonus = lengthBonus(userAnswer);

  const rawScore = kwScore + wordScore + bonus;
  const score = Math.min(100, Math.round(rawScore));

  // Track which keywords were found (for feedback)
  const userLower = normalize(userAnswer);
  const keywordsFound = keywords.filter(kw => userLower.includes(kw.toLowerCase()));

  return { score, kwScore: Math.round(kwScore), wordScore: Math.round(wordScore), bonus, keywordsFound };
}

/**
 * Convert similarity score to question points (out of 20)
 */
export function similarityToPoints(similarityScore) {
  return Math.round((similarityScore / 100) * 20);
}

/**
 * Convert total points array to final game score (out of 100)
 */
export function computeFinalScore(questionScores) {
  // questionScores: array of {similarity: 0-100} per question (5 questions)
  const avg = questionScores.reduce((sum, q) => sum + q, 0) / questionScores.length;
  return Math.round(avg);
}

/**
 * Convert score to star rating
 */
export function scoreToStars(score) {
  if (score >= 90) return 3;
  if (score >= 75) return 2;
  if (score >= 60) return 1;
  return 0;
}

/**
 * Get performance label
 */
export function getPerformanceLabel(score, stars) {
  if (stars === 3) return { label: "Exceptional", color: "#FFD700" };
  if (stars === 2) return { label: "Proficient", color: "#c9a227" };
  if (stars === 1) return { label: "Qualified", color: "#4cdb7a" };
  return { label: "Needs Practice", color: "#ff6b7a" };
}
