# LiftOff Academy — Cloudflare Workers & Android Deployment

LiftOff Academy is packaged as a native Android application via React + Capacitor (`com.abbasonhub.liftoffacademy`). Its production API runs on **Cloudflare Workers**, persistent application data remains in **Supabase PostgreSQL**, and AI tutoring uses server-side Gemini.

Offline study packs (lessons, syllabus topics, *Wounds to Wings* novel chapters, CBT drills, and queued study updates) remain stored locally in IndexedDB.

## 1. Production architecture

- **Cloudflare Worker:** `https://liftoff-academy-api.liftoffacademysupport.workers.dev`
- **Worker configuration:** `wrangler.jsonc`
- **Worker entry point:** `worker.ts`
- **Static web assets:** built into `dist/` and served through the Worker Assets binding.
- **Database:** existing Supabase project. Do not recreate the project or run destructive migrations against existing student data.

## 2. Cloudflare Worker configuration

Set these as Worker bindings/secrets in Cloudflare. Never place secret values in the Android bundle or commit them to Git.

| Binding | Type | Required | Purpose |
| --- | --- | --- | --- |
| `SUPABASE_URL` | Variable | Yes | Existing Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Secret | Yes | Server-only Supabase access |
| `SESSION_SECRET` | Secret | Yes | Signs administrator/student sessions |
| `GEMINI_API_KEY` | Secret | Required for AI tutoring | Server-side AI tutor and tutorial responses |
| `BREVO_API_KEY` | Secret | Required | Existing Brevo password-reset email integration |
| `EMAIL_FROM` | Secret | Required when email provider is configured | Verified sender address for password-reset emails |
| `ADMIN_PASSCODE` | Secret | Optional | Alternative administrator sign-in passcode |
| `ADMIN_SETUP_TOKEN` | Secret | Optional | First administrator setup and emergency recovery |
| `TZ` | Variable | Recommended | Set to `Africa/Lagos` for Nigerian schedules |
| `APP_URL` | Variable | Recommended | Public app origin, if using a separate web domain |
| `CORS_ALLOWED_ORIGINS` | Variable | Optional | Comma-separated additional allowed web origins |

The public Supabase URL is already declared in `wrangler.jsonc`. Keep the service-role key and other secrets in Cloudflare Worker Secrets. Password-reset email delivery on Workers uses the existing Brevo HTTP API and its verified `EMAIL_FROM` sender. Do not rely on SMTP credentials in the Cloudflare runtime.

## 3. Deploy the Cloudflare Worker

From the repository root:

```bash
npm ci
npm run build
npx wrangler deploy
```

Confirm the Worker health endpoint:

```bash
curl https://liftoff-academy-api.liftoffacademysupport.workers.dev/api/health
```

The Worker uses the existing Supabase project. Do not create a replacement database, reset tables, or reseed student accounts during deployment.

## 4. Android API configuration

Set `VITE_API_BASE_URL` to:

```text
https://liftoff-academy-api.liftoffacademysupport.workers.dev
```

Then build and sync the native Android project:

```bash
npm ci
npm run build
npx cap sync android
```

The app remains a native Capacitor Android app, not a PWA. Preserve the existing IndexedDB offline packs and queued sync data.

## 5. Scheduled tasks

Cloudflare Cron Triggers are configured in `wrangler.jsonc`. The Worker scheduled handler runs the academy scheduler and flushes persisted changes to Supabase. Verify cron behavior after each production deployment.

## 6. GitHub Actions

- `deploy-cloudflare.yml` is a manual deployment workflow. It requires `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `SUPABASE_SERVICE_ROLE_KEY`, `SESSION_SECRET`, and `GEMINI_API_KEY` as GitHub Actions secrets. Set the existing `BREVO_API_KEY` and verified `EMAIL_FROM` to preserve password-reset email; add admin secrets when required.
- `android-build.yml` runs validation builds on the migration branch, but signed APK/AAB releases are gated to `main` after production validation and merge.
- Cloudflare Worker verification checks validate the bundle; they do not replace live runtime tests against the existing Supabase project.

No Render, Railway, Fly.io, VPS, or other backend host is part of the production architecture.
## 7. Isolated Android release candidate

The `release/cloudflare-v1.0.6` branch builds a signed candidate using the existing Android signing key and checks that its signing certificate matches the previously published v1.0.5 APK before the candidate artifact is accepted. This branch does not publish a public release or change `main`.
