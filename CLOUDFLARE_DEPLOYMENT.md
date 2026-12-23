# Cloudflare deployment notes

This branch deploys the existing Express API through Cloudflare's supported Node HTTP adapter. The original `main` branch and the pre-migration backup are not changed.

## Required Worker secrets

Set these in the Cloudflare Worker settings (Secrets / Variables). Do not commit secret values to GitHub:

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`
- `SESSION_SECRET`
- `GEMINI_API_KEY`
- `BREVO_API_KEY` (the retained password-reset email provider)
- `EMAIL_FROM` (the verified Brevo sender address)
- `ADMIN_PASSCODE` (if the current admin login uses it)
- `ADMIN_SETUP_TOKEN` (if first-run admin setup is still pending)

Optional configuration variables:

- `APP_URL` and `CORS_ALLOWED_ORIGINS` may be set when using a separate web origin.
- Do not rely on SMTP credentials in Cloudflare Workers; password recovery uses the Brevo HTTP API.

The Worker deliberately fails closed if Supabase credentials are missing. It must never initialize a fresh local database in Cloudflare.

## Build and deployment

- Build command: `npm run build`
- Deploy command: `npm run deploy:worker`
- Wrangler config: `wrangler.jsonc`
- Worker entry: `worker.ts`
- Static frontend assets: `dist/`

The deployment must use the `migration/cloudflare-workers` branch until validation is complete. The GitHub deployment workflow is manual (`workflow_dispatch`). Configure these GitHub Actions secrets before running it: `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, `SUPABASE_SERVICE_ROLE_KEY`, `SESSION_SECRET`, and `GEMINI_API_KEY`. Add the existing `BREVO_API_KEY` and verified `EMAIL_FROM` for password recovery; add `ADMIN_PASSCODE` and `ADMIN_SETUP_TOKEN` when required. Never commit secret values.

After deployment, the workflow retries `/api/health` and only passes when the API confirms `databaseReady: true` and `storageMode: supabase`. A failed health gate means the backend is not ready; do not merge this branch into `main` or distribute an APK.

## Validation required before merging to main and distributing the Android app

1. Confirm Worker deployment is healthy.
2. Verify `/api/health` reports Supabase storage.
3. Test student login, registration, dashboard, lessons, CBT submission, offline sync, admin login/analytics, AI tutoring, and password recovery.
4. Verify scheduled tutorial/notification tasks and password-reset email delivery.
5. Only after every runtime check passes, merge the migration branch into `main`. The Android workflow is guarded so signed APK/AAB releases are published from `main`, not from the unvalidated migration branch.

Cloudflare Workers Free has a 10 ms CPU limit per invocation. LiftOff's existing store loads and parses a large compressed state document, so real runtime tests—not just a successful bundle—are required before relying on the free plan.
