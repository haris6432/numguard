export const colors = {
  ink: '#0F1B2D',
  inkSoft: '#1C2C44',
  paper: '#FAF7F0',
  paperDim: '#F0EBDE',
  amber: '#E8A33D',
  amberDeep: '#C7822A',
  safe: '#3A7D5C',
  risk: '#B0473D',
  line: '#DDD5C4',
  textMuted: '#5C6378',
  white: '#FFFFFF',
};

export function colorForScore(score) {
  if (score >= 75) return colors.risk;
  if (score >= 45) return colors.amberDeep;
  if (score >= 20) return colors.amber;
  return colors.safe;
}

export function categoryColor(cat) {
  if (cat === 'scam' || cat === 'fraud') return colors.risk;
  if (cat === 'robocall' || cat === 'telemarketer') return colors.amberDeep;
  return colors.safe;
}
