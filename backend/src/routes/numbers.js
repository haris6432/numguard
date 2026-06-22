import express from 'express';
import { body, query } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../data/db.js';
import { normalizeNumber, isValidNumber, maskNumber } from '../utils/phone.js';
import { computeSpamScore } from '../utils/spamScore.js';
import { sanitizeText, sanitizeName } from '../utils/sanitize.js';
import { optionalAuth, requireAuth } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';
import { reportLimiter } from '../middleware/rateLimiters.js';

const router = express.Router();

const VALID_CATEGORIES = ['scam', 'fraud', 'robocall', 'telemarketer', 'delivery', 'other'];

function emptyCategoryCounts() {
  return { scam: 0, fraud: 0, robocall: 0, telemarketer: 0, delivery: 0, other: 0 };
}

function buildNumberSummary(numberRecord) {
  const reports = db.data.reports.filter(r => r.numberId === numberRecord.id);
  const categories = emptyCategoryCounts();
  for (const r of reports) {
    if (categories[r.category] !== undefined) categories[r.category]++;
  }
  const { score, label } = computeSpamScore(categories, reports.length);
  return {
    id: numberRecord.id,
    number: numberRecord.number,
    masked: maskNumber(numberRecord.number),
    totalReports: reports.length,
    categories,
    spamScore: score,
    spamLabel: label,
    firstReported: numberRecord.createdAt
  };
}

// GET /api/numbers/lookup?number=...
// Fully free, no auth required. This is the core product action.
router.get(
  '/lookup',
  optionalAuth,
  [query('number').isString().trim().isLength({ min: 3, max: 30 }).withMessage('Please provide a phone number to check.')],
  handleValidation,
  (req, res) => {
    const normalized = normalizeNumber(req.query.number);
    if (!isValidNumber(normalized)) {
      return res.status(400).json({ error: 'Please enter a valid phone number, e.g. 03001234567 or +923001234567.' });
    }

    const record = db.data.numbers.find(n => n.number === normalized);
    if (!record) {
      return res.json({
        found: false,
        number: normalized,
        masked: maskNumber(normalized),
        message: 'No reports yet for this number. You can be the first to report it if it bothered you.'
      });
    }

    const summary = buildNumberSummary(record);
    const reports = db.data.reports
      .filter(r => r.numberId === record.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 50)
      .map(r => ({
        id: r.id,
        category: r.category,
        comment: r.comment,
        reporterName: r.name || 'Anonymous',
        createdAt: r.createdAt
      }));

    res.json({ found: true, ...summary, reports });
  }
);

// POST /api/numbers/report
// Free, no login required -- but if logged in, attaches the user's name so reports
// carry a little accountability without forcing signup.
router.post(
  '/report',
  reportLimiter,
  optionalAuth,
  [
    body('number').isString().trim().isLength({ min: 3, max: 30 }).withMessage('Please provide a valid phone number.'),
    body('category').isIn(VALID_CATEGORIES).withMessage(`Category must be one of: ${VALID_CATEGORIES.join(', ')}`),
    body('comment').optional({ checkFalsy: true }).isString().isLength({ max: 500 }).withMessage('Comment must be 500 characters or fewer.'),
    body('name').optional({ checkFalsy: true }).isString().isLength({ max: 60 }).withMessage('Name must be 60 characters or fewer.'),
  ],
  handleValidation,
  (req, res) => {
    const { number, category } = req.body;
    const normalized = normalizeNumber(number);

    if (!isValidNumber(normalized)) {
      return res.status(400).json({ error: 'Please enter a valid phone number.' });
    }

    const comment = sanitizeText(req.body.comment, 500);
    const name = req.user ? req.user.name : sanitizeName(req.body.name);

    // Per-number, per-window duplicate guard: stops a single source from inflating
    // one number's score with many rapid-fire identical reports, independent of
    // the general per-IP rate limit above.
    const oneMinuteAgo = Date.now() - 60 * 1000;
    const recentSameSource = db.data.reports.filter(r =>
      r.numberId && r.createdAt && new Date(r.createdAt).getTime() > oneMinuteAgo &&
      ((req.user && r.userId === req.user.id) || (!req.user && r.reporterIp === req.ip))
    );
    if (recentSameSource.length >= 3) {
      return res.status(429).json({ error: 'You are submitting reports too quickly. Please wait a moment and try again.' });
    }

    let record = db.data.numbers.find(n => n.number === normalized);
    if (!record) {
      record = { id: uuidv4(), number: normalized, createdAt: new Date().toISOString() };
      db.data.numbers.push(record);
    }

    const report = {
      id: uuidv4(),
      numberId: record.id,
      userId: req.user ? req.user.id : null,
      reporterIp: req.user ? null : req.ip,
      category,
      comment,
      name,
      createdAt: new Date().toISOString()
    };
    db.data.reports.push(report);
    db.write();

    res.status(201).json({
      message: 'Thank you, your report helps protect others.',
      summary: buildNumberSummary(record)
    });
  }
);

// GET /api/numbers/recent - recent community reports, for homepage "live feed"
router.get('/recent', (req, res) => {
  const recent = db.data.reports
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 20)
    .map(r => {
      const numRecord = db.data.numbers.find(n => n.id === r.numberId);
      return {
        masked: numRecord ? maskNumber(numRecord.number) : 'unknown',
        category: r.category,
        createdAt: r.createdAt
      };
    });
  res.json({ recent });
});

// GET /api/numbers/top-reported - "most reported numbers this week" type listing
router.get('/top-reported', (req, res) => {
  const summaries = db.data.numbers.map(buildNumberSummary)
    .sort((a, b) => b.totalReports - a.totalReports)
    .slice(0, 15);
  res.json({ numbers: summaries });
});

// Account-gated: subscribe to alerts for a specific number (e.g. your own number,
// to know if someone reports it, or a number you keep getting calls from)
router.post(
  '/alert-subscribe',
  requireAuth,
  [body('number').isString().trim().isLength({ min: 3, max: 30 }).withMessage('Please provide a valid phone number.')],
  handleValidation,
  (req, res) => {
    const normalized = normalizeNumber(req.body.number);
    if (!isValidNumber(normalized)) {
      return res.status(400).json({ error: 'Please enter a valid phone number.' });
    }
    const exists = db.data.alertSubs.find(a => a.userId === req.user.id && a.number === normalized);
    if (exists) {
      return res.json({ message: 'You are already subscribed to alerts for this number.' });
    }
    db.data.alertSubs.push({ id: uuidv4(), userId: req.user.id, number: normalized, createdAt: new Date().toISOString() });
    db.write();
    res.status(201).json({ message: 'You will be notified of new reports on this number.' });
  }
);

export default router;
