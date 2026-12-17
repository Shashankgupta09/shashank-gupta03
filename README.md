# Shashank Gupta — Personal Portfolio

A minimal, editorial personal portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## 1. How to Run Locally

```bash
# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run a production build locally:

```bash
npm run build
npm start
```

---

## 2. How to Edit Your Content

All personal data, bio text, stats, project details, research papers, skills, experience, education, workflow steps, and social links live in a single file:

- `src/data/content.ts`

You can update any text, add new entries to `work.items`, `skills.groups`, or `timeline.entries`, and adjust SEO metadata without touching UI components.

### Restyling Colors & Fonts

- **Colors & Accent Gradient:** Edit the CSS tokens at the top of `src/app/globals.css` (`--bg-canvas`, `--text-primary`, `--accent-start`, `--accent-mid`, `--accent-end`).
- **Fonts:** `Figtree` and `Instrument Serif` are configured via `next/font/google` in `src/app/layout.tsx`.

### Adding Your Resume, Certificates & Photos

- **Resume PDF:** Place your file at `public/Shashank-Gupta-Resume.pdf`. The **"Download resume ↓"** button in the navbar will download it automatically.
- **Course Certificates:** Optimized WebP thumbnails (`public/certs/thumbs/*.webp`, ≤ 80 KB) and full-size WebP lightbox images (`public/certs/*.webp`) are configured in the `certifications` array inside `src/data/content.ts`. Full-size certificates load only when the lightbox opens.
- **Live Demo Links & Footer Date:** Add `demoUrl` to any project in `src/data/content.ts` to show a `"Live demo ↗"` button, and update `footer.lastUpdated` when you edit your portfolio.
- **Profile Photo & Case Study Screenshot:** Replace the placeholders in `src/components/sections/AboutSection.tsx`, `src/components/sections/HeroSection.tsx`, and `src/app/work/twitter-sentiment-analysis/page.tsx` with `next/image` pointing to images inside `public/`.

### Contact Form & Optional Analytics

- The contact form posts to `src/app/api/contact/route.ts`, which includes a hidden honeypot field (`website`) and in-memory IP rate limiting (5 requests per 10 minutes). Plug in [Resend](https://resend.com), Nodemailer, or Formspree inside `POST()` to forward submissions to your inbox.
- **Vercel Analytics (optional, off by default):** `features.vercelAnalytics` is `false` in `src/data/content.ts`. To enable it, run `npm install @vercel/analytics`, flip `vercelAnalytics: true`, and render `<Analytics />` in `src/app/layout.tsx`.

---

## 3. How to Deploy on Vercel for Free

1. Push this repository to a GitHub repository (`github.com/Shashankgupta09`).
2. Sign in to [vercel.com](https://vercel.com) with your GitHub account (the **Hobby** tier is free).
3. Click **Add New → Project** and import your portfolio repository.
4. Leave the default Next.js build settings (`npm run build`) and click **Deploy**.
5. Once live, update `seo.url` in `src/data/content.ts` to your Vercel domain (or custom domain) so Open Graph URLs and `sitemap.xml` match your production URL.
