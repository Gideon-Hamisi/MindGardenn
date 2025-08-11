# Authentic Journal (MVP)

Local-first emotional journal inspired by Dr. Gabor Maté and Carl Jung. Track emotions, body sensations, needs, and patterns. Weekly review generates 3–5 humane insights.

## Run

1. Prereqs: Node 18+, `npm install --global expo-cli` (optional). Install Expo Go on your phone.
2. Install deps:

```bash
npm install
```

3. Start the app:

```bash
npm run start
```

Scan the QR code with Expo Go (Android) or the Camera app (iOS).

## Features (MVP)
- Daily check-in (emotion, intensity, energy, body, context, journal)
- Tags: trigger, person, place, need, boundary, archetype
- History and entry detail
- Weekly review with gentle insights and nudges
- Local SQLite storage, prompt library seeded on first run
- Export JSON, clear data, privacy disclaimer and crisis resources

## Tech
- Expo (React Native), TypeScript, expo-router
- SQLite via `expo-sqlite`

## Notes
- Content is educational, not therapeutic advice.
- All data stored locally on device. No network calls.