# Cygnet Institute Website

**Cygnet Institute of Personal Financial Literacy**  
A 501(c)(3) nonprofit providing veteran financial advisor training and financial literacy education.

---

## Technology Stack

| Layer         | Technology                          |
|---------------|-------------------------------------|
| Framework     | Astro 4 (SSR / hybrid)              |
| Styling       | TailwindCSS + custom design system  |
| Database/CMS  | Supabase (PostgreSQL + RLS)         |
| Hosting       | Netlify (CDN + Functions)           |
| Email         | Resend (transactional)              |
| Newsletter    | Brevo                               |
| Analytics     | Google Analytics 4                  |
| Donations     | Givebutter / Stripe                 |
| Media         | Cloudinary                          |
| Monitoring    | Better Stack                        |

---

## Quick Start

```bash
# 1. Clone and install
git clone https://github.com/your-org/cygnet-institute.git
cd cygnet-institute
npm install

# 2. Configure environment
cp .env.example .env.local
# Fill in SUPABASE_URL, SUPABASE_ANON_KEY, etc.

# 3. Set up database
# Run supabase/migrations/001_initial_schema.sql in Supabase SQL Editor

# 4. Start development server
npm run dev
```

---

## Environment Variables

See `.env.example` for all required and optional variables.

**Required:**
- `PUBLIC_SUPABASE_URL`
- `PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

**Optional (but recommended):**
- `PUBLIC_GA4_ID` — Google Analytics
- `RESEND_API_KEY` — Email notifications
- `BREVO_API_KEY` + `BREVO_LIST_ID` — Newsletter
- `PUBLIC_DONATION_URL` — Donation platform URL

---

## Site Structure

```
src/
├── components/
│   ├── layout/         Header, Footer
│   └── sections/       HeroSection, ThreePillarsSummary, etc.
├── layouts/
│   └── BaseLayout.astro  SEO head, analytics, skip-link
├── lib/
│   ├── supabase.ts      Client + service client
│   ├── database.types.ts TypeScript DB types
│   └── seo.ts           SEO helpers, JSON-LD schema builders
├── pages/
│   ├── index.astro                Homepage
│   ├── veterans-training.astro    /veterans-training
│   ├── three-pillars-lqfm.astro   /three-pillars-lqfm
│   ├── lqfa-pathway.astro         /lqfa-pathway
│   ├── workshops.astro            /workshops
│   ├── donate.astro               /donate
│   ├── about.astro                /about
│   ├── faq.astro                  /faq
│   ├── contact.astro              /contact
│   ├── privacy.astro              /privacy
│   ├── 404.astro                  /404
│   └── api/forms/
│       ├── contact.ts     POST /api/forms/contact
│       ├── training.ts    POST /api/forms/training
│       └── newsletter.ts  POST /api/forms/newsletter
└── styles/
    └── global.css         Design tokens, Tailwind layers
```

---

## Database / CMS

Content is managed through **Supabase Studio** — no custom CMS UI required.

### Tables

| Table              | Purpose                              |
|--------------------|--------------------------------------|
| `pages`            | CMS page content                     |
| `seo_metadata`     | Per-page SEO fields + schema         |
| `navigation`       | Header / footer nav items            |
| `faqs`             | FAQ content with categories          |
| `testimonials`     | Testimonial content                  |
| `resources`        | Educational resource articles        |
| `workshops`        | Workshop listings                    |
| `form_submissions` | All form submissions                 |
| `site_settings`    | Key-value site configuration         |

Run `supabase/migrations/001_initial_schema.sql` to initialize.

---

## Deployment (Netlify)

1. Connect repo to Netlify
2. Set environment variables in Netlify Dashboard → Site Settings → Environment Variables
3. Build settings are pre-configured in `netlify.toml`

Build command: `npm run build`  
Publish directory: `dist`

---

## SEO & AEO Strategy

### SEO
- Unique title/description/canonical per page
- Automatic sitemap via `@astrojs/sitemap`
- JSON-LD schema: Organization, WebSite, FAQPage, BreadcrumbList
- OpenGraph + Twitter meta on all pages
- `robots.txt` with sitemap reference

### AEO (Answer Engine Optimization)
- Question-based H2 headings throughout content
- FAQ schema on all pages with FAQ content
- Quick answer blocks on key pages (e.g., "What are the 3 pillars of LQFM?")
- Concise, entity-defined answers suitable for AI search engines

### Google Ad Grants
Target keywords for $10K/month ad campaigns:
- `financial advisor training for veterans`
- `veteran career transition`
- `fiduciary financial training`
- `financial literacy nonprofit`
- `3 pillars of LQFM`

---

## Accessibility

- WCAG 2.1 AA target
- Semantic HTML throughout
- Skip-to-main-content link
- `aria-label`, `aria-current`, `role` attributes on navigation
- Focus-visible ring on all interactive elements
- Color contrast ratio ≥ 4.5:1 for all text
- Form labels associated with inputs via `for`/`id`

---

## Adding New Content

### Add a FAQ
In Supabase Studio → `faqs` table → Insert row

### Add a Workshop
In Supabase Studio → `workshops` table → Insert row (set `published = true`)

### Add a Testimonial
In Supabase Studio → `testimonials` table → Insert row (set `published = true`)

### Add a Page
1. Create `src/pages/your-page.astro`
2. Use `BaseLayout` with appropriate SEO props
3. Add navigation item in `site_settings` or `navigation` table
4. Sitemap updates automatically on next build

---

## Nonprofit Tools Setup

| Tool             | Purpose              | Get Started                                    |
|------------------|----------------------|------------------------------------------------|
| Google Ad Grants | $10K/mo free ads     | google.com/grants — requires 501(c)(3) docs   |
| Google Analytics | Traffic analytics    | analytics.google.com                           |
| Search Console   | SEO monitoring       | search.google.com/search-console               |
| Resend           | Email notifications  | resend.com (3,000 emails/mo free)              |
| Brevo            | Newsletter           | brevo.com (300 emails/day free)                |
| Cloudinary       | Media hosting        | cloudinary.com (25GB free)                     |
| Better Stack     | Uptime monitoring    | betterstack.com (3 monitors free)              |
| Givebutter       | Donation platform    | givebutter.com (0% platform fee nonprofit)     |

---

## License

Copyright © Cygnet Institute of Personal Financial Literacy. All rights reserved.
