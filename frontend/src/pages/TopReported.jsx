import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import AdSlot from '../components/AdSlot';

export default function TopReported() {
  const [numbers, setNumbers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.topReported().then((d) => setNumbers(d.numbers)).finally(() => setLoading(false));
  }, []);

  return (
    <main style={styles.container}>
      <h1 style={styles.title}>Most reported numbers</h1>
      <p style={styles.subtitle}>The numbers the community has flagged most often. Updated in real time as new reports come in.</p>

      {loading ? (
        <p style={styles.loading}>Loading…</p>
      ) : numbers.length === 0 ? (
        <p style={styles.loading}>No reports yet. Check a number and be the first to report one.</p>
      ) : (
        <div style={styles.list}>
          {numbers.map((n, i) => (
            <Link key={n.id} to={`/number/${encodeURIComponent(n.number)}`} style={styles.row}>
              <span style={styles.rank}>{i + 1}</span>
              <span style={styles.number}>{n.masked}</span>
              <span style={styles.label(n.spamScore)}>{n.spamLabel}</span>
              <span style={styles.count}>{n.totalReports} report{n.totalReports !== 1 ? 's' : ''}</span>
            </Link>
          ))}
        </div>
      )}

      <div style={styles.adWrap}>
        <AdSlot label="Advertisement" height={120} />
      </div>
    </main>
  );
}

function colorFor(score) {
  if (score >= 75) return 'var(--risk)';
  if (score >= 45) return 'var(--amber-deep)';
  if (score >= 20) return 'var(--amber)';
  return 'var(--safe)';
}

const styles = {
  container: { maxWidth: 760, margin: '0 auto', padding: '40px 24px 80px' },
  title: { fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 600, margin: '0 0 8px' },
  subtitle: { color: 'var(--text-muted)', fontSize: 15, marginBottom: 32, maxWidth: 540 },
  loading: { color: 'var(--text-muted)' },
  list: { display: 'flex', flexDirection: 'column', gap: 1, border: '1px solid var(--line)', borderRadius: 12, overflow: 'hidden' },
  row: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '16px 20px',
    background: '#fff',
    borderBottom: '1px solid var(--line)',
  },
  rank: { fontFamily: 'var(--font-mono)', fontSize: 14, color: 'var(--text-muted)', width: 24 },
  number: { fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600, flex: 1 },
  label: (score) => ({ fontSize: 13, fontWeight: 700, color: colorFor(score), textTransform: 'uppercase' }),
  count: { fontSize: 13, color: 'var(--text-muted)' },
  adWrap: { marginTop: 36 },
};
