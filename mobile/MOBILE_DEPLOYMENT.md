# NumGuard Mobile — Android Deployment Guide

This covers testing the app on your own phone, building a real installable APK,
and submitting it to the Google Play Store. Like the website deployment, every
account here must be created by you personally.

**Total cost: $25 one-time** (Google Play Console registration fee — paid once,
ever, covers all your apps forever).

---

## Part 1 — Test it on your own phone right now (10 minutes, free)

You don't need to build anything to try the app immediately.

1. Install the **Expo Go** app from the Google Play Store on your Android phone.
2. On your computer, inside the `mobile` folder, run:
   ```bash
   npm install
   npx expo start
   ```
3. This shows a QR code in your terminal. Open the Expo Go app on your phone and
   scan it. The app will load on your phone within Expo Go.
4. **Important:** the app needs to reach your backend API. If your backend is
   already deployed on Railway (see the website DEPLOYMENT.md), create a file
   `mobile/.env` with:
   ```
   EXPO_PUBLIC_API_BASE=https://numguard-backend.up.railway.app/api
   ```
   (use your real Railway URL). Restart `npx expo start` after creating this file.

   If your backend is only running locally on your computer (not deployed yet),
   you need your computer's local network IP instead of `localhost`, since your
   phone is a separate device on the network:
   ```
   EXPO_PUBLIC_API_BASE=http://192.168.1.50:4000/api
   ```
   Find your computer's IP with `ipconfig` (Windows) or `ifconfig`/`ip a` (Mac/Linux).
   Your phone and computer must be on the same Wi-Fi network.

You now have the real app running on your real phone, talking to your real backend.

---

## Part 2 — Set up EAS Build (free tier available)

Expo Go is great for testing, but it can't include AdMob (a native module) and
isn't what you submit to the Play Store. For that you need a real build, done
through Expo's build service, EAS.

1. Go to **expo.dev** → **Sign up** (this is a separate account from Expo's
   open-source tools, free to create).
2. On your computer, inside the `mobile` folder:
   ```bash
   npm install -g eas-cli
   eas login
   ```
   Log in with the account you just created.
3. Run:
   ```bash
   eas build:configure
   ```
   This links your project to your Expo account and creates an `eas.json` file.

---

## Part 3 — Add AdMob (this is the earning part for the app)

1. Go to **admob.google.com** → sign in with your Google account → **Get started**.
2. Create an app entry for "NumGuard" → choose **Android** → if Google asks
   whether it's published on Play Store yet, choose **No** (you'll link it once
   it's live).
3. AdMob will give you an **App ID** (looks like `ca-app-pub-XXXXXXXXXXXXXXXX~YYYYYYYYYY`).
4. Create an ad unit (choose **Banner**) for your app. This gives you an
   **Ad unit ID** (looks like `ca-app-pub-XXXXXXXXXXXXXXXX/ZZZZZZZZZZ`).
5. Send me both IDs. I'll:
   - Add the App ID to `mobile/app.json` under the Android config
   - Replace the placeholder in `mobile/src/components/AdBanner.jsx` with the
     real `BannerAd` component using your Ad unit ID
6. **Critical: use Google's `TestIds` during all development and testing**, not
   your real ad unit ID, until the app is actually live and you're a real user
   clicking real ads from outside your own testing. Google can suspend AdMob
   accounts that get test traffic flagged as real engagement.

---

## Part 4 — Build the real APK/AAB

Once AdMob is wired in:

1. Run:
   ```bash
   eas build --platform android --profile production
   ```
2. This uploads your project to Expo's build servers and compiles a real
   Android build. Takes roughly 10-20 minutes. You'll get a link to download
   the resulting `.aab` file (Android App Bundle — this is what Play Store wants,
   not a raw `.apk`).
3. While you wait, you can also build a quick test APK to install directly on
   your phone without the Play Store, useful for testing the real native build
   with ads before submitting:
   ```bash
   eas build --platform android --profile preview
   ```

---

## Part 5 — Google Play Console (one-time $25 fee)

1. Go to **play.google.com/console** → sign in with your Google account →
   pay the one-time **$25 registration fee** (covers all apps you ever publish,
   forever — not per-app, not recurring).
2. Click **Create app** → fill in:
   - App name: NumGuard
   - Default language
   - App or game: **App**
   - Free or paid: **Free**
3. Google requires several things before you can publish, all found in the
   left sidebar under **Dashboard**:
   - **Privacy policy URL** — already written for you at `frontend/src/pages/Privacy.jsx`,
     live at `yourdomain.com/privacy` once you deploy the website (see the main
     DEPLOYMENT.md). Just fill in your contact email inside that file before
     deploying — search for `[YOUR EMAIL ADDRESS HERE]`.
   - **App content** questionnaire — covers data safety, target audience, ads
     declaration (say yes, you show ads), content rating questionnaire.
   - **Store listing** — app description, screenshots (take these from your
     phone while testing the app), feature graphic, icon (already included in
     `mobile/assets/icon.png`).
4. Under **Production** → **Create new release** → upload the `.aab` file from
   Part 4 → fill in release notes → **Review release**.
5. Submit for review. Google's review typically takes a few hours to a few days
   for a new developer account's first app — sometimes longer if they want more
   information. Don't worry if it's not instant.

---

## Part 6 — After it's live

- Update `ALLOWED_ORIGINS` is not needed for the app (CORS only applies to
  browsers) — but if you add API key restrictions later for the mobile app
  specifically, let me know and I'll help set that up.
- Watch your AdMob dashboard for impressions/revenue once real users install the app.
- Plan for updates: any time you change the JS code, you can push updates
  instantly via `eas update` without going through Play Store review again
  (this is one of Expo's biggest advantages). Native changes (like adding a new
  native library) require a new build and Play Store review.

---

## iPhone (iOS), when you're ready

The same codebase already supports iOS — no rewrite needed. When you decide to
go ahead:
1. Apple Developer Program: **$99/year** at developer.apple.com
2. Same EAS build command, just `--platform ios` instead of `--platform android`
3. Submission goes through App Store Connect instead of Play Console — stricter
   review, typically 1-3 days

Tell me when you're ready and I'll write the equivalent iOS guide in full detail.

---

## If something goes wrong

Same as always — copy the exact error message from your terminal or from EAS's
build logs and send it to me directly. Build failures almost always have a
specific, fixable cause visible in the log output.
