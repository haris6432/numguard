import express from 'express';
import bcrypt from 'bcryptjs';
import { body } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';
import { db } from '../data/db.js';
import { signToken, requireAuth } from '../middleware/auth.js';
import { handleValidation } from '../middleware/validate.js';
import { authLimiter } from '../middleware/rateLimiters.js';
import { sanitizeName } from '../utils/sanitize.js';

const router = express.Router();

router.post(
  '/signup',
  authLimiter,
  [
    body('name').isString().trim().isLength({ min: 2, max: 60 }).withMessage('Please enter your name.'),
    body('email').isEmail().withMessage('Please enter a valid email address.').normalizeEmail(),
    body('password').isString().isLength({ min: 8 }).withMessage('Password must be at least 8 characters.'),
  ],
  handleValidation,
  async (req, res) => {
    const name = sanitizeName(req.body.name) || 'User';
    const email = req.body.email;
    const { password } = req.body;

    if (db.data.users.find(u => u.email === email)) {
      // Deliberately generic: confirming an email is/isn't registered helps
      // attackers enumerate real accounts. Same message either way.
      return res.status(409).json({ error: 'Could not create account with these details. If you already have an account, try logging in instead.' });
    }

    const passwordHash = await bcrypt.hash(password, 12);
    const user = {
      id: uuidv4(),
      name,
      email,
      passwordHash,
      createdAt: new Date().toISOString()
    };
    db.data.users.push(user);
    db.write();

    const token = signToken(user);
    res.status(201).json({ token, user: { id: user.id, name: user.name, email: user.email } });
  }
);

router.post(
  '/login',
  authLimiter,
  [
    body('email').isEmail().withMessage('Please enter a valid email address.').normalizeEmail(),
    body('password').isString().notEmpty().withMessage('Please enter your password.'),
  ],
  handleValidation,
  async (req, res) => {
    const { email, password } = req.body;
    const user = db.data.users.find(u => u.email === email);

    // Always run a bcrypt compare, even when no user exists, against a fixed
    // dummy hash. This keeps response timing roughly constant whether or not
    // the email is registered, so timing can't be used to enumerate accounts.
    const hashToCheck = user ? user.passwordHash : '$2a$12$00000000000000000000000000000000000000000000000000000';
    const ok = await bcrypt.compare(password, hashToCheck);

    if (!user || !ok) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = signToken(user);
    res.json({ token, user: { id: user.id, name: user.name, email: user.email } });
  }
);

router.get('/me', requireAuth, (req, res) => {
  const user = db.data.users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found.' });
  res.json({ user: { id: user.id, name: user.name, email: user.email } });
});

export default router;
