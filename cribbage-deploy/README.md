# Cribbage

A Scottish Highland Lodge-themed Cribbage game with AI opponent.

## Project Structure

```
cribbage-game/
├── index.html
├── package.json
├── vite.config.js
├── .gitignore
├── README.md
└── src/
    ├── main.jsx          ← React entry point (don't edit)
    └── CribbageGame.jsx  ← The entire game (edit this)
```

---

## Running Locally

You need [Node.js](https://nodejs.org) installed (version 18 or higher).

```bash
# 1. Install dependencies (only needed once)
npm install

# 2. Start the local dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Deploying to GitHub + Vercel

### Step 1 — Push to GitHub

1. Go to [github.com](https://github.com) and create a **New Repository**
   - Name it `cribbage-game` (or anything you like)
   - Set it to **Public**
   - Do NOT initialize with a README (you already have one)

2. In your terminal, inside the project folder:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cribbage-game.git
git push -u origin main
```

Replace `YOUR_USERNAME` with your GitHub username.

### Step 2 — Deploy on Vercel (free)

1. Go to [vercel.com](https://vercel.com) and sign up with your GitHub account
2. Click **Add New → Project**
3. Find and select your `cribbage-game` repository
4. Leave all settings at their defaults — Vercel detects Vite automatically
5. Click **Deploy**

After ~30 seconds you'll have a live URL like:
`https://cribbage-game-yourusername.vercel.app`

Every time you push a change to GitHub, Vercel redeploys automatically.

---

## Deploying to Netlify (alternative to Vercel)

1. Go to [netlify.com](https://netlify.com) and sign up with GitHub
2. Click **Add new site → Import an existing project**
3. Choose GitHub and select your repository
4. Set **Build command** to `npm run build`
5. Set **Publish directory** to `dist`
6. Click **Deploy site**
