# MASSODASUKI — Premium Personal Brand Website

Independent Technology Consultant | Software Engineering | AI Automation | Business Systems

A production-oriented, cinematic website built with **Astro 5**, **TypeScript**, **Tailwind CSS v4** and dependency-free CSS/JavaScript animation. Designed for Cloudflare Pages static deployment.

---

## 1. Quick start

Requirements: Node.js 20+ and npm.

```bash
npm install
cp .env.example .env   # optional; edit values before launch
npm run dev            # http://localhost:4321
```

Build and preview locally:

```bash
npm run build
npm run preview
```

The static site is generated in `dist/`.

---

## 2. Project structure

```text
.
├── astro.config.mjs              # Site URL, sitemap, Tailwind, legacy slug redirect
├── .env.example                  # Documented environment variables
├── public/
│   ├── favicon.svg               # Brand monogram
│   ├── og-image.png              # 1200x630 Open Graph / Twitter card
│   └── robots.txt                # Crawler rules + sitemap reference
├── src/
│   ├── config/
│   │   ├── site.ts               # Brand, navigation, env-driven contact channels
│   │   ├── services.ts           # SINGLE SOURCE OF TRUTH: services + starting prices
│   │   ├── expertise.ts          # Verified capability groups, principles, ticker items
│   │   ├── articles.ts           # Writing content (centralised)
│   │   └── seo.ts                # Metadata builder + Person/WebSite/Service/Article schemas
│   ├── components/
│   │   │   ├── Hero.astro            # Cinematic hero: aurora, grid, particles, orbits, glow
│   │   ├── Ticker.astro          # Seamless expertise ticker
│   │   ├── Wordmark.astro        # Animated MASSODASUKI wordmark
│   │   ├── SectionHeading.astro  # Masked editorial section heading
│   │   ├── ServiceCard.astro     # Interactive service card with pointer spotlight
│   │   ├── PricingCard.astro     # Starting-from pricing card
│   │   ├── ServicePage.astro     # Shared template for all six service pages
│   │   ├── CtaBand.astro         # Reusable conversion section
│   │   └── ContactForm.astro     # Enquiry form with honest integration fallback
│   ├── layouts/
│   │   └── BaseLayout.astro      # SEO tags, JSON-LD, nav, mobile drawer, footer
│   ├── pages/
│   │   ├── index.astro           # Home (10 sections)
│   │   ├── about.astro
│   │   ├── experience.astro
│   │   ├── services.astro
│   │   ├── services/             # Six individual service pages
│   │   ├── projects.astro        # Verified-only portfolio with labelled placeholders
│   │   ├── case-studies.astro    # Future case study structure (no fabrication)
│   │   ├── pricing.astro         # Starting-from pricing + enterprise custom quote
│   │   ├── writing/              # Writing index + [slug].astro article route
│   │   └── contact.astro
│   ├── scripts/
│   │   └── motion.ts             # IntersectionObserver, pointer glow, parallax,
│   │                             # magnetic CTAs, particles, mobile navigation
│   └── styles/
│       ├── tokens.css            # Design tokens (forest green + gold, type, motion)
│       ├── animations.css        # Keyframes, hero layers, reveals, ticker, reduced motion
│       └── global.css            # Tailwind import + base & component styles
└── massodasuki-website.zip       # Complete source package (excludes node_modules/dist)
```

---

## 3. Design & animation system

- **Identity:** forest-black (`#070c09`), deep evergreen and graphite surfaces (`#101812` / `#152019`), warm champagne gold (`#d9b66c`) as the signature accent with forest green (`#2e7d54`) atmospheric depth, restrained hairlines, architectural radii, editorial display typography.
- **Hero:** animated aurora gradient, drifting grid, atmospheric canvas particles, rotating orbital geometry, masked staggered headline reveal, animated wordmark, pointer-responsive glow, subtle parallax, magnetic CTAs.
- **Scroll:** IntersectionObserver-driven `.reveal`, `.reveal-mask` and `.section-rule` reveals with stagger via `--i`.
- **Interaction:** pointer-following spotlight on cards/panels, animated navigation underline, button hover glow, rotating gradient borders on featured blocks.
- **Performance & accessibility:** zero animation libraries; passive listeners; `requestAnimationFrame` throttling; particle loop pauses when the hero is off-screen or the tab is hidden; `prefers-reduced-motion` disables all motion and keeps every element visible; semantic HTML, skip link, keyboard-accessible mobile navigation and visible focus states.

---

## 4. Commercial / pricing rules

**All prices are entry points ("Starting from ..."), never fixed quotations or maximum project values.**

| Service | Starting price |
|---|---:|
| Backend Engineering | From RM3,000 |
| AI Automation | From RM2,500 |
| Business Systems Development | From RM5,000 |
| Legacy Modernisation | From RM8,000 |
| API Development & Integration | From RM2,500 |
| Custom Software Engineering | From RM5,000 |
| Enterprise Solutions | Custom Quote |

Edit `src/config/services.ts` to update any service copy or starting price; every service card, pricing card, individual service page, contact form option and JSON-LD `minPrice` derives from that file. There are no price caps, tiers, discounts or urgency banners anywhere in the codebase.

