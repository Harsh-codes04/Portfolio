# Harsh Chendake — Portfolio

A simple, fast, recruiter-friendly developer portfolio built with React, TypeScript, Vite, and Tailwind CSS.

## Local Setup

```bash
npm install
npm run dev
```

## Edit Content

- **Projects & Links:** [src/data/projects.ts](src/data/projects.ts)
- **Bio, Photo, Social Links, Skills, Experience & Education:** [src/data/portfolio.ts](src/data/portfolio.ts)
- **Add Your Photo:** save your headshot as `public/photo.jpg` and set `photoUrl: '/photo.jpg'` in [src/data/portfolio.ts](src/data/portfolio.ts). Leave it `""` to keep the clean empty frame.
- **Resume PDF:** replace [public/resume.pdf](public/resume.pdf) whenever you update your resume.

## Deploy on Vercel

1. Push this repo to GitHub.
2. Import it in [Vercel](https://vercel.com/).
3. Keep the default Vite settings (`npm run build`, output directory `dist`) and click **Deploy**.
