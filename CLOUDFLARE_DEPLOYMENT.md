# Cloudflare deployment notes

This branch deploys the existing Express API through Cloudflare's supported Node HTTP adapter. The original `main` branch and the pre-migration backup are not changed.

## Required Worker secrets

Set these in the Cloudflare Worker settings (Secrets / Variables). Do not commit secret values to GitHub:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SESSION_SECRET`
- `GEMINI_API_KEY`
- `BREVO_API_KEY`
- `EMAIL_FROM` (the verified Brevo sender address)
- `ADMIN_PASSCODE` (if the current admin login uses it)
- `ADMIN_SETUP_TOKEN` (if first-run admin setup is still pending)

Optional configuration variables:

- `APP_URL`
- `CORS_ALLOWED_ORIGINS`
- `RESEND_API_KEY` or the `SMTP_*` settings only if those email providers are used instead of Brevo.

The Worker deliberately fails closed if Supabase credentials are missing. It must never initialize a fresh local database in Cloudflare.

## Build and deployment

- Build command: `npm run build`
- Deploy command: `npm run deploy:worker`
- Wrangler config: `wrangler.jsonc`
- Worker entry: `worker.ts`
- Static frontend assets: `dist/`

The deployment must use the `migration/cloudflare-workers` branch until validation is complete. Do not merge this branch into `main` merely because the build succeeds.

## Validation required before switching the Android app

1. Confirm Worker deployment is healthy.
2. Verify `/api/health` reports Supabase storage.
3. Test student login, registration, dashboard, lessons, CBT submission, offline sync, admin login/analytics, AI tutoring, and password recovery.
4. Verify APK release download and scheduled tutorial/notification tasks.
5. Only then update the Android app's API base URL and build a replacement APK.

Cloudflare Workers Free has a 10 ms CPU limit per invocation. LiftOff's existing store loads and parses a large compressed state document, so real runtime tests—not just a successful bundle—are required before relying on the free plan.
