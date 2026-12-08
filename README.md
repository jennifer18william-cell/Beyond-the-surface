# DISTINCT

A minimalist, deep-navy editorial landing experience built with React, TypeScript, Tailwind CSS, and pure CSS animations.

## Project Structure

- `src/assets/slides/` — Dedicated folder containing the 5 slideshow images in sequence (`01-nurse.png` through `05-vr-man.jpeg`).
- `src/data/slides.ts` — Slideshow sequence, framing (`objectPosition`), and timing constants (`SLIDE_INTERVAL_MS`, `SLIDE_TRANSITION_MS`).
- `src/components/Navbar.tsx` — Minimal top navigation (`Work`, `Space`, `About`, `Contact`).
- `src/components/HeroComposition.tsx` — Central three-part layout (`DISTINCT`, `Beyond The Surface`, rectangular slideshow, `Deep Innovation`, `STARTS DEEP`) with foreground text layering.
- `src/components/ImageSlideshow.tsx` — Preloaded crossfade & subtle motion slideshow.
- `src/components/NavModal.tsx` — Minimal editorial detail panel for navigation items.

---

## 1. Running the Project Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.

---

## 2. Adding or Replacing Images

1. Place your replacement images inside `src/assets/slides/`.
2. Open `src/data/slides.ts` and update the image imports or add/reorder entries in the `SLIDES` array.
3. Adjust each slide's `objectPosition` (e.g. `'50% 35%'`) if you want to fine-tune how `object-fit: cover` frames the subject.

---

## 3. Building the Production Version

Run:
```bash
npm run build
```
The production-ready static bundle is generated in `dist/` (configured with `base: './'` in `vite.config.ts` so relative assets resolve properly on both subpaths and root domains).

---

## 4. Deploying the Website

### Option A: Deploy on Vercel (Recommended)
1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import your GitHub repository.
3. Keep the default Vite settings (Build Command: `npm run build`, Output Directory: `dist`) and click **Deploy**.

### Option B: Deploy on GitHub Pages
1. Push this repository to GitHub.
2. Build locally or via GitHub Actions:
   - Quick manual publish using `gh-pages`:
     ```bash
     npx gh-pages -d dist
     ```
     (Run `npm run build` first.)
   - Or enable **Settings → Pages → Build and deployment → Source: GitHub Actions** and deploy the `dist/` folder produced by `npm run build`.

---

## 5. Updating the Deployed Website

1. Edit code or replace images in `src/assets/slides/`.
2. Commit and push your changes to your `main` branch on GitHub:
   ```bash
   git add .
   git commit -m "Update slideshow images"
   git push origin main
   ```
3. Vercel automatically rebuilds and redeploys on every push. If deploying manually to GitHub Pages, run `npm run build && npx gh-pages -d dist`.
