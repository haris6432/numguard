import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getStoredUser, setToken, setStoredUser } from '../lib/api';

export default function Header() {
  const [user, setUser] = useState(getStoredUser());
  const navigate = useNavigate();

  useEffect(() => {
    const onStorage = () => setUser(getStoredUser());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  function logout() {
    setToken(null);
    setStoredUser(null);
    setUser(null);
    navigate('/');
  }

  return (
    <header style={styles.header}>
      <div style={styles.inner}>
        <Link to="/" style={styles.brand}>
          <svg width="28" height="28" viewBox="0 0 64 64" aria-hidden="true">
            <path d="M32 4 L58 14 V30 C58 46 47 56 32 60 C17 56 6 46 6 30 V14 Z" fill="var(--ink)" />
            <circle cx="32" cy="28" r="4" fill="var(--amber)" />
            <rect x="29.5" y="34" width="5" height="14" rx="2" fill="var(--amber)" />
          </svg>
          <span style={styles.brandText}>NumGuard</span>
        </Link>

        <nav style={styles.nav}>
          <Link to="/reported" style={styles.navLink}>Most reported</Link>
          {user ? (
            <>
              <span style={styles.userName}>Assalam-o-Alaikum, {user.name.split(' ')[0]}</span>
              <button onClick={logout} style={styles.navButton}>Log out</button>
            </>
          ) : (
            <>
              <Link to="/login" style={styles.navLink}>Log in</Link>
              <Link to="/signup" style={styles.navButtonLink}>Sign up free</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}

const styles = {
  header: {
    borderBottom: '1px solid var(--line)',
    background: 'var(--paper)',
    position: 'sticky',
    top: 0,
    zIndex: 50,
  },
  inner: {
    maxWidth: 1100,
    margin: '0 auto',
    padding: '14px 24px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  brand: {
    display: 'flex',
    alignItems: 'center',
    gap: 10,
  },
  brandText: {
    fontFamily: 'var(--font-display)',
    fontWeight: 600,
    fontSize: 22,
    letterSpacing: '-0.01em',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: 20,
  },
  navLink: {
    fontSize: 15,
    fontWeight: 500,
    color: 'var(--ink-soft)',
  },
  userName: {
    fontSize: 14,
    color: 'var(--text-muted)',
  },
  navButton: {
    background: 'none',
    border: '1px solid var(--line)',
    borderRadius: 8,
    padding: '8px 14px',
    fontSize: 14,
    fontWeight: 500,
    color: 'var(--ink)',
  },
  navButtonLink: {
    background: 'var(--ink)',
    color: 'var(--paper)',
    borderRadius: 8,
    padding: '9px 16px',
    fontSize: 14,
    fontWeight: 600,
  },
};
