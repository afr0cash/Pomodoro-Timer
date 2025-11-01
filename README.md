# Pomodoro Timer (Day 28)

A simple, elegant Pomodoro timer to help you stay focused and productive. Features a beautiful circular progress indicator and automatic session management.

## Features
- **25-minute focus sessions** with automatic breaks
- **5-minute short breaks** between sessions
- **15-minute long breaks** after every 4 sessions
- Visual circular progress indicator
- Session counter
- Audio notification when timer completes
- Quick preset buttons (25min, 15min, 5min)
- Start/Pause and Reset controls
- Elegant dark theme design

## Run locally
Just open `index.html` in your browser.

If you prefer a local server:
```bash
python3 -m http.server 5500
# visit http://localhost:5500/pomodoro-timer/
```

## Files
- `index.html` – timer structure and layout
- `styles.css` – styling with circular progress animation
- `script.js` – timer logic, session management, and notifications

## How it works
1. Click **Start** to begin a 25-minute focus session
2. Work until the timer completes
3. Take a 5-minute break (or 15 minutes after 4 sessions)
4. Repeat!

The timer automatically switches between work and break sessions, keeping track of your progress.

## Pomodoro Technique
The Pomodoro Technique is a time management method using a timer to break work into intervals, traditionally 25 minutes, separated by short breaks. This app helps you implement this technique to boost productivity and focus.

