# LUCID

LUCID is a local-first communication practice studio for clearer thinking, speaking, interviews, debate, explanation, storytelling, and research.

## What is included

- Speaking Studio and Research Mode with timed preparation and recording
- Interview Simulator with Structured, Conversational, and Pressure styles
- Debate Arena with configurable positions and multi-round responses
- Explain Anything, Storytelling Studio, and Daily Challenge modes
- Browser-local Whisper transcription using `@huggingface/transformers`
- WebGPU inference when available, with WASM fallback
- Editable transcripts, communication reports, scores, recommendations, and exports
- Playable and downloadable local recordings
- Groq-powered topic generation and transcript-only interview follow-ups
- Category-based topic replacement with Random and offline curated fallback topics
- Saved topics in IndexedDB and session history in browser storage
- Responsive dashboard with reduced-motion support

## Privacy model

Recordings are processed locally in the browser and stored in IndexedDB. Sessions and preferences are stored locally in the browser. Audio is not sent to Groq.

Groq receives only the minimum text needed for topic generation or interview question generation: topic preferences, recent topic context, role/style settings, transcript text, and question history. Groq is optional; the app falls back to curated local topics and questions when it is unavailable.

## Requirements

- Node.js 20 or newer
- npm
- A modern browser with microphone support
- WebGPU is recommended but not required

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If that port is in use, Next.js will print another local URL.

## Configure Groq

Create `.env.local` in the project root:

```env
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=llama-3.3-70b-versatile
```

The key is used only by the server-side routes `/api/topics` and `/api/interview`. Never prefix it with `NEXT_PUBLIC_` or place it in frontend code.

Without `GROQ_API_KEY`, local topic and interview fallbacks remain available.

## Validation

```bash
npm run lint
npm run build
```

## Deploy to Vercel

1. Push the project to GitHub.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Keep the detected Next.js framework and build settings.
4. Add `GROQ_API_KEY` and optionally `GROQ_MODEL` under Project Settings → Environment Variables.
5. Enable the variables for Preview and Production.
6. Deploy, then redeploy whenever environment variables change.

CLI alternative:

```bash
npm install -g vercel
vercel login
vercel
vercel --prod
```

## Storage limitations

Local data is tied to the browser and device. It does not sync across browsers or users. Clearing site data removes local sessions, topics, transcripts, and recordings. Vercel hosts the application and server routes; it does not provide cloud storage for user recordings.

## Project structure

```text
app/api/topics/        Groq topic-generation route
app/api/interview/     Groq transcript-only interview route
components/            Main LUCID UI and practice flows
lib/topic-engine.ts    Topic generation, validation, context, and fallbacks
lib/interview-engine.ts Interview question client and local fallbacks
lib/transcription/     Browser Whisper worker and audio processing
lib/local-data.ts      Browser storage for sessions, audio, and saved topics
lib/analysis.ts        Communication report scoring
```
