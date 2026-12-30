# Masso Dasuki — Personal Brand Website

Berfikir. Menyelidik. Membina.

Personal website of **Masso Dasuki** — Malaysian software engineer, technology practitioner and entrepreneur. Founded and led by Massolihen “Masso” Dasuki.

**Markisa Studio** is the separate business brand founded by Masso. This website is a personal platform, not an agency website. Business enquiries are directed to [markisa.app](https://markisa.app).

Built with **Astro 5**, **TypeScript** and Tailwind CSS v4. Designed for Cloudflare Pages static deployment.

---

## Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env   # optional; edit values before launch
npm run dev            # http://localhost:4321
```

Build and preview:

```bash
npm run build
npm run preview
npm run typecheck
```

The static site is generated in `dist/`.

---

## Information architecture

Bahasa Melayu is served at the root paths and English at `/en/` paths. Every page includes a language switch that keeps the visitor on the same page.

| Bahasa Melayu | English | Purpose |
|---|---|---|
| `/` | `/en/` | Personal homepage: positioning, focus areas, latest writing, Markisa Studio feature, working principles |
| `/about/` | `/en/about/` | About Masso Dasuki: background, philosophy and personal positioning |
| `/experience/` | `/en/experience/` | Experience and verified technical capabilities |
| `/writing/` | `/en/writing/` | Articles, research and personal perspectives |
| `/projects/` | `/en/projects/` | Projects and things being built, including Markisa Studio |
| `/studio/` | `/en/studio/` | Introduction to Markisa Studio with outbound link to `markisa.app` |
| `/contact/` | `/en/contact/` | Personal contact form and direct channels |

Legacy agency routes are 301-redirected in `public/_redirects`, the single source of truth for Cloudflare: `/services` and `/services/*` go to `https://markisa.app`, `/pricing` and `/pricing/*` to `/studio/`, and `/case-studies` and `/case-studies/*` to `/projects/`. Do not duplicate these in `astro.config.mjs`: the Cloudflare adapter appends Astro redirects to the same `_redirects` file, and paired `/path` + `/path/` rules are rejected as duplicates.

---

## Content structure

```text
src/
├── config/
│   ├── site.ts        # Personal brand, Markisa Studio metadata, contact + navigation
│   ├── articles.ts    # Bilingual writing content (Bahasa Melayu + English)
│   └── seo.ts         # Metadata builder + Person / Organization / WebSite / Article schemas
├── i18n/
│   └── translations.ts  # All interface and page copy for ms and en
├── views/               # Shared page components rendered by both language routes
│   ├── HomePage.astro
│   ├── AboutPage.astro
│   ├── ExperiencePage.astro
│   ├── ProjectsPage.astro
│   ├── StudioPage.astro
│   ├── ContactPage.astro
│   ├── WritingIndexPage.astro
│   └── ArticlePage.astro
├── components/
│   ├── Hero.astro         # Homepage hero
│   ├── Ticker.astro       # Focus ticker
│   ├── ProfilePortrait.astro
│   ├── Wordmark.astro     # MASSO.DASUKI wordmark
│   ├── CtaBand.astro      # Conversion band
│   └── ContactForm.astro  # Contact form with honest fallback
├── layouts/BaseLayout.astro
├── pages/               # Bahasa Melayu routes at root; English routes under pages/en/
├── scripts/motion.ts
└── styles/...
```

---

## Brand architecture

- **Masso Dasuki (personal brand):** personal website, writing, research, perspectives, projects and founder role.
- **Markisa Studio (business brand):** commercial technology studio — custom software, AI solutions, automation, digital products and SaaS. Official site: `https://markisa.app`.
- **Language:** Fully bilingual — Bahasa Melayu primary at `/`, English at `/en/`, with a language switch on every page and localized metadata, navigation and hreflang links.

---

## Environment variables

| Variable | Purpose |
|---|---|
| `PUBLIC_SITE_URL` | Canonical domain for metadata, JSON-LD and sitemap (default `https://masso.markisa.app`) |
| `PUBLIC_CONTACT_EMAIL` | Contact inbox for the form and structured data (default `masso@markisa.app`) |
| `PUBLIC_LINKEDIN_URL` | LinkedIn profile URL |
| `PUBLIC_MEDIUM_URL` | Medium profile URL (default `https://medium.com/@massodasuki`) |
| `PUBLIC_WHATSAPP_NUMBER` | Optional; digits only, e.g. `60123456789` |
| `PUBLIC_FORM_ENDPOINT` | Optional; POST endpoint for server-side form handling |

Never commit `.env` or hardcode API keys.

---

## Contact form

The form collects name, email, organisation, topic and message. When `PUBLIC_FORM_ENDPOINT` is unset, submitting opens a prefilled `mailto:` draft in the visitor's email client and states clearly that nothing is stored on the website. When an endpoint is configured, the form sends a JSON `POST`.

---

## SEO

- Page-specific metadata, canonical URLs, Open Graph and Twitter cards
- `hreflang` alternates between Bahasa Melayu and English for every page
- JSON-LD: `Person` (Masso Dasuki), `Organization` (Markisa Studio), `WebSite`, `BreadcrumbList`, `Article`
- Generated sitemap via `@astrojs/sitemap`
- Regenerated `public/og-image.png` and `public/favicon.svg`

Before launch: set the production domain in `PUBLIC_SITE_URL`, verify Google Search Console and confirm `markisa.app` is live.
