# EXOPY website

Vite + React + TypeScript single-page site. 3D hero uses React Three Fiber (lazy-loaded); motion uses `motion`.

```bash
npm install
npm run dev      # local dev
npm run build    # type-check + production build into dist/
npm run preview  # serve the build
```

## Editing content
All copy and data live in `src/content/site.ts`: company info, services, products, projects,
process, principles, technologies, testimonials, FAQ, contact and social links.
Entries marked `placeholder: true` are demo content: replace them before launch.

- **Products / projects**: placeholders show a "Demo project" / "Placeholder" badge until `placeholder` is removed.
- **Testimonials**: the section stays hidden until at least one real (non-placeholder) testimonial exists.
- **Contact form**: set `VITE_CONTACT_ENDPOINT` (e.g. in `.env`) to any endpoint that accepts a JSON POST
  (Formspree, a Cloudflare Worker, etc.). Without it the form validates and shows a "not connected yet" notice.
- **Email, location, socials**: fill `contact.email`, `contact.location` and `socials[].href`.

## Images
Project thumbnails in `public/img/projects/` were generated with `scripts/gen-images.py`, which reuses the
studio Cloudflare FLUX pipeline. Credentials come only from that studio's `.env`, never from this repo.
Delete an image and rerun the script to regenerate it.

## Hero still (fallback image)
Phones, reduced-motion users and browsers without WebGL see `public/img/hero-still*.webp`, a frame of the
real 3D scene. After changing `src/components/HeroScene.tsx`, open `/?still` on a desktop browser, click
"Download still", and replace the WebP files (desktop ~1600px tall, mobile cropped ~900px).

## Motion
GSAP + ScrollTrigger drive scroll animation and Lenis gives smooth scrolling (`src/motion.ts`).
Both turn off automatically when the visitor prefers reduced motion.
