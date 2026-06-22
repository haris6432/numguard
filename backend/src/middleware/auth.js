import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;
const NODE_ENV = process.env.NODE_ENV || 'development';

if (!JWT_SECRET) {
  if (NODE_ENV === 'production') {
    // Never start a production server with an unset secret -- this would mean
    // anyone could forge a valid login token. Fail loudly and immediately instead
    // of silently running insecurely.
    console.error('FATAL: JWT_SECRET is not set. Refusing to start in production without it.');
    process.exit(1);
  } else {
    console.warn('WARNING: JWT_SECRET not set. Using an insecure development-only default. Set JWT_SECRET before deploying.');
  }
}

const SECRET = JWT_SECRET || 'dev-only-insecure-secret-do-not-use-in-production';

export function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email, name: user.name }, SECRET, { expiresIn: '30d' });
}

// Attaches req.user if a valid token is present, but never blocks the request.
// This is what lets lookups and browsing work with zero login.
export function optionalAuth(req, res, next) {
  const header = req.headers.authorization;
  if (header && header.startsWith('Bearer ')) {
    try {
      req.user = jwt.verify(header.slice(7), SECRET);
    } catch (e) {
      // invalid/expired token -- just proceed unauthenticated
    }
  }
  next();
}

// Blocks the request if not logged in. Used only for account-specific actions
// (alert subscriptions, viewing your own report history).
export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Login required for this action.' });
  }
  try {
    req.user = jwt.verify(header.slice(7), SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Session expired, please log in again.' });
  }
}
