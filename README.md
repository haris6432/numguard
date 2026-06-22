# NumGuard — Free Spam/Scam Number Lookup & Reporting

A free, community-powered website for checking unknown phone numbers and reporting
spam/scam/fraud calls. Built for the Pakistani market, no payments, no paywall —
designed to earn money through ads instead.

**Ready to go live? See [DEPLOYMENT.md](./DEPLOYMENT.md) for the complete,
click-by-click guide — GitHub, hosting, domain, and Google AdSense, in order.**

## What's inside

```
numguard/
  backend/      Node.js + Express API (runs on port 4000)
  frontend/     React + Vite website (runs on port 5173 in dev)
  mobile/       React Native + Expo Android/iOS app (shares the same backend)
```

## How it works (read this first)

There is **no legal way to type in a stranger's number and get their name** — that
data isn't publicly available, and any service claiming to offer it is either
illegal (scraped/leaked data) or fake. What I built instead is the model real
products like Truecaller and Hiya actually use at the start: a **community
reporting database**. Anyone can report a number as scam/fraud/robocall/telemarketer,
with an optional comment. The more reports a number gets, the more useful the
lookup becomes for the next person. This is legal, sustainable, and genuinely
useful — and it's the same starting point that became multi-million-user products.

## Running it locally

### 1. Backend

```bash
cd backend
npm install
npm run seed     # adds a few sample numbers so the site isn't empty on first run
npm start
```

Runs on `http://localhost:4000`. Health check: `http://localhost:4000/api/health`

### 2. Frontend

```bash
cd frontend
npm install
npm run dev
```

Runs on `http://localhost:5173`. Open it in your browser.

The frontend talks to the backend at `http://localhost:4000/api` by default. To
change this (e.g. once deployed), create `frontend/.env`:

```
VITE_API_BASE=https://your-backend-domain.com/api
```

### 3. Mobile app (Android, and iOS later)

```bash
cd mobile
npm install
npx expo start
```

Scan the QR code with the **Expo Go** app on your Android phone to test it
instantly. See [mobile/MOBILE_DEPLOYMENT.md](./mobile/MOBILE_DEPLOYMENT.md) for
the complete path from testing to a real Play Store listing.

## Features built

- **Search any number** — no login required. Shows spam score (0-100), category
  breakdown (scam/fraud/robocall/telemarketer/delivery/other), and all community
  comments.
- **Report a number** — no login required either. Optional name field for
  anonymous reporting, or your account name if logged in.
- **Most Reported page** — a leaderboard of the worst offenders, sorted by report count.
- **Live ticker on homepage** — shows recent (masked) reports so visitors immediately
  see the tool is active and trustworthy.
- **Free accounts** — only needed if you want your name attached to reports or to
  subscribe to alerts on a specific number. Everything else works without one.
- **Rate limiting** — basic protection so the report endpoint can't be spammed/abused
  by scripts on day one.
- **Phone number normalization** — `03001234567`, `+923001234567`, `0300-123-4567`
  all match to the same record, which is the single most important thing for the
  reporting system to actually work.

## How it earns money (your model: free for everyone, ad-supported)

1. **Google AdSense** — `AdSlot` components are already placed on the homepage and
   number detail page. Once you have an AdSense account, replace the placeholder
   `<div>` in `frontend/src/components/AdSlot.jsx` with your real `<ins>` ad tag.
   High lookup-to-result page flow (search → result → search again) generates good
   pageviews per session, which is what ad networks pay for.
2. **Direct sponsor banners** — once you have traffic, telecom-adjacent businesses
   (VPNs, call-blocking apps/hardware, SIM/eSIM resellers) will often pay more
   directly than AdSense for a banner slot — the ad slots are already there to swap in.
3. **B2B API (future)** — call centers and businesses sometimes want to bulk-check
   numbers against a spam list. You could charge businesses (not the public) for API
   access later, without ever putting up a wall for regular users.
4. **Optional "Support us" donation button** — low effort add-on once you have a
   loyal user base.

## Security measures already built in

- **Helmet** — sets all standard security HTTP headers (CSP, HSTS, X-Frame-Options,
  nosniff, etc.) automatically on every response.
- **Restricted CORS** — only requests from domains listed in `ALLOWED_ORIGINS` are
  accepted from a browser. Update this env variable with your real domain before
  deploying.
- **Input validation on every endpoint** — using express-validator. Bad input
  (invalid emails, oversized text, wrong categories) is rejected with a clear
  message before it ever reaches your data layer.
- **XSS protection** — all free-text fields (comments, names) are sanitized,
  stripping HTML tags and script-like content before storage.
- **Rate limiting in three tiers**:
  - General API traffic: 100 requests/minute per IP
  - Login/signup: 10 attempts per 15 minutes per IP (slows brute-force attacks)
  - Reporting a number: 8 reports/minute per IP, plus a stricter 3/minute
    per-source guard to stop one source from flooding a single number's score
- **Password security** — bcrypt with cost factor 12, minimum 8 characters enforced.
- **Anti account-enumeration** — login and signup return identical, generic error
  messages whether an email exists or not, and login runs a constant-time-ish
  comparison even for non-existent accounts, so timing can't be used to guess
  which emails are registered.
- **JWT secret fails closed** — the server will refuse to start in production
  (`NODE_ENV=production`) if `JWT_SECRET` isn't set, instead of silently running
  with a guessable default.
- **Small request body limit** (50kb) — this API never needs large payloads, so
  this blocks a class of payload-flooding attacks by default.

No system is "unhackable" — anyone who tells you that is selling something. What's
built here follows the same baseline practices used by real production APIs:
validate everything, sanitize everything, rate-limit everything, fail closed on
missing secrets, and never leak internal errors to users. Keep dependencies
updated (`npm audit` periodically) and this will hold up well for normal use and
normal abuse attempts.

## What you need to do before going live

1. **Get a domain** (e.g. numguard.pk or similar) and hosting:
   - Backend: any Node host (Railway, Render, a VPS, etc.)
   - Frontend: Vercel/Netlify (just point it at your built `frontend/dist` folder,
     or let them build it directly from the repo)
2. **Swap the JSON file storage for a real database before heavy traffic.** The
   backend currently uses a JSON file (`backend/data/db.json`) via lowdb — this is
   intentional for an easy zero-setup start, and is genuinely fine for your first
   weeks/months. Before you get serious traffic, move to Postgres or MongoDB (I can
   help with that migration when you're ready — the route files won't need much
   rewriting since the logic is isolated from storage).
3. **Set real environment variables in production.** Create `backend/.env` with:
   ```
   PORT=4000
   NODE_ENV=production
   JWT_SECRET=some-long-random-string-here
   ALLOWED_ORIGINS=https://yourdomain.com
   ```
   `NODE_ENV=production` is important — it activates the fail-closed JWT_SECRET
   check described above. Generate a strong secret with:
   ```
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
4. **Add your AdSense code** once approved (see above).
5. **Add a privacy policy and terms page.** Required by AdSense, and good practice
   since you're handling phone numbers and user reports. I can draft these for you
   in plain English/Urdu when you're ready.
6. **Moderate reports.** As traffic grows, add a simple admin view to delete
   false/abusive reports — I can build this next if you want it.

## What I'd build next, in order of priority

1. Simple admin panel to moderate/delete bad reports
2. SMS-based reporting (so people can report by texting a short code — bigger reach
   in Pakistan than requiring app/web access)
3. Migration from JSON file to Postgres once you're past a few thousand numbers
4. iOS version of the app, once you're ready for the $99/year Apple Developer fee

Just tell me which one to do next and I'll keep building.
