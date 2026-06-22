const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api';

function getToken() {
  return localStorage.getItem('numguard_token');
}

export function setToken(token) {
  if (token) localStorage.setItem('numguard_token', token);
  else localStorage.removeItem('numguard_token');
}

export function getStoredUser() {
  const raw = localStorage.getItem('numguard_user');
  return raw ? JSON.parse(raw) : null;
}

export function setStoredUser(user) {
  if (user) localStorage.setItem('numguard_user', JSON.stringify(user));
  else localStorage.removeItem('numguard_user');
}

async function request(path, options = {}) {
  const token = getToken();
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${API_BASE}${path}`, { ...options, headers });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Something went wrong. Please try again.');
  }
  return data;
}

export const api = {
  lookup: (number) => request(`/numbers/lookup?number=${encodeURIComponent(number)}`),
  report: (payload) => request('/numbers/report', { method: 'POST', body: JSON.stringify(payload) }),
  recent: () => request('/numbers/recent'),
  topReported: () => request('/numbers/top-reported'),
  alertSubscribe: (number) => request('/numbers/alert-subscribe', { method: 'POST', body: JSON.stringify({ number }) }),
  signup: (payload) => request('/auth/signup', { method: 'POST', body: JSON.stringify(payload) }),
  login: (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) }),
  me: () => request('/auth/me'),
};
