import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { api, getStoredUser } from '../lib/api';
import ScoreSeal from '../components/ScoreSeal';
import AdSlot from '../components/AdSlot';

const CATEGORIES = [
  { value: 'scam', label: 'Scam' },
  { value: 'fraud', label: 'Fraud' },
  { value: 'robocall', label: 'Robocall' },
  { value: 'telemarketer', label: 'Telemarketer' },
  { value: 'delivery', label: 'Delivery / Courier' },
  { value: 'other', label: 'Other' },
];

export default function NumberDetail() {
  const { number } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);

  const [category, setCategory] = useState('scam');
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitMsg, setSubmitMsg] = useState('');

  const user = getStoredUser();

  useEffect(() => {
    load();
  }, [number]);

  function load() {
    setLoading(true);
    setError('');
    api.lookup(number)
      .then(setData)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }

  async function handleReport(e) {
    e.preventDefault();
    setSubmitting(true);
    setSubmitMsg('');
    try {
      await api.report({ number, category, comment, name: user ? undefined : name });
      setSubmitMsg('Thank you — your report has been added.');
      setComment('');
      setShowForm(false);
      load();
    } catch (e) {
      setSubmitMsg(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <main style={styles.container}><p style={styles.loading}>Checking records…</p></main>;
  }

  if (error) {
    return (
      <main style={styles.container}>
        <div style={styles.errorBox}>
          <h2 style={styles.errorTitle}>Couldn't check that number</h2>
          <p>{error}</p>
          <Link to="/" style={styles.backLink}>← Try another number</Link>
        </div>
      </main>
    );
  }

  return (
    <main style={styles.container}>
      <Link to="/" style={styles.backLink}>← Check another number</Link>

      <div style={styles.summaryCard}>
        <div style={styles.summaryLeft}>
          <p style={styles.numberLabel}>Number checked</p>
          <p style={styles.numberValue}>{data.masked}</p>
          {data.found ? (
            <p style={styles.reportCount}>{data.totalReports} community report{data.totalReports !== 1 ? 's' : ''}</p>
          ) : (
            <p style={styles.noReports}>{data.message}</p>
          )}
        </div>
        {data.found && (
          <ScoreSeal score={data.spamScore} label={data.spamLabel} />
        )}
      </div>

      {data.found && (
        <div style={styles.categoryBreakdown}>
          {Object.entries(data.categories).filter(([, v]) => v > 0).map(([cat, count]) => (
            <span key={cat} style={styles.categoryChip}>{cat} · {count}</span>
          ))}
        </div>
      )}

      <div style={styles.reportSection}>
        {!showForm ? (
          <button onClick={() => setShowForm(true)} style={styles.reportButton}>
            This number bothered you? Report it — free, takes 10 seconds
          </button>
        ) : (
          <form onSubmit={handleReport} style={styles.form}>
            <label style={styles.label}>What kind of call or message was this?</label>
            <div style={styles.categoryGrid}>
              {CATEGORIES.map((c) => (
                <button
                  type="button"
                  key={c.value}
                  onClick={() => setCategory(c.value)}
                  style={category === c.value ? styles.catButtonActive : styles.catButton}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <label style={styles.label} htmlFor="comment">Add details (optional)</label>
            <textarea
              id="comment"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did they say? What did they ask for?"
              maxLength={500}
              rows={3}
              style={styles.textarea}
            />

            {!user && (
              <>
                <label style={styles.label} htmlFor="name">Your name (optional, shown with your report)</label>
                <input
                  id="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Leave blank to report anonymously"
                  style={styles.textInput}
                />
              </>
            )}

            <button type="submit" disabled={submitting} style={styles.submitButton}>
              {submitting ? 'Submitting…' : 'Submit report'}
            </button>
            {submitMsg && <p style={styles.submitMsg}>{submitMsg}</p>}
          </form>
        )}
      </div>

      <div style={styles.adWrap}>
        <AdSlot label="Advertisement" height={100} />
      </div>

      {data.found && data.reports?.length > 0 && (
        <div style={styles.commentsSection}>
          <h2 style={styles.commentsTitle}>What people are saying</h2>
          <div style={styles.commentsList}>
            {data.reports.map((r) => (
              <div key={r.id} style={styles.commentCard}>
                <div style={styles.commentHeader}>
                  <span style={styles.commentCategory}>{r.category}</span>
                  <span style={styles.commentMeta}>{r.reporterName} · {new Date(r.createdAt).toLocaleDateString()}</span>
                </div>
                {r.comment && <p style={styles.commentText}>{r.comment}</p>}
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

const styles = {
  container: { maxWidth: 720, margin: '0 auto', padding: '32px 24px 80px' },
  loading: { textAlign: 'center', color: 'var(--text-muted)', padding: '80px 0' },
  backLink: { fontSize: 14, color: 'var(--text-muted)', display: 'inline-block', marginBottom: 24 },
  errorBox: { background: '#fff', border: '1px solid var(--line)', borderRadius: 12, padding: 32, textAlign: 'center' },
  errorTitle: { fontFamily: 'var(--font-display)', fontSize: 22, marginBottom: 8 },
  summaryCard: {
    background: '#fff',
    border: '1px solid var(--line)',
    borderRadius: 16,
    padding: 32,
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 24,
    flexWrap: 'wrap',
  },
  summaryLeft: { flex: 1, minWidth: 200 },
  numberLabel: { fontSize: 13, color: 'var(--text-muted)', marginBottom: 6 },
  numberValue: { fontFamily: 'var(--font-mono)', fontSize: 26, fontWeight: 600, margin: '0 0 10px' },
  reportCount: { fontSize: 15, color: 'var(--ink-soft)', fontWeight: 500 },
  noReports: { fontSize: 15, color: 'var(--safe)', fontWeight: 500, maxWidth: 360 },
  categoryBreakdown: { display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 },
  categoryChip: {
    fontSize: 13,
    fontWeight: 600,
    padding: '6px 12px',
    borderRadius: 20,
    background: 'var(--paper-dim)',
    border: '1px solid var(--line)',
    textTransform: 'capitalize',
  },
  reportSection: { marginTop: 28 },
  reportButton: {
    width: '100%',
    padding: '16px 20px',
    borderRadius: 12,
    border: '2px dashed var(--amber-deep)',
    background: 'none',
    color: 'var(--amber-deep)',
    fontWeight: 600,
    fontSize: 15,
  },
  form: {
    background: '#fff',
    border: '1px solid var(--line)',
    borderRadius: 16,
    padding: 28,
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  label: { fontSize: 13, fontWeight: 600, color: 'var(--ink-soft)', marginTop: 10, marginBottom: 4 },
  categoryGrid: { display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 },
  catButton: {
    padding: '8px 14px',
    borderRadius: 20,
    border: '1px solid var(--line)',
    background: '#fff',
    fontSize: 13,
    fontWeight: 500,
    color: 'var(--ink-soft)',
  },
  catButtonActive: {
    padding: '8px 14px',
    borderRadius: 20,
    border: '1px solid var(--ink)',
    background: 'var(--ink)',
    color: 'var(--paper)',
    fontSize: 13,
    fontWeight: 600,
  },
  textarea: {
    padding: 12,
    borderRadius: 10,
    border: '1px solid var(--line)',
    fontSize: 14,
    resize: 'vertical',
    fontFamily: 'var(--font-body)',
  },
  textInput: {
    padding: 12,
    borderRadius: 10,
    border: '1px solid var(--line)',
    fontSize: 14,
  },
  submitButton: {
    marginTop: 16,
    padding: '14px 20px',
    borderRadius: 10,
    border: 'none',
    background: 'var(--amber)',
    color: 'var(--ink)',
    fontWeight: 700,
    fontSize: 15,
  },
  submitMsg: { fontSize: 14, color: 'var(--safe)', marginTop: 8 },
  adWrap: { marginTop: 32 },
  commentsSection: { marginTop: 40 },
  commentsTitle: { fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 600, marginBottom: 18 },
  commentsList: { display: 'flex', flexDirection: 'column', gap: 12 },
  commentCard: { background: '#fff', border: '1px solid var(--line)', borderRadius: 12, padding: 16 },
  commentHeader: { display: 'flex', justifyContent: 'space-between', marginBottom: 6, flexWrap: 'wrap', gap: 6 },
  commentCategory: { fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: 'var(--amber-deep)' },
  commentMeta: { fontSize: 12, color: 'var(--text-muted)' },
  commentText: { fontSize: 14, lineHeight: 1.5, color: 'var(--ink-soft)', margin: 0 },
};
