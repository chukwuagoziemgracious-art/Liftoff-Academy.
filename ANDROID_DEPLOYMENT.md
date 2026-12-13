# LiftOff Academy — Android (Capacitor) & External Backend Deployment Guide

LiftOff Academy is packaged as a native Android application via **React + Capacitor** (`com.abbasonhub.liftoffacademy`), backed by an independently hosted **Node.js + Express** server, **Supabase PostgreSQL**, and server-side **Gemini AI**.

Offline study packs (lessons, syllabus topics, *Wounds to Wings* novel chapters, CBT drills, and queued study updates) are persisted locally inside the Android WebView using IndexedDB (`src/lib/offlineDb.ts`) without using PWA service workers.

---

## 1. Environment Variables Reference

### Backend Server (External Host: Render, Railway, Fly.io, VPS)
Set these strictly on your backend server — **never** bundle them into the Android app:

| Variable | Required | Description |
| --- | --- | --- |
| `NODE_ENV` | Yes (`production`) | Runs Express in production mode without Vite dev middleware |
| `PORT` | Yes (`3000` or host port) | HTTP listening port |
| `TZ` | Yes (`Africa/Lagos`) | Ensures Sunday reflection lock, 8 PM tutorial scheduler, and Saturday mock schedules run on WAT |
| `APP_URL` | Recommended | Public HTTPS URL of your backend (e.g. `https://api.liftoffacademy.com`) |
| `CORS_ALLOWED_ORIGINS` | Optional | Comma-separated extra web origins if hosting a separate web frontend; Capacitor Android origins (`https://localhost`, `http://localhost`, `capacitor://localhost`) are allowed automatically |
| `SESSION_SECRET` | Yes (Production) | Long random secret (`openssl rand -hex 32`) used to sign session tokens |
| `SUPABASE_URL` | Recommended | Supabase project URL (`https://<project>.supabase.co`) |
| `SUPABASE_SERVICE_ROLE_KEY` | Recommended | Supabase `service_role` key (server-only) |
| `GEMINI_API_KEY` | Optional (for AI) | Google Gemini API key used strictly server-side for Personal AI Tutor and 8 PM Cooperative Tutorials |
| `ADMIN_PASSCODE` | Optional | Fixed administrator login passcode (leave unset to use first-run Admin Setup) |
| `DATA_DIR` | Fallback only | Directory for JSON persistence (`./data`) if Supabase is not configured |

### Frontend / Android Build-Time Variables
Set these before running `npm run build && npx cap sync android` (or in GitHub Repository Variables/Secrets):

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_BASE_URL` | **Yes for Android** | Public HTTPS URL of your deployed backend (e.g. `https://api.liftoffacademy.com`). Must use HTTPS in production (`usesCleartextTraffic="false"`). |
| `VITE_SUPABASE_URL` | Optional | Public Supabase URL for live community/tutorial realtime updates |
| `VITE_SUPABASE_ANON_KEY` | Optional | Public Supabase `anon` key |

---

## 2. Deploy the Backend Independently

1. **Create Supabase Database**:
   - Create a project on Supabase.
   - Open the SQL Editor and execute `supabase/schema.sql`.
2. **Deploy the Node.js 22+ Backend** (Render, Railway, Fly.io, or Docker/VPS):
   - **Build Command**: `npm ci`
   - **Start Command**: `node server.ts` (requires **Node 22+**, which executes TypeScript directly; or `npx tsx server.ts` on Node 20)
   - **Health Check Path**: `/api/health`
   - Set `NODE_ENV=production`, `SESSION_SECRET`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `GEMINI_API_KEY`, `APP_URL`, and `TZ=Africa/Lagos`.
3. Verify the live backend:
   ```bash
   curl https://api.liftoffacademy.com/api/health
   ```

---

## 3. Build Android APK & AAB Locally

### Prerequisites
- **Node.js 22+** and npm
- **Java Development Kit (JDK 17)**
- **Android Studio** (with Android SDK Platform 35 / Build Tools installed)

### Step A: Sync Production Web Assets into Android
```bash
export VITE_API_BASE_URL="https://api.liftoffacademy.com"
npm ci
npm run build
npx cap sync android
```

### Step B: Build a Debug APK (for testing on devices)
```bash
cd android
./gradlew assembleDebug
```
Output APK: `android/app/build/outputs/apk/debug/app-debug.apk`

Or open the native project in Android Studio:
```bash
npm run cap:android
```

### Step C: Generate a Release Keystore (one-time)
```bash
keytool -genkey -v \
  -keystore liftoff-release.jks \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias liftoff-academy
```
Keep `liftoff-release.jks` outside the repository (already ignored in `.gitignore`).

### Step D: Build Signed Release APK & Google Play AAB
```bash
export ANDROID_KEYSTORE_PATH="/absolute/path/to/liftoff-release.jks"
export ANDROID_KEYSTORE_PASSWORD="YOUR_STORE_PASSWORD"
export ANDROID_KEY_ALIAS="liftoff-academy"
export ANDROID_KEY_PASSWORD="YOUR_KEY_PASSWORD"

cd android
./gradlew assembleRelease bundleRelease
```
Outputs:
- **Release APK**: `android/app/build/outputs/apk/release/app-release.apk`
- **Google Play App Bundle (AAB)**: `android/app/build/outputs/bundle/release/app-release.aab`

---

## 4. Automated GitHub Deployment Workflows

Two workflows are included under `.github/workflows/`:

1. **`android-build.yml`** — Builds the React bundle, runs `npx cap sync android`, builds `app-debug.apk`, and (when release secrets are set) builds signed `app-release.apk` and `app-release.aab`, uploading them as GitHub Actions artifacts.
2. **`backend-deploy.yml`** — Type-checks and smoke-tests `server.ts` against `/api/health`, then triggers your host deploy webhook if configured.

### Required GitHub Repository Settings
In **Settings -> Secrets and variables -> Actions**:

- **Variables**:
  - `VITE_API_BASE_URL` = `https://api.liftoffacademy.com`
  - `VITE_SUPABASE_URL` *(optional)*
  - `VITE_SUPABASE_ANON_KEY` *(optional)*
- **Secrets** (for signed release APK/AAB & backend deploy hook):
  - `ANDROID_KEYSTORE_BASE64` = output of `base64 -w 0 liftoff-release.jks`
  - `ANDROID_KEYSTORE_PASSWORD`
  - `ANDROID_KEY_ALIAS`
  - `ANDROID_KEY_PASSWORD`
  - `BACKEND_DEPLOY_WEBHOOK_URL` *(optional Render/Railway deploy hook URL)*
