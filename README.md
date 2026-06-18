# 🪞 The Mood Mirror

> *Type anything. Watch the universe feel it.*

An interactive educational experience that teaches Sentiment Analysis through a cinematic, scrollable journey — built with React + FastAPI, featuring a live constellation visualization engine.

---

## ✨ What It Is

The Mood Mirror is not a tutorial. It's an **experience**.

- Type any text → a **constellation of dots** builds in real time, colored by the emotional charge of each word
- Scroll through **5 cinematic chapters** that shift the background from darkness to light as you learn
- A **live Mood Mirror simulator** analyzes any text with dual-engine NLP (VADER + TextBlob)
- **Word-level highlights** show exactly which words carry emotional weight

---

## 🚀 Running Locally — Quick Start

### Step 1 — Frontend
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Opens at **http://localhost:3000**

### Step 2 — Backend
```bash
cd backend
python -m venv venv

# Mac/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload --port 8000
```
API runs at **http://localhost:8000**
Interactive docs at **http://localhost:8000/docs**

> **No database needed.** The app runs fully without PostgreSQL.
> Sentiment analysis is stateless — just start both servers and go.

---

## 🗄️ Database (Optional)

A database is **not required** to run the app. It's only needed for server-side progress persistence.

The architecture is designed for PostgreSQL — models, schemas, and Alembic migrations are all included. To enable it:

```bash
# 1. Create the database
createdb Mood_mirror

# 2. Add to backend/.env
DATABASE_URL=postgresql+asyncpg://postgres:yourpassword@localhost:5432/Mood_mirror

# 3. Run migrations
cd backend
python -m alembic upgrade head
```

Without a database, progress is saved locally in the browser via `localStorage` (already built in — works perfectly for single-user use).

---

## 🏗️ Tech Stack

| Layer        | Technology                               |
|--------------|------------------------------------------|
| Frontend     | React 18, Vite, Tailwind CSS, Framer Motion |
| State        | Zustand (with localStorage persistence) |
| Backend      | Python, FastAPI, Pydantic v2             |
| NLP Engine 1 | VADER Sentiment Analysis                 |
| NLP Engine 2 | TextBlob                                 |
| Database     | PostgreSQL + SQLAlchemy + Alembic (optional) |
| Frontend Deploy | Vercel                                |
| Backend Deploy  | Render / Railway                      |
| DB Deploy       | Neon / Supabase (if using DB)         |

---

## 📁 Project Structure

```
mood-mirror/
├── frontend/
│   └── src/
│       ├── pages/
│       │   ├── LandingPage.jsx       ← Cinematic opening + constellation hook
│       │   ├── JourneyPage.jsx       ← 5-chapter scrollable learning journey
│       │   ├── MirrorPage.jsx        ← Full live sentiment simulator
│       │   └── NotFoundPage.jsx
│       ├── components/
│       │   ├── canvas/               ← ConstellationCanvas (HTML5 Canvas engine)
│       │   ├── ui/                   ← SentimentMeter, WordHighlighter, ScoreCard, ConfidenceBar
│       │   ├── exercises/            ← SortExercise (interactive classification)
│       │   └── layout/               ← Header, PageWrapper
│       ├── hooks/
│       │   ├── useSentiment.js       ← Debounced API calls + state
│       │   ├── useConstellation.js   ← Canvas engine lifecycle
│       │   ├── useScrollProgress.js  ← Background dark→light driver
│       │   └── useDebounce.js
│       ├── services/
│       │   └── api.js                ← Axios client
│       ├── store/
│       │   └── useAppStore.js        ← Zustand global state + localStorage
│       ├── utils/
│       │   ├── constellationEngine.js ← Pure canvas rendering engine
│       │   ├── sentimentHelpers.js    ← Score → label/color/emoji mapping
│       │   └── constants.js
│       └── data/
│           └── storyContent.js        ← All chapters, exercises, examples
│
└── backend/
    └── app/
        ├── main.py                    ← FastAPI app entry point
        ├── config.py                  ← Settings (DB optional)
        ├── api/v1/endpoints/
        │   ├── sentiment.py           ← POST /api/v1/sentiment/analyze
        │   ├── progress.py            ← Progress endpoints (DB only)
        │   └── sessions.py            ← Session endpoints (DB only)
        ├── services/
        │   └── sentiment_service.py   ← VADER + TextBlob dual engine
        ├── models/                    ← SQLAlchemy ORM (optional)
        ├── schemas/                   ← Pydantic I/O validation
        ├── core/                      ← DB, middleware, exceptions
        └── alembic/                   ← DB migrations (optional)
```

---

## 🧠 How the Sentiment Engine Works

Two independent engines analyze every piece of text:

**VADER** (Valence Aware Dictionary and sEntiment Reasoner)
- Built for social media, reviews, informal text
- Returns compound score from −1.0 (most negative) to +1.0 (most positive)
- Scores individual words — powers the constellation visualization

**TextBlob**
- Classical NLP library
- Returns polarity (−1 to +1) and subjectivity (0 to 1)
- Acts as a "second opinion" — shown alongside VADER in results

Both run on every request. Results are merged into one response showing both perspectives — satisfying the "multiple approaches" requirement.

---

## 🎓 The Learning Journey

| Screen | What Happens | Key Interaction |
|--------|-------------|-----------------|
| Landing | User types → constellation explodes into life | Live reactive canvas |
| Chapter 1 | What is sentiment? Why does it matter? | Scroll-driven reveal |
| Chapter 2 | Positive / Negative / Neutral with real examples | Hover to highlight charged words |
| Chapter 3 | Word-level scoring + Word Hunt exercise | Tap words, reveal analysis |
| Mirror | Full live simulator | Real-time dual-engine analysis |
| Epilogue | Real-world applications of sentiment analysis | Closing narrative |

---

## 🌐 Deploying

### Frontend → Vercel
1. Push `frontend/` folder to GitHub
2. Import to [vercel.com](https://vercel.com)
3. Set environment variable: `VITE_API_URL=https://your-backend.onrender.com`
4. Deploy ✓

### Backend → Render
1. Push `backend/` folder to GitHub
2. Create a new Web Service on [render.com](https://render.com)
3. Build command: `pip install -r requirements.txt`
4. Start command: `uvicorn app.main:app --host 0.0.0.0 --port 8000`
5. Deploy ✓ (No env vars needed unless using DB)

---

*Built for the Vizuara Full Stack Development Internship Assignment*
