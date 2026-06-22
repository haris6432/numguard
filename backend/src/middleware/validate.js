import { validationResult } from 'express-validator';

// Runs after a chain of express-validator checks. If anything failed validation,
// responds with the first error in plain language instead of leaking internal
// field names or validator library details to the client.
export function handleValidation(req, res, next) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ error: errors.array()[0].msg });
  }
  next();
}
