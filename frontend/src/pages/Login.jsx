import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api, setToken, setStoredUser } from '../lib/api';

export default function Login() {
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
      const { token, user } = await api.login({ email, password });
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
        <h1 style={styles.title}>Log in</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <label style={styles.label} htmlFor="email">Email</label>
          <input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={styles.input} />

          <label style={styles.label} htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={styles.input} />

          {error && <p style={styles.error}>{error}</p>}

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Logging in…' : 'Log in'}
          </button>
        </form>
        <p style={styles.footer}>New here? <Link to="/signup" style={styles.link}>Create a free account</Link></p>
      </div>
    </main>
  );
}

const styles = {
  container: { maxWidth: 440, margin: '0 auto', padding: '56px 24px 80px' },
  card: { background: '#fff', border: '1px solid var(--line)', borderRadius: 16, padding: 36 },
  title: { fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 600, margin: '0 0 24px' },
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
