# Joshua May — Charleston 3D Town Portfolio

An interactive 3D isometric portfolio set across **Downtown Charleston**, **Mount Pleasant** (via the **Arthur Ravenel Jr. Bridge**), **Daniel Island** (via the **Don Holt Bridge**), **Sullivan's Island**, and **Isle of Palms (IOP)**, built with Next.js 15, React 19, Three.js / React Three Fiber, Zustand, and Tailwind CSS v4.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

## Push to GitHub

```bash
git init
git add .
git commit -m "feat: Charleston 3D town portfolio"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploying

- **Vercel (recommended for Next.js):** Connect your GitHub repo in Vercel or run `npx vercel --prod`.
- **Static Export (GitHub Pages / Cloudflare Pages / Netlify / Firebase Hosting):** Add `output: "export"` to `next.config.ts`, then run `npm run build` to generate a self-contained static bundle in `out/`.
