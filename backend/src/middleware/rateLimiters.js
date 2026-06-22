import rateLimit from 'express-rate-limit';

// General API traffic - generous, just stops basic flooding.
export const generalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests, please slow down and try again shortly.' },
});

// Auth endpoints (login/signup) - strict, to slow down brute-force password
// guessing and account-creation spam. Keyed by IP.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many attempts. Please wait 15 minutes before trying again.' },
});

// Reporting a number - moderate. Free and open, but one IP should not be able
// to flood thousands of fake reports a minute and poison the spam scores.
export const reportLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 8,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'You are reporting numbers too quickly. Please wait a moment.' },
});
