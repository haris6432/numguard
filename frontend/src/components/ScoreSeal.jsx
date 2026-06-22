function colorForScore(score) {
  if (score >= 75) return 'var(--risk)';
  if (score >= 45) return 'var(--amber-deep)';
  if (score >= 20) return 'var(--amber)';
  return 'var(--safe)';
}

export default function ScoreSeal({ score, label, size = 120 }) {
  const color = colorForScore(score);
  const circumference = 2 * Math.PI * 52;
  const dash = (score / 100) * circumference;

  return (
    <div style={{ ...styles.wrap, width: size, height: size }}>
      <svg viewBox="0 0 120 120" width={size} height={size}>
        <circle cx="60" cy="60" r="52" fill="none" stroke="var(--line)" strokeWidth="6" />
        <circle
          cx="60" cy="60" r="52" fill="none"
          stroke={color} strokeWidth="6" strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference}`}
          transform="rotate(-90 60 60)"
        />
        <text x="60" y="56" textAnchor="middle" fontFamily="var(--font-display)" fontSize="28" fontWeight="700" fill="var(--ink)">
          {score}
        </text>
        <text x="60" y="76" textAnchor="middle" fontFamily="var(--font-body)" fontSize="9" letterSpacing="0.04em" fill="var(--text-muted)">
          / 100
        </text>
      </svg>
      <div style={{ ...styles.label, color }}>{label}</div>
    </div>
  );
}

const styles = {
  wrap: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: 8,
  },
  label: {
    fontSize: 13,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
  },
};
