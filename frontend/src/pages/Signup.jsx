import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, setToken, setStoredUser } from '../lib/api';

export default function Signup() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { token, user } = await api.signup({ name, email, password });
      setToken(token);
      setStoredUser(user);
      navigate('/');
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Create your free account</h1>
        <p style={styles.subtitle}>
          You don't need an account to search or report numbers — but signing up lets your name
          appear on your reports and lets you set alerts on specific numbers.
        </p>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label} htmlFor="name">Full name</label>
          <input id="name" value={name} onChange={(e) => setName(e.target.value)} required style={styles.input} />

          <label style={styles.label} htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />

          <label style={styles.label} htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} style={styles.input} />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Creating account…' : 'Create free account'}
          </button>
        </form>
        <p style={styles.footer}>Already have an account? <Link to="/login" style={styles.link}>Log in</Link></p>
      </div>
    </main>
  );
}

const styles = {
  container: { maxWidth: 440, margin: '0 auto', padding: '56px 24px 80px' },
  card: { background: '#fff', border: '1px solid var(--line)', borderRadius: 16, padding: 36 },
  title: { fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600, margin: '0 0 10px' },
  subtitle: { fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: 28 },
  form: { display: 'flex', flexDirection: 'column', gap: 6 },
  label: { fontSize: 13, fontWeight: 600, color: 'var(--ink-soft)', marginTop: 10 },
  input: { padding: 12, borderRadius: 10, border: '1px solid var(--line)', fontSize: 15 },
  error: { color: 'var(--risk)', fontSize: 14, marginTop: 4 },
  button: {
    marginTop: 20,
    padding: '14px 20px',
    borderRadius: 10,
    border: 'none',
    background: 'var(--ink)',
    color: 'var(--paper)',
    fontWeight: 700,
    fontSize: 15,
  },
  footer: { textAlign: 'center', fontSize: 14, color: 'var(--text-muted)', marginTop: 20 },
  link: { color: 'var(--amber-deep)', fontWeight: 600 },
};
