# 🔥 Habit Tracker — Spark · Thread · Lantern

A full-stack MERN habit tracker where the three core concepts are actual components:

| Component | Role | Functionality |
|-----------|------|---------------|
| 🏮 **Lantern** | `Lantern.jsx` | Clicks toggle dark/light mode — persisted to MongoDB |
| ⚡ **Spark** | `Spark.jsx` | Modal to create / edit habits — "igniting" a new habit |
| 🧵 **Thread** | `Thread.jsx` | Habit list with 21-day streak grid — "threads of continuity" |

---

## 🏗 Project Structure

```
habit-tracker/
├── backend/                   # Express + MongoDB API
│   ├── models/
│   │   ├── Habit.js           # Habit schema (completions, streak, etc.)
│   │   └── Theme.js           # Persists dark/light mode preference
│   ├── routes/
│   │   ├── habits.js          # CRUD + toggle + stats endpoints
│   │   └── theme.js           # GET + PATCH /toggle endpoint
│   ├── server.js              # Express entry point
│   ├── .env.example           # Environment variable template
│   └── package.json
│
└── frontend/                  # React + Vite app
    ├── src/
    │   ├── components/
    │   │   ├── Lantern.jsx    ← 🏮 Dark/light toggle
    │   │   ├── Spark.jsx      ← ⚡ Create/edit habit modal
    │   │   ├── Thread.jsx     ← 🧵 Habit list + streak grid
    │   │   └── StatsModal.jsx ← 📊 30-day stats heatmap
    │   ├── context/
    │   │   └── ThemeContext.jsx  # Theme state + API calls
    │   ├── hooks/
    │   │   └── useHabits.js   # Habits CRUD hook
    │   ├── api/index.js       # Axios API helpers
    │   ├── App.jsx            # Main layout
    │   ├── main.jsx           # ReactDOM entry
    │   └── index.css          # Global styles + CSS variables
    ├── index.html
    ├── vite.config.js
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally OR a MongoDB Atlas connection string

### 1. Backend Setup

```bash
cd backend
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env — set MONGO_URI to your MongoDB connection string

npm run dev    # Starts on http://localhost:5000
```

### 2. Frontend Setup (new terminal)

```bash
cd frontend
npm install
npm run dev    # Starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## 🌐 API Endpoints

### Habits
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/habits` | Get all habits |
| POST | `/api/habits` | Create habit |
| PUT | `/api/habits/:id` | Update habit |
| DELETE | `/api/habits/:id` | Delete habit |
| PATCH | `/api/habits/:id/toggle` | Toggle day completion |
| GET | `/api/habits/:id/stats` | Get 30-day stats |

### Theme (Lantern)
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/theme` | Get current theme |
| PATCH | `/api/theme/toggle` | Toggle dark/light mode |

---

## ✨ Features

- **🏮 Lantern Toggle** — Click the lantern in the navbar to switch between dark and light mode. State is saved to MongoDB and persists across page refreshes.
- **⚡ Spark Modal** — Create habits with icon, title, description, color, and frequency. Edit existing habits.
- **🧵 Thread Grid** — 21-day grid showing streaks. Click any cell to toggle completion for that date.
- **📊 Stats Heatmap** — 30-day completion heatmap, current/best streak, total completions.
- **🔥 Streak Tracking** — Automatically calculated on the backend.
- **Daily Progress Bar** — Shows how many habits you've completed today.

---

## 🎨 Theme Variables

The app uses CSS custom properties for both themes:

```css
[data-theme='dark']  { --bg-primary: #0d0a07; --gold: #d4a853; ... }
[data-theme='light'] { --bg-primary: #fdf8f0; --gold: #b8892a; ... }
```

---

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Database** | MongoDB + Mongoose |
| **Backend** | Node.js + Express |
| **Frontend** | React 18 + Vite |
| **HTTP Client** | Axios |
| **Fonts** | Cormorant Garamond · Cinzel Decorative · Crimson Pro |
| **Notifications** | react-hot-toast |
