# Reconnaissance and research notes (2026-12-04)

## 1. What existed
- `F:\exopy-website` contained only `logo.png` (175×168 PNG, transparent). There was no framework, code or brand guide, so this is a greenfield build.
- Node 24.18 and npm 11.16 were installed.
- No RAG Engine or Slack Engine source code was found anywhere on the drive.
- An older Exopy marketing site exists at `F:\exopy`. The client chose not to use it as a source.

## 2. Brand information detected
- The logo uses one flat colour, **#49D257** (every opaque pixel). It has no secondary colours.
- The mark is a mirrored "¿?" pair with round dots, set beside the heavy, condensed, geometric caps wordmark "EXOPY".
- Its personality is inquisitive and friendly, with technical precision from the condensed caps.
- Light and dark versions, an icon-only version and an SVG do not exist. The icon-only `mark.png`, the favicons and the OG image were cut from the PNG by `docs/gen-icons.mjs`.

## 3. Decisions confirmed with the client
- Build fresh and ignore `F:\exopy`.
- Product names: **RAG Engine** and **Slack Engine**.
- Slack Engine works inside Slack. It answers from the same knowledge bases as RAG Engine, turns messages into tickets and tasks, summarizes threads and channels, and routes approvals.
- Contact form: POST to an endpoint from an environment variable, with an honest mailto fallback.

## 4. Technical limitations
- There is no backend, so form delivery depends on a third-party endpoint.
- The logo is raster only, which limits large-size sharpness.
- The display font (Bricolage variable, latin) is 131 KB. Under Slow 4G with a 4× CPU slowdown, the home page LCP is about 3.8 s. Subsetting the font to the weights and widths in use would cut it substantially (see the README).

## 5. Implementation approach
Astro 5 static site, TypeScript and plain CSS custom properties. No UI framework and no animation library: the interactions are small enough for vanilla scripts.

## 6. Design research
Eight sites reviewed: linear.app, vercel.com, anthropic.com, stripe.press, cohere.com, glean.com, supabase.com and the Awwwards technology category.

| Reference | What works | Adapted for Exopy | Not copied |
|---|---|---|---|
| linear.app | The product UI is the proof; figure-style editorial captions. | One focused product slice in the hero: the Retrieval Trace. | The dense collage of app screens. |
| anthropic.com | Restrained navigation; each product links to one artifact; calm editorial type. | A short nav, a single products dropdown, plain status language. | Abstract mission-first hero copy. |
| stripe.press | Catalogue-grade typography and metadata; type does the work. | Big condensed display type, mono metadata, rules instead of cards. | Its shop chrome and keyboard-label nav. |
| glean.com | A prompt becoming a cited answer makes RAG value visible. | The Retrieval Trace: a question, documents, matched passages, an answer with sources. | Stat walls, G2 badges, connector logo rows (no verified integrations exist). |

The research pointed to one direction: show the mechanism (question to sourced answer) instead of an abstract AI mood, and let typography and rules carry an editorial, light identity built on the logo's single green.
