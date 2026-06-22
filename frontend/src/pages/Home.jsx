import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';
import AdSlot from '../components/AdSlot';

export default function Home() {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');
  const [recent, setRecent] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    api.recent().then((d) => setRecent(d.recent)).catch(() => {});
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Enter a number to check first.');
      return;
    }
    setError('');
    navigate(`/number/${encodeURIComponent(trimmed)}`);
  }

  return (
    <main>
      <section style={styles.hero}>
        <div style={styles.heroInner}>
          <p style={styles.eyebrow}>Free · No login needed · Built by the community</p>
          <h1 style={styles.headline}>Who's calling?<br />Find out before you answer.</h1>
          <p style={styles.subhead}>
            Search any Pakistani number for spam, scam, and fraud reports shared by people like you.
            See something suspicious? Report it in seconds and help the next person.
          </p>

          <form onSubmit={handleSubmit} style={styles.searchForm}>
            <input
              type="tel"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              placeholder="03XXXXXXXXX or +923XXXXXXXXX"
              style={styles.input}
              aria-label="Phone number to check"
            />
            <button type="submit" style={styles.searchButton}>Check number</button>
          </form>
          {error && <p style={styles.errorText}>{error}</p>}
        </div>
      </section>

      <section style={styles.tickerSection}>
        <div style={styles.sectionInner}>
          <h2 style={styles.tickerTitle}>Reported just now, by people like you</h2>
          {recent.length === 0 ? (
            <p style={styles.emptyTicker}>No reports yet today. Be the first to flag a number.</p>
          ) : (
            <div style={styles.tickerList}>
              {recent.slice(0, 8).map((r, i) => (
                <div key={i} style={styles.tickerRow}>
                  <span style={styles.tickerNumber}>{r.masked}</span>
                  <span style={styles.tickerCategory(categoryColor(r.category))}>{r.category}</span>
                  <span style={styles.tickerTime}>{timeAgo(r.createdAt)}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section style={styles.sectionInner}>
        <AdSlot label="Advertisement" height={120} />
      </section>

      <section style={styles.howSection}>
        <div style={styles.sectionInner}>
          <h2 style={styles.howTitle}>How NumGuard stays trustworthy</h2>
          <div style={styles.howGrid}>
            <div>
              <div style={styles.howNum}>Community reports</div>
              <p style={styles.howText}>Every entry comes from a real call someone received. The more reports a number gets, the clearer the picture.</p>
            </div>
            <div>
              <div style={styles.howNum}>Weighted scoring</div>
              <p style={styles.howText}>Scam and fraud reports weigh heavier than a telemarketer flag, so the score reflects real risk, not just volume.</p>
            </div>
            <div>
              <div style={styles.howNum}>Always free</div>
              <p style={styles.howText}>Looking up and reporting numbers will never cost you anything. No paywalls, no premium tier blocking safety.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function categoryColor(cat) {
  if (cat === 'scam' || cat === 'fraud') return 'var(--risk)';
  if (cat === 'robocall' || cat === 'telemarketer') return 'var(--amber-deep)';
  return 'var(--safe)';
}

function timeAgo(iso) {
  const diff = Math.max(0, Date.now() - new Date(iso).getTime());
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

const styles = {
  hero: {
    background: 'var(--ink)',
    color: 'var(--paper)',
    padding: '88px 24px 96px',
  },
  heroInner: {
    maxWidth: 720,
    margin: '0 auto',
    textAlign: 'center',
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    color: 'var(--amber)',
    marginBottom: 20,
  },
  headline: {
    fontFamily: 'var(--font-display)',
    fontSize: 'clamp(36px, 6vw, 58px)',
    fontWeight: 600,
    lineHeight: 1.08,
    letterSpacing: '-0.01em',
    margin: '0 0 20px',
  },
  subhead: {
    fontSize: 17,
    lineHeight: 1.6,
    color: '#C9CFDB',
    maxWidth: 540,
    margin: '0 auto 36px',
  },
  searchForm: {
    display: 'flex',
    gap: 10,
    maxWidth: 480,
    margin: '0 auto',
  },
  input: {
    flex: 1,
    padding: '16px 18px',
    borderRadius: 10,
    border: 'none',
    fontSize: 17,
    fontFamily: 'var(--font-mono)',
    background: '#fff',
    color: 'var(--ink)',
  },
  searchButton: {
    padding: '16px 24px',
    borderRadius: 10,
    border: 'none',
    background: 'var(--amber)',
    color: 'var(--ink)',
    fontWeight: 700,
    fontSize: 16,
    whiteSpace: 'nowrap',
  },
  errorText: {
    color: 'var(--amber)',
    fontSize: 14,
    marginTop: 12,
  },
  tickerSection: {
    padding: '56px 24px',
    borderBottom: '1px solid var(--line)',
  },
  sectionInner: {
    maxWidth: 1100,
    margin: '0 auto',
  },
  tickerTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 24,
    fontWeight: 600,
    marginBottom: 24,
  },
  emptyTicker: {
    color: 'var(--text-muted)',
    fontSize: 15,
  },
  tickerList: {
    display: 'flex',
    flexDirection: 'column',
    gap: 1,
    border: '1px solid var(--line)',
    borderRadius: 10,
    overflow: 'hidden',
  },
  tickerRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 16,
    padding: '14px 18px',
    background: '#fff',
    borderBottom: '1px solid var(--line)',
  },
  tickerNumber: {
    fontFamily: 'var(--font-mono)',
    fontSize: 15,
    fontWeight: 500,
    minWidth: 150,
  },
  tickerCategory: (color) => ({
    fontSize: 12,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.03em',
    color,
    flex: 1,
  }),
  tickerTime: {
    fontSize: 13,
    color: 'var(--text-muted)',
  },
  howSection: {
    padding: '64px 24px 80px',
  },
  howTitle: {
    fontFamily: 'var(--font-display)',
    fontSize: 28,
    fontWeight: 600,
    marginBottom: 36,
    textAlign: 'center',
  },
  howGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: 36,
  },
  howNum: {
    fontFamily: 'var(--font-display)',
    fontSize: 19,
    fontWeight: 600,
    marginBottom: 10,
    color: 'var(--amber-deep)',
  },
  howText: {
    fontSize: 15,
    lineHeight: 1.6,
    color: 'var(--text-muted)',
  },
};
