# Bloom Dental AI Receptionist

Next.js app deployed on Vercel. Twilio handles phone/SMS, ElevenLabs handles
voice synthesis, Supabase stores calls/appointments.

## Call flow
1. `POST /api/voice/incoming` — Twilio webhook fires when a call comes in. Logs the call, greets caller, gathers speech.
2. `POST /api/voice/gather` — receives transcribed speech, classifies emergency vs routine, creates an appointment row, sends SMS confirmation via Twilio.
3. `POST /api/sms/status` — Twilio SMS delivery status callback.
4. `/dashboard` — read-only table of recent calls and appointments.

## Setup
1. `cp .env.example .env.local` and fill in keys (see project owner for the account checklist).
2. Run the SQL in `supabase/migrations/0001_init.sql` against your Supabase project.
3. `npm install && npm run dev`
4. Point a Twilio phone number's "A Call Comes In" webhook at `https://<your-domain>/api/voice/incoming` (POST).

## Known placeholders to replace before production
- Greeting currently uses Twilio's built-in `<Say>` voice (Polly), not ElevenLabs — true ElevenLabs voice requires generating audio and serving it via `<Play>` or Twilio Media Streams, which is a larger build.
- No real name/NLU extraction from speech yet — `patient_name` is hardcoded to "Unknown".
- No real appointment-time booking/calendar integration — appointments are logged as pending/callback_requested for staff to follow up.
- No dashboard auth yet.
