# Christy AI Cloudflare Worker

The live Worker is `christy-ai-1` at:

`https://christy-ai-1.christygijo82.workers.dev`

## Account storage

The Worker uses the dedicated Cloudflare D1 database `christy-ai-db` in APAC.

- Database ID: `cb2854ba-b7ff-4ae3-9136-01e1f1a76d9c`
- Worker binding: `DB`
- Schema: `schema.sql`

The schema has already been applied to the live database and the Worker has been deployed with the D1 binding.

Account API routes:

- `GET /api/auth/me`
- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`

The Worker hashes passwords using PBKDF2-SHA-256 with a per-account random salt. It stores only a hash of each random session token. Sessions expire after 30 days and are sent as Secure, HttpOnly, SameSite=Lax cookies. Registration does not verify email ownership yet. The service currently has no password-reset or account-deletion flow.

## Voice

Voice input uses the browser SpeechRecognition API where supported. Reply read-aloud uses SpeechSynthesis. Availability and voice quality depend on the user's browser/device; no paid speech API is connected.

## Model inference

The Worker deliberately does not call a third-party model. Its `POST /api/chat` route forwards requests to `/api/chat` on the configured `AI_BACKEND_URL` service. This variable must be configured as a Worker secret/setting pointing to the separately deployed FastAPI service that loads the Christy AI Nano checkpoint. It is not configured in this deployment yet, so chat requests return a clear 503 response rather than inventing a reply or silently using another provider.

Keep backend URLs private where appropriate and never store Hugging Face or other access tokens in browser code.
