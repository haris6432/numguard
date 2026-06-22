# NumGuard — Complete Deployment Guide

This guide assumes you have never deployed a website before. Follow it top to
bottom, in order. Every account below must be created by you personally, using
your own email and (where needed) your own payment card — no one else can do
this step on your behalf, including Claude.

Total cost to get fully live: **roughly $10-15/year** (just the domain — hosting
is free at your starting traffic level).

---

## Part 0 — Fill in your contact email (2 minutes, do this first)

The Privacy Policy and Terms of Service pages are already written for you at
`frontend/src/pages/Privacy.jsx` and `frontend/src/pages/Terms.jsx`. Before
deploying, open each file and replace `[YOUR EMAIL ADDRESS HERE]` with a real
email address you check. Also replace `[DATE YOU PUBLISH THIS]` with today's
date. Both AdSense and Google Play will reject placeholder text like this if
it's still there when they review your site/app.

---

## Part 1 — Put the code on GitHub (15 minutes)

Both Railway and Vercel deploy directly from a GitHub repository, so this is
the first step no matter what.

1. Go to **github.com** and click **Sign up**. Use the same email you plan to
   use for everything else in this guide (Railway, Vercel, AdSense). Using one
   consistent email makes account recovery and management much simpler later.
2. Once logged in, click the **+** icon top-right → **New repository**.
3. Name it `numguard`. Leave it **Public** (required for free hosting tiers on
   some platforms) or **Private** if you prefer — both work with Railway/Vercel.
4. Don't check any of the "Add README" boxes — leave it empty. Click **Create repository**.
5. On your own computer, extract the `numguard.zip` I gave you into a folder.
   Open a terminal/command prompt inside that folder and run:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/numguard.git
   git push -u origin main
   ```
   Replace `YOUR-USERNAME` with your actual GitHub username (shown in the repo URL
   GitHub gives you after step 4).
6. Refresh your GitHub repo page — you should see all the project files there now.

If you get stuck on git commands, tell me the exact error message and I'll walk
you through it.

---

## Part 2 — Deploy the backend on Railway (20 minutes)

1. Go to **railway.app** → **Login** → choose **Login with GitHub** (this links
   it automatically, no separate password to remember).
2. Click **New Project** → **Deploy from GitHub repo** → select your `numguard` repo.
3. Railway will try to detect the project. Since this repo has two folders
   (`backend` and `frontend`), click on the new service it created, go to
   **Settings** tab, and find **Root Directory** — set it to `backend`.
4. Still in Settings, find **Start Command** and confirm it's `npm start` (this
   matches the script already in `backend/package.json`).
5. Go to the **Variables** tab and add these one by one (click **New Variable**
   for each):
   ```
   NODE_ENV = production
   JWT_SECRET = (paste a long random string — see below how to generate one)
   ALLOWED_ORIGINS = https://numguard.vercel.app
   ```
   To generate a strong JWT_SECRET, run this on your computer in any terminal:
   ```bash
   node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
   ```
   Copy the long string it prints and use that as the value.

   Note: you'll come back and update `ALLOWED_ORIGINS` once you know your real
   Vercel URL or custom domain in Part 3 — for now this placeholder is fine.
6. Railway will automatically build and deploy. Once done, go to **Settings** →
   **Networking** → click **Generate Domain**. This gives you a public URL like
   `numguard-backend.up.railway.app` — this is your live API address. Copy it.
7. Test it works: open `https://numguard-backend.up.railway.app/api/health` in
   your browser — you should see `{"status":"ok"}`.

**Free tier note:** Railway gives a free usage allowance every month. For a new
site this is normally enough. If you outgrow it, Railway will tell you and you
can add a payment method for a small monthly fee (a few dollars).

---

## Part 3 — Deploy the website on Vercel (15 minutes)

