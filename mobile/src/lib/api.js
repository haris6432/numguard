import AsyncStorage from '@react-native-async-storage/async-storage';

// Point this at your deployed Railway backend before publishing the app.
// During local development with Expo Go on a physical phone, 'localhost'
// won't reach your computer -- use your computer's local network IP instead,
// e.g. http://192.168.1.50:4000/api
const API_BASE = process.env.EXPO_PUBLIC_API_BASE || 'http://localhost:4000/api';

const TOKEN_KEY = 'numguard_token';
const USER_KEY = 'numguard_user';

export async function getToken() {
  return AsyncStorage.getItem(TOKEN_KEY);
}

export async function setToken(token) {
  if (token) await AsyncStorage.setItem(TOKEN_KEY, token);
  else await AsyncStorage.removeItem(TOKEN_KEY);
}

export async function getStoredUser() {
  const raw = await AsyncStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export async function setStoredUser(user) {
  if (user) await AsyncStorage.setItem(USER_KEY, JSON.stringify(user));
  else await AsyncStorage.removeItem(USER_KEY);
}

async function request(path, options = {}) {
  const token = await getToken();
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
