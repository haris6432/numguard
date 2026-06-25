import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';

import numbersRouter from './routes/numbers.js';
import authRouter from './routes/auth.js';
import { generalLimiter } from './middleware/rateLimiters.js';

const app = express();
const PORT = process.env.PORT || 4000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Trust the first proxy hop (needed when deployed behind a reverse proxy / load
// balancer, e.g. Render, Railway, Nginx) so req.ip reflects the real client IP
// rather than the proxy's, which matters for rate limiting to work correctly.
app.set('trust proxy', 1);

app.use(helmet());

// CORS: restrict to known frontend origins. In development, allow localhost
// dev ports; in production, ONLY allow the domains listed in ALLOWED_ORIGINS.
const allowedOrigins = (process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://localhost:5000')
  .split(',')
  .map(o => o.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    // Allow requests with no origin (mobile apps, curl, server-to-server) --
    // browser-based CSRF-style attacks always carry an Origin header, so this
    // is safe and necessary for the Android app to be able to call the API.
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error('Not allowed by CORS'));
  },
}));

app.use(express.json({ limit: '50kb' })); // small limit -- this API never needs large payloads

app.use('/api/', generalLimiter);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/numbers', numbersRouter);
app.use('/api/auth', authRouter);

app.use((req, res) => res.status(404).json({ error: 'Not found.' }));

// Centralized error handler. Never leak stack traces or internal error details
// to the client -- log full detail server-side only.
app.use((err, req, res, next) => {
  console.error(err);
  if (err.message === 'Not allowed by CORS') {
    return res.status(403).json({ error: 'Request not allowed from this origin.' });
  }
  res.status(500).json({ error: 'Something went wrong on our end. Please try again.' });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`NumGuard API running on http://localhost:${PORT} [${NODE_ENV}]`);
});
