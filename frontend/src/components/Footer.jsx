import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer style={styles.footer}>
      <div style={styles.inner}>
        <div style={styles.cols}>
          <div>
            <div style={styles.brand}>NumGuard</div>
            <p style={styles.tagline}>
              A free, community-built directory of spam and scam numbers in Pakistan.
              Built by the people who get the calls, for the people who get the calls.
            </p>
          </div>
          <div>
            <div style={styles.colTitle}>Product</div>
            <Link to="/" style={styles.colLink}>Look up a number</Link>
            <Link to="/reported" style={styles.colLink}>Most reported numbers</Link>
          </div>
          <div>
            <div style={styles.colTitle}>Legal</div>
            <Link to="/privacy" style={styles.colLink}>Privacy policy</Link>
            <Link to="/terms" style={styles.colLink}>Terms of service</Link>
          </div>
        </div>
        <div style={styles.bottom}>
          <span>© {new Date().getFullYear()} NumGuard. Always free for everyone.</span>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    borderTop: '1px solid var(--line)',
    background: 'var(--paper-dim)',
    marginTop: 'auto',
  },
  inner: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '48px 24px 28px',
  },
  cols: {
    display: 'grid',
    gridTemplateColumns: '2fr 1fr 1fr',
    gap: 32,
  },
  brand: {
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: 20,
    marginBottom: 10,
  },
  tagline: {
    fontSize: 14,
    color: 'var(--text-muted)',
    lineHeight: 1.6,
    maxWidth: 360,
  },
  colTitle: {
    fontSize: 13,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.04em',
    color: 'var(--text-muted)',
    marginBottom: 12,
  },
  colLink: {
    display: 'block',
    fontSize: 14,
    color: 'var(--ink-soft)',
    marginBottom: 8,
  },
  bottom: {
    borderTop: '1px solid var(--line)',
    marginTop: 32,
    paddingTop: 20,
    fontSize: 13,
    color: 'var(--text-muted)',
  },
};
