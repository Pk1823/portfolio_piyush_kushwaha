# Piyush Kushwaha — Portfolio

Personal portfolio built with **React + Vite**. Dark software-engineer theme with terminal hero, coding profiles, projects, and contact.

## Live site

After deploying to GitHub Pages:

**https://pk1823.github.io/portfolio/**

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:5173

## Build

```bash
npm run build        # Vercel / Netlify
npm run build:gh     # GitHub Pages (base path /portfolio/)
```

## Deploy to GitHub Pages (free, permanent)

1. Create a new repo on GitHub named `portfolio`
2. Push this folder:

```bash
git init
git add .
git commit -m "Portfolio website"
git branch -M main
git remote add origin https://github.com/Pk1823/portfolio.git
git push -u origin main
```

3. On GitHub → **Settings → Pages → Build and deployment → Source: GitHub Actions**
4. Your site will be live at **https://pk1823.github.io/portfolio/**

## Edit content

All profile data is in `src/data/profile.js`.
