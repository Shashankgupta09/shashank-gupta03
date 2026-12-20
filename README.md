# Shashank Gupta — Portfolio

My personal portfolio site showcasing my AI/ML projects, research work, internships, skills, and coding activity.

Built with Next.js (App Router), TypeScript, Tailwind CSS, and Lenis.

Live Link - <a href="https://shashank-gupta03.vercel.app/">Portfolio</a>
## What's Inside

- **Hero & Visuals** — Custom canvas backgrounds, pixel stars, halftone waves, an ASCII aquarium in the experience section, and an off-thread keyed 3D hero video.
- **Projects & Case Studies** — Overview on the home page plus full archive and case study pages under `/projects` and `/projects/[slug]`.
- **Live Activity** — GitHub contribution graph and LeetCode stats fetched through `/api/github` and `/api/leetcode` with cached fallbacks.
- **Certifications & Experience** — Interactive timeline and certificate lightbox previews.
- **Contact & Call Requests** — Direct message form and IST call scheduler backed by `/api/contact` (supports Resend or Formspree, with a `mailto:` fallback if no key is set).

## Running Locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

For a production build locally:

```bash
npm run build
npm start
```

## Environment Variables (Optional)

If you want contact form and call-request emails delivered automatically, copy `.env.example` to `.env.local` and set either:

- `RESEND_API_KEY` (via Resend), or
- `FORMSPREE_ENDPOINT` / `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (via Formspree)

Without these, submissions fall back cleanly to opening the visitor's default email app.

## Project Structure

- `src/data/content.ts` — Copy, projects, research summaries, skills, certifications, and links.
- `src/components/` — Page sections, interactive cards, canvas effects, and UI primitives.
- `src/app/` — App Router pages (`/`, `/projects`, `/projects/[slug]`), API routes, and `globals.css` theme tokens.
- `public/` — Project artwork, domain visuals, certificate images, logos, and hero media.

## Deployment

Deployed on Vercel (`https://shashank-gupta03.vercel.app`). Pushing to `main` triggers a standard `npm run build`.
