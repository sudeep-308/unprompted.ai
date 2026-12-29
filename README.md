# Unprompted AI — Voice & Communication Coach

An interactive speaking and communication practice web app inspired by Unprompted (`unprompted.cool`), built for **desktop and mobile** with zero external dependencies.

## Features

1. **Unprompted Speaking Modes & Topic Wheel**
   - **Off the Cuff**, **Deep Research**, and **Free Speak / Custom Topic** modes.
   - **Spin the Wheel** topic generator across **Science & Tech**, **Psychology**, **Economics**, **Communication**, **Leadership**, and **Daily Life**.
   - **Two-Phase Adjustable Timers**: Prep/Research countdown timer (`0s` to `5 min`) and Speaking Target timer (`1 min` to `5 min`).

2. **Voice Recording, Upload & Live Transcription**
   - Microphone voice recording (`MediaRecorder`) with real-time audio level visualizer.
   - Live browser speech-to-text (`SpeechRecognition` / `webkitSpeechRecognition`) + editable transcript + audio file upload (`📁 Upload Audio`).

3. **Pronunciation, Grammar, Mistakes & Topic Feedback**
   - **Accuracy Percentages**: Overall, Pronunciation, Grammar, and Clarity & Fluency scores (`0–100%`).
   - **Wrong Pronunciation**: Flags unclear or commonly mispronounced words with IPA notation, phonetic guides, and **Listen** playback (`speechSynthesis`).
   - **Grammar & Mistakes**: Identifies grammar errors (`original → corrected` with rule explanations), filler words, repeated words, and speaking pace (WPM), plus generates a polished version.
   - **Topic Breakdown & Improvements**: Summarizes what the speaker spoke about, key points, keywords, tone, and actionable topic improvements (PREP structure, concrete evidence, stronger transitions).
   - **Optional Gemini AI Mode**: Add a Gemini API key in **AI Settings** for multimodal audio analysis via `gemini-2.5-flash`.

4. **Browser Database (`IndexedDB`) & Progress Tracker**
   - Saves recorded audio (`Blob`), transcripts, accuracy percentages, and full feedback reports locally in `IndexedDB` (`unprompted_ai_db`).
   - Interactive SVG **Accuracy Trend Chart** and **Session History Table** with audio replay, report view, and delete controls.

## Project Structure

- `public/` — Static frontend (`index.html`, `styles.css`, `app.js`, `analyzer.js`, `db.js`, `manifest.json`)
- `server.mjs` — Zero-dependency Node.js static server for local/LAN testing
- `vercel.json` — Vercel static deployment config (`outputDirectory: "public"`)

## Run Locally

```bash
node server.mjs
```

Open `http://127.0.0.1:3000` (or `PORT=3005 node server.mjs`).

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository at [vercel.com/new](https://vercel.com/new) and click **Deploy**.
   - `vercel.json` automatically serves `public/` with no build step required.
