# Exopy website

The corporate website for Exopy and its two products in development, **RAG Engine** (flagship) and **Slack Engine**.

Built with Astro 5 (static output), TypeScript and plain CSS. Two runtime dependencies besides Astro itself: `@astrojs/sitemap` and self-hosted fonts from Fontsource.

## Run it

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # static site in dist/
npm run preview   # serve dist/ locally
npm run check     # type and template checks
```

Node 22 or newer. `dist/` can be deployed to any static host (Netlify, Vercel, Cloudflare Pages, S3 + CloudFront, nginx).

## Environment variables

Copy `.env.example` to `.env`.

| Variable | Purpose |
|---|---|
| `PUBLIC_SITE_URL` | The live domain. Used for canonical links, Open Graph URLs, the sitemap and robots.txt. Defaults to `https://exopy.example`. |
| `PUBLIC_FORM_ENDPOINT` | Optional. A URL that accepts a JSON `POST` from the contact form (Formspree, Web3Forms, Basin, or your own API). |

### Contact form

- **With `PUBLIC_FORM_ENDPOINT` set:** the form POSTs `{ name, email, company, inquiry, message, consent }` as JSON. It shows the success message only on a 2xx response. Any other response shows an error and keeps the visitor's text.
- **Without it:** the button reads "Write the email". It opens the visitor's email app with the message filled in and says plainly that nothing has been sent yet.
- The endpoint URL is public by nature. Never put a secret key in a `PUBLIC_` variable. If your provider needs a secret, put a small serverless function in front of it.

## Where things live

| Path | What |
|---|---|
| `src/content/site.ts` | **All company and product copy.** Nav, product facts, use cases, principles, inquiry types, and the `needed` list of content still to supply. |
| `src/content/blog/*.md` | Insights articles (Markdown with front matter). `draft: true` posts appear only in `npm run dev`. |
| `src/styles/global.css` | Design tokens (colour, type, spacing), base styles, buttons, links, section heads. |
| `src/components/` | `Nav`, `Footer`, `CloseCta`, `RetrievalTrace` (signature visual), `SlackThread`, `Pipeline`, `Ecosystem`, `ContactForm`, `Needed`, `Status`, `Faq`, `Icon`, `Logo`. |
| `src/scripts/` | `nav.ts` (dropdown and mobile menu), `trace.ts` (Retrieval Trace sequence), `sequence.ts` (Slack thread reveal), `form.ts` (validation and submission). |
| `src/pages/` | One file per route. Product pages are in `src/pages/products/`. |
| `public/` | The original `logo.png`, plus a favicon, touch icon, `mark.png` and `og.png` generated from it by `docs/gen-icons.mjs`. |

### Adding an article

Create `src/content/blog/my-post.md`:

```md
---
title: 'Title'
description: 'One-sentence summary used in listings and search results.'
date: 2027-01-15
category: Announcement   # Announcement | Product update | Engineering | Insight
author: 'Name'           # optional
---
Body in Markdown.
```

`src/content/blog/layout-sample.md` is a draft used to check the article layout. Delete it once real posts exist.

### Adding a job opening

Edit the `openings` array at the top of `src/pages/careers.astro`. When the array is empty, the page shows the "No open roles" state.

## Content Exopy still needs to supply

Every gap is visible on the site as a dashed **Content needed** block or a **To be confirmed** tag, so nothing is invented. The text for each one is in `needed` in `src/content/site.ts`.

1. **RAG Engine:** confirmed capabilities beyond sourced answers (file types, data sources, how documents are added, languages, deployment, access control), and where people use it (web app, API, widget).
2. **Slack Engine:** which ticketing and task tools it connects to, how it is installed, and which permissions it asks for.
3. **Company:** founding history and milestones, team members with bios and photos, working culture for Careers.
4. **Contact details:** a real inbox (replace `hello@exopy.example`), the domain (`PUBLIC_SITE_URL`), social profile URLs (`site.social`).
5. **Legal:** a privacy policy page if you collect form data from the EU or UK. The consent checkbox is in place; the policy is not.
6. **Brand:** a vector (SVG) version of the logo. `logo.png` is 175×168 px, which limits sharpness at large sizes and in the favicon.

## Quality checks run

- `astro check`: 0 errors, 0 warnings.
- Production build: 10 routes, sitemap and robots.txt generated.
- A crawl of the built HTML for broken internal links and anchors: none found.
- Lighthouse (mobile): Accessibility, Best Practices and SEO all 100 on the Home page.
- Browser tests (Chrome DevTools) at 1440×900 and 390×844: nav dropdown (mouse, keyboard, Esc), mobile menu, form validation, the mailto fallback, the endpoint error path, the Retrieval Trace sequence and the reduced-motion version.
