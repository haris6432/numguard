// Turns raw report counts into a 0-100 spam score and a human label.
// Simple, transparent logic on purpose -- easy for you to tune later as real data comes in.

const CATEGORY_WEIGHTS = {
  scam: 10,
  fraud: 10,
  robocall: 6,
  telemarketer: 4,
  delivery: 1,   // often legitimate, low weight
  other: 3
};

export function computeSpamScore(categories, totalReports) {
  if (!totalReports) return { score: 0, label: 'No reports yet' };

  let weighted = 0;
  for (const [cat, count] of Object.entries(categories)) {
    weighted += (CATEGORY_WEIGHTS[cat] || 3) * count;
  }

  // Normalize: more reports = more confidence, weighted categories push score up
  const raw = weighted / totalReports; // average weight per report (max ~10)
  const confidenceBoost = Math.min(totalReports / 5, 1); // ramps up to full confidence at 5+ reports
  let score = Math.round((raw / 10) * 100 * (0.4 + 0.6 * confidenceBoost));
  score = Math.max(0, Math.min(100, score));

  let label;
  if (score >= 75) label = 'Likely Scam/Spam';
  else if (score >= 45) label = 'Suspicious';
  else if (score >= 20) label = 'Low Risk';
  else label = 'Likely Safe';

  return { score, label };
}
