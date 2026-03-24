# 📚 TNPSC Guru ⚖️ — AI-Powered Exam Preparation App
### Version 3.0 | Built with React + Vite | Deployed on Vercel (Free)

---

## 🎯 Exams Covered

| Exam | Date | Category |
|------|------|----------|
| Group 2A (Non-Interview) | Oct 25, 2026 | TNPSC |
| Group 4 | Dec 20, 2026 | TNPSC |
| Civil Judge | Dec 2026 | Judicial |
| District Court Typist | Oct 2026 | Judicial |
| District Court Steno | Oct 2026 | Judicial |
| District Court Junior Assistant | Oct 2026 | Judicial |

---

## ✅ App Features

- 📊 Topic Weightage Analysis (TNPSC + Law topics)
- 📖 AI Study Notes on any topic (Claude AI)
- ✏️ Section-wise + Full Mock Tests with scoring
- 🃏 Flashcards + Mnemonics (Tamil + English + Law)
- 📅 AI 7-Day Study Planner (personalized)
- 🤖 AI Tutor Chat — TNPSC + CPC/CrPC/IPC doubts
- 🖨️ Print any content as PDF for offline study
- ⚖️ Law MCQs: CPC, CrPC, Evidence Act, IPC
- 🏆 XP Gamification system
- 📱 Mobile-first, works on low-end phones

---

## 🚀 DEPLOY TO VERCEL — 3 Methods

---

### ✅ METHOD 1: GitHub + Vercel (Easiest — 5 mins)

**Step 1 — Create GitHub account**
- Go to: https://github.com → Sign up free

**Step 2 — Create a new repository**
- Click "New repository"
- Name: `tnpsc-guru`
- Keep it Public
- Click "Create repository"

**Step 3 — Upload all files**
- Click "uploading an existing file"
- Drag and drop ALL files from this unzipped folder
- Click "Commit changes"

**Step 4 — Deploy on Vercel**
- Go to: https://vercel.com → Sign up with GitHub (free)
- Click "Add New Project"
- Import your `tnpsc-guru` repository
- Vercel auto-detects Vite → Click "Deploy"
- ✅ LIVE at: https://tnpsc-guru.vercel.app

---

### ✅ METHOD 2: Vercel CLI (No GitHub needed)

```bash
# Requires Node.js — download from https://nodejs.org

# Open terminal inside this project folder, then:

npm install          # Install dependencies
npm install -g vercel  # Install Vercel CLI
vercel login         # Login to your Vercel account
vercel --prod        # Deploy!
```

---

### ✅ METHOD 3: Run Locally

```bash
# Requires Node.js — download from https://nodejs.org

npm install     # Install dependencies (first time only)
npm run dev     # Start development server

# Open browser: http://localhost:5173
```

---

## 📁 Project Structure

```
tnpsc-guru/
├── index.html           ← HTML entry point
├── package.json         ← Project dependencies
├── vite.config.js       ← Vite build config
├── vercel.json          ← Vercel deployment config
├── .gitignore           ← Git ignore rules
├── README.md            ← This file
└── src/
    ├── main.jsx         ← React root entry
    └── App.jsx          ← Complete app (996 lines, all modules)
```

---

## 🔑 AI Features Setup

The app uses Claude AI (Anthropic) for:
- AI Study Notes generation
- AI Tutor Chat
- 7-Day Study Planner

**When using via claude.ai** — API is handled automatically, no key needed.

**When deploying standalone** — The API calls are in `src/App.jsx` inside the `callAI()` function. The app still works fully without AI (all tests, flashcards, weightage, and PYQ content are offline).

---

## 📱 Mobile Installation (Android)

After deploying to Vercel:
1. Open your Vercel URL in Chrome
2. Tap the 3-dot menu → "Add to Home Screen"
3. App installs like a native app on your phone!

---

## 🏆 வெற்றி நிச்சயம்!
### கடின உழைப்பு பலிக்கும் — Hard work always pays off!

---
*TNPSC Guru v3.0 — Built with ❤️ for Tamil Nadu students*