1. Go to **vercel.com** → **Sign up** → **Continue with GitHub**.
2. Click **Add New** → **Project** → select your `numguard` repo → **Import**.
3. Vercel will ask for the **Root Directory** — click **Edit** and set it to
   `frontend`.
4. Under **Environment Variables**, add:
   ```
   VITE_API_BASE = https://numguard-backend.up.railway.app/api
   ```
   (use the actual Railway URL you copied in Part 2, step 6, with `/api` at the end)
5. Click **Deploy**. Wait 1-2 minutes.
6. Once deployed, Vercel gives you a URL like `numguard.vercel.app`. Open it —
   your website should be live.
7. **Go back to Railway** (Part 2) and update the `ALLOWED_ORIGINS` variable to
   this real Vercel URL, e.g. `https://numguard.vercel.app`. This is what makes
   the CORS protection allow your real website while still blocking everyone else.

Your site is now live on the internet, end to end.

---

## Part 4 — Buy a domain and connect it (20 minutes, ~$10-15/year)

1. Go to **namecheap.com**. Search for a name — try `numguard.pk` or `numguard.com`
   or any name you prefer. `.pk` domains build local trust for a Pakistani
   audience; `.com` is more universal. Either works fine.
2. Buy it (you'll need a payment card). Skip all the upsells (privacy
   protection is usually free/included now, but skip hosting/email add-ons —
   you don't need them).
3. In Vercel, go to your project → **Settings** → **Domains** → enter your new
   domain → follow the instructions Vercel shows you. It will give you DNS
   records (usually a CNAME or A record) to add.
4. Go back to Namecheap → **Domain List** → click **Manage** next to your domain
   → **Advanced DNS** → add the exact records Vercel showed you.
5. DNS changes can take anywhere from a few minutes to a few hours to activate.
   Once it does, your site will be live at your real domain.
6. Update `ALLOWED_ORIGINS` in Railway one more time to include your final domain,
   e.g. `https://numguard.pk,https://numguard.vercel.app` (comma-separated, no spaces).

---

## Part 5 — Google AdSense (this is the earning part)

AdSense approval requires your site to be live, have some real content, and
generally be active for a little while before Google approves it. Don't rush
this — submitting too early can lead to rejection, and reapplying takes time.

1. Make sure your site has been live for at least a few days/weeks with some
   real reports in it (not just empty pages).
2. Go to **google.com/adsense** → **Get started** → sign in with your Google
   account (use a real, established Google account — brand new Gmail accounts
   are sometimes viewed with more suspicion).
3. Enter your website URL (your real domain from Part 4).
4. Google will give you a snippet of code to add to your site. Send it to me —
   I'll add it to `frontend/index.html` for you (a single line in the `<head>`),
   and you redeploy.
5. Wait for Google's review — this can take anywhere from a few days to a few
   weeks. They check your site has real, useful content and follows their
   policies.
6. Once approved, go back to AdSense → **Ads** → create ad units for the spots
   already prepared on your site (`frontend/src/components/AdSlot.jsx`). Send
   me the ad unit code Google gives you and I'll wire it into that component —
   it's built to make this a one-file change.

**Realistic expectation:** ad revenue depends entirely on traffic. A new site
typically earns very little in the first months. The path to real income is:
get the tool genuinely useful (good report data) → get real users → traffic
grows → ad revenue grows. There's no shortcut around needing actual users.

---

## Part 6 — Ongoing maintenance (do this monthly)

- Run `npm audit` in both `backend` and `frontend` folders periodically, and
  `npm audit fix` if it finds anything, to keep dependencies patched.
- Check Railway and Vercel dashboards occasionally for any usage warnings.
- As reports grow, watch for obviously fake/abusive ones (I can build the
  admin moderation panel next so you don't have to do this by hand).

---

## If something goes wrong

Copy the exact error message you see — from the terminal, from Railway's
deploy logs, or from Vercel's build logs — and send it to me. I can almost
always tell you exactly what's wrong and how to fix it from the error text
itself.
