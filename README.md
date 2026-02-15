# Ahmed Mohamed – Data Analyst Portfolio

A professional Data Analyst portfolio website built with **React**, **Vite**, and **Tailwind CSS**. Features smooth animations, dark mode, and full responsiveness.

## Features

- **Cover Page** – Profile image, name, job title, intro
- **About Me** – Background, skills, career goals, tool icons (Excel, SQL, Python)
- **Education** – Degree cards with institution and year
- **Skills** – Technical (Excel, SQL, Python) and Soft (Communication, Problem-Solving, Teamwork) with progress bars
- **Projects** – Project cards with screenshots, descriptions, and tools used
- **Achievements** – Certificate grid/carousel
- **Contact** – Phone, email, address, LinkedIn/GitHub, contact form
- **Thank You** – Simple thank you page with CTA
- Dark mode toggle
- Responsive (desktop, tablet, mobile)
- Deploy-ready

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

## Build for production

```bash
npm run build
```

Output is in the `dist` folder. Preview the production build:

```bash
npm run preview
```

## Deploy

- **Vercel / Netlify:** Connect your repo. Use build command `npm run build` and output directory `dist`.
- **GitHub Pages:** In `vite.config.js` set `base: '/your-repo-name/'`, then build and deploy the `dist` folder (e.g. with `gh-pages` package or GitHub Actions).

## Images

- **Profile:** Place `profile.jpg` in `public/images/` (path: `/images/profile.jpg`). The site uses a placeholder if the file is missing.
- **Certificates:** Add images under `public/images/achievements/` and reference them in `src/pages/Achievements.jsx`.

## Customize

- **Contact:** Update phone, email, and social links in `src/pages/Contact.jsx`.
- **Education / Projects / Achievements:** Edit the data arrays in the corresponding page components in `src/pages/`.
