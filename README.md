# Tutedude Proctoring System

Video proctoring app with focus detection, multiple-face detection, suspicious object detection, live event logging, and downloadable reports.

## Quick Start

Prerequisites
- Node.js 18+
- MongoDB running locally (mongodb://localhost:27017) or a MongoDB Atlas URI
- A browser with camera permission

Setup (Windows/macOS/Linux)
```bash
# 1) Install dependencies
npm install

# 2) Create environment file
cp .env.example .env
# then edit .env if you use a non-default Mongo URL

# 3) Start the server (nodemon)
npm run dev
# Open http://localhost:3000
```

Environment
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/proctoring
```

## How To Use

1) Start a Session
- Fill Candidate and Interviewer name, click Start
- Grant camera permission

2) During Session
- Live stats increment on events
- Event feed shows messages like focus lost, multiple faces, objects detected

3) End Session and Generate Report
- Click End Session → the report panel renders
- Download buttons produce PDF/CSV at `/api/reports/:id/download/{pdf|csv}`

Report Contents
- Candidate name and interview duration
- Counts: focus loss, multiple faces, absence, object detections
- Suspicious events timeline
- Integrity Score = 100 − deductions (per-category breakdown included)

## Real-time Alerts for Interviewers

Alerts are delivered live via WebSockets to everyone in the session room.

- The candidate’s page emits events; the server stores and broadcasts them.
- To observe as an interviewer in another tab/window:
  1. Start a session in one tab (this creates the session and room id).
  2. Open a second tab to the same app and run this once in the browser console:
  ```javascript
  // Join the active room to receive live alerts
  window.proctoringApp.socket.emit('join-session', window.proctoringApp.sessionId);
  ```
  3. You will now receive the same live alerts and see the event feed update.

If you want a UI field to enter a Session ID for observers, create a small “Join Session” form that emits the same `join-session` event.

## Eye Closure / Drowsiness Detection

Implemented using MediaPipe FaceMesh and Eye Aspect Ratio (EAR):
- Emits `eye_closure` when eyes remain closed beyond ~800 ms (configurable).
- Tuning (in `public/js/detection.js`):
  - `eyeState.earThreshold` (default 0.21): higher = more sensitive, lower = less.
  - `eyeState.minClosureMs` (default 800): shorter = reacts to blinks, longer = only prolonged closures.

## Project Structure (this repo)
```
Tutedude/
  public/
    css/styles.css
    js/app.js
    js/detection.js
    index.html
    test.html
  server/
    models/Event.js
    models/Session.js
    utils/reportGenerator.js
  server.js
  reports/           # generated at runtime
```

## GitHub: publish this repository

Create a new GitHub repo (empty, no README/License). Then run from the project root:
```bash
git init
git add .
git commit -m "Initial commit: Tutedude Proctoring System"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Troubleshooting

- PDF says “Failed to load PDF document”
  - Re-download; server now waits for the file stream to finish before sending
  - Check `reports/` for a non-zero byte file
- Detection feels slow
  - Close heavy tabs, ensure decent lighting
  - We tuned thresholds and cadences in `public/js/detection.js`
- Camera blocked
  - Allow permissions; on production, serve over HTTPS

## License

MIT
