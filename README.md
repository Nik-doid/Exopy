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

## 3D scenes and fallback images
Live 3D lives in `src/components/scenes/`:
- `GlassFan.tsx`: hero glass fan (refractive slabs, emissive core, reflective floor).
- `FloatingUI.tsx`: Products floating UI panels (canvas-drawn UI textures, pinned scroll separation).
- Shared: `SceneCanvas.tsx` (DPR cap, adaptive quality, off-screen pause, context-loss fallback), `StudioLights.tsx`,
  `Effects.tsx`, `useScrollProgress.ts`.

Phones, reduced-motion users, browsers without WebGL and lost WebGL contexts see pre-rendered frames of the same
scenes: `public/img/hero-still*.webp` and `public/img/floating-ui-still*.webp`. After changing a scene, open
`/?still=hero` or `/?still=ui` in a desktop browser, click "Download still" (top left), and replace the WebP files
(desktop ~1600px, mobile ~900px).

## Motion
GSAP + ScrollTrigger drive scroll animation and Lenis gives smooth scrolling (`src/motion.ts`).
Both turn off automatically when the visitor prefers reduced motion.