---

## 5. Environment variables

Copy `.env.example` to `.env` and set:

| Variable | Purpose |
|---|---|
| `PUBLIC_SITE_URL` | Canonical domain for metadata, JSON-LD and sitemap (default `https://massodasuki.com`) |
| `PUBLIC_CONTACT_EMAIL` | Business inbox for enquiries and Person schema |
| `PUBLIC_LINKEDIN_URL` | Optional; LinkedIn links render only when set |
| `PUBLIC_WHATSAPP_NUMBER` | Optional; digits only, e.g. `60123456789`. WhatsApp links render only when set |
| `PUBLIC_FORM_ENDPOINT` | Optional; POST endpoint for server-side enquiry handling |

Never commit `.env` or hardcode API keys.

---

## 6. Contact form behaviour

The form collects name, business email, company, service required, estimated project budget, project description and preferred contact method. Service options and starting prices come directly from `src/config/services.ts`; query strings such as `/contact/?service=ai-automation` preselect the service.

- **Default (no `PUBLIC_FORM_ENDPOINT`):** submitting opens a prefilled `mailto:` draft in the visitor's email client. The UI states clearly that nothing is stored on the website. No backend is faked.
- **With `PUBLIC_FORM_ENDPOINT`:** submitting sends a JSON `POST` and shows an honest success or failure message (with direct email fallback).

### Optional server-side handler (Cloudflare Pages Function)

If you want true server-side delivery, create `functions/enquiry.ts` at the project root, deploy with a secret (e.g. `RESEND_API_KEY` or a webhook URL), and set `PUBLIC_FORM_ENDPOINT=/enquiry` in Cloudflare Pages environment variables:

```ts
export const onRequestPost: PagesFunction = async ({ request, env }) => {
  if (request.headers.get('origin') !== new URL(request.url).origin) {
    return new Response('Forbidden', { status: 403 });
  }
  const data = await request.json<Record<string, string>>();
  const required = ['name', 'email', 'service', 'description'];
  if (required.some((key) => !data[key]?.trim())) {
    return Response.json({ error: 'Missing required fields' }, { status: 400 });
  }
  // Validate email, enforce length limits, add spam protection / rate limiting,
  // then forward via your email provider using env secrets. Never log PII.
  return Response.json({ ok: true });
};
```

Use a spam-protected, authenticated provider (Resend, Postmark, Forward Email, etc.) and keep credentials in Cloudflare Pages secrets, not in client code.

---

## 7. SEO

Implemented in `src/config/seo.ts` and `src/layouts/BaseLayout.astro`:

- Page-specific titles, meta descriptions, canonical URLs, `robots`, theme colour
- Open Graph and Twitter Card metadata with a generated 1200×630 `og-image.png`
- JSON-LD: `Person`, `WebSite`, `BreadcrumbList`, `Service` (with `minPrice`, no `maxPrice`), `ProfessionalService`, `Article`
- `@astrojs/sitemap` → `/sitemap-index.xml`, referenced by `public/robots.txt`
- Semantic landmarks, descriptive URLs, internal linking and a redirect from the old `/services/legacy-modernization` slug

Update `site` in `astro.config.mjs` or `PUBLIC_SITE_URL` when connecting the production domain, and verify the domain in Google Search Console.

---

## 8. Deploy to Cloudflare Pages

1. Push this folder to a Git repository (GitHub or GitLab).
2. In Cloudflare Dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Framework preset: **Astro** (or **None**).
4. Build command: `npm run build`
5. Build output directory: `dist`
6. Environment variables: set `PUBLIC_SITE_URL`, `PUBLIC_CONTACT_EMAIL`, and any verified `PUBLIC_LINKEDIN_URL` / `PUBLIC_WHATSAPP_NUMBER` / `PUBLIC_FORM_ENDPOINT`.
7. Deploy, then attach your custom domain and follow Cloudflare's DNS instructions.
8. Confirm `/sitemap-index.xml`, `/robots.txt` and `/og-image.png` resolve on the live domain.

Cloudflare Pages serves static assets from the edge with caching headers; no server runtime or database is required for the default deployment.

---

## 9. Before launch checklist

- [ ] Set `PUBLIC_SITE_URL`, `PUBLIC_CONTACT_EMAIL` and optional verified social channels.
- [ ] Decide whether to keep the `mailto:` fallback or configure a protected server-side form endpoint.
- [ ] Review all professional claims and service descriptions for accuracy.
- [ ] Add real, permission-approved projects and case studies to `src/pages/projects.astro` and `src/pages/case-studies.astro`; replace the labelled placeholders only with verified details.
- [ ] Confirm starting prices in `src/config/services.ts` reflect current commercial terms.
- [ ] Verify Google Search Console and sitemap submission.

---

## 10. Content integrity

MASSODASUKI operates independently and is **not** presented as MARKISA STUDIO. No fabricated client names, testimonials, results, metrics, awards or employment history appear anywhere in this codebase. Placeholders are explicitly labelled and contain no invented project data.
