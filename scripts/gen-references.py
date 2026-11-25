"""Replace the EXOPY design reference images with Cloudflare FLUX renders.

Reuses F:/THE UNTOLD STORIES/studio/images.py (credentials from that studio's .env only).
Run:  "F:/THE UNTOLD STORIES/studio/.venv/Scripts/python" scripts/gen-references.py [name ...]
With names (e.g. dashboard glass-rings) only those images are regenerated.
"""
import os
import sys
from pathlib import Path

STUDIO = Path(os.getenv("EXOPY_STUDIO_DIR", r"F:\THE UNTOLD STORIES\studio"))
REF = Path(__file__).resolve().parent.parent / "exopy-design-references"
sys.path.insert(0, str(STUDIO))
try:
    from dotenv import load_dotenv
    load_dotenv(STUDIO / ".env")
except ImportError:
    pass
os.environ.setdefault("CF_STEPS", "8")
import images  # noqa: E402
from PIL import Image  # noqa: E402

LOOK = ("hyperrealistic 3D render, octane render, ray traced reflections and refraction, near-black #080A09 background, "
        "graphite and silver surfaces, controlled emerald green #49D257 accent light, cinematic studio lighting, "
        "shallow depth of field, premium luxury technology aesthetic, minimal, ultra detailed, 8k")
UI = ("abstract interface built from shapes only: rounded rectangles, area charts, toggles, progress bars and dots, "
      "no letters, no words, no numbers, ")

# (folder, file, (w, h), prompt)
JOBS = [
    ("01-ART-DIRECTION", "exopy-master-moodboard", (1920, 1080),
     "art direction board seen from above: grid of physical samples on black slate, an emerald glass ring, a dark chrome "
     "sphere, a frosted glass card with a green line chart, brushed silver plate, a black glass slab with green edge light, "
     "neatly arranged with generous spacing, " + LOOK),
    ("01-ART-DIRECTION", "moodboard-01", (1920, 1080),
     "brand identity still life: a polished black monolith, a translucent emerald glass sphere and a silver ring arranged "
     "on a dark reflective plinth, single green rim light, " + LOOK),
    ("01-ART-DIRECTION", "moodboard-02", (1920, 1080),
     "luxury technology still life: dark chrome and smoked glass objects, precision machined aluminium, a glowing green "
     "core inside a glass cube, reflections on black marble, " + LOOK),
    ("01-ART-DIRECTION", "moodboard-03", (1920, 1080),
     "dark minimal composition: a large floating smoked glass cube with a small glowing green sphere inside, placed off "
     "centre, clean negative space, crisp floor reflection, " + LOOK),
    ("02-HERO-3D", "glass-rings", (1920, 1080),
     "three interlocking tilted transparent emerald glass rings orbiting a small glowing green energy core, refraction, "
     "chromatic edges, floating above a glossy black reflective floor, " + LOOK),
    ("02-HERO-3D", "energy-core", (1920, 1080),
     "close-up of a glowing green energy core inside nested smoked glass shells, volumetric light rays, bloom, caustics on "
     "a dark floor, " + LOOK),
    ("02-HERO-3D", "chrome-sculpture", (1920, 1080),
     "abstract sculpture of a mirror-polished dark chrome torus knot intertwined with translucent glass, one green edge "
     "light, studio cyclorama, " + LOOK),
    ("02-HERO-3D", "hero-composition", (1920, 1080),
     "wide cinematic composition, left half completely empty dark space, on the right a fan of thin transparent glass slabs "
     "arranged radially around a glowing green core, reflected in a glossy black floor, " + LOOK),
    ("03-PRODUCT-DESIGN", "dashboard", (1920, 1080),
     "floating dark graphite SaaS dashboard panel tilted in perspective, " + UI + "one glowing green area chart, thin "
     "bright glass edges, soft halo, " + LOOK),
    ("03-PRODUCT-DESIGN", "glass-interface", (1920, 1080),
     "layered frosted glass interface cards stacked at different depths, " + UI + "thin glowing edges, green active "
     "toggle, " + LOOK),
    ("03-PRODUCT-DESIGN", "product-showcase", (1920, 1080),
     "premium product stage: a dark laptop and a phone floating in perspective with glass UI panels hovering around them, "
     + UI + "green accent on the active chart, reflective floor, " + LOOK),
    ("03-PRODUCT-DESIGN", "floating-cards", (1920, 1080),
     "several frosted glass UI cards floating at different depths, foreground sharp, background cards blurred and dimmed, "
     + UI + "one green sparkline, " + LOOK),
    ("04-TYPOGRAPHY-LAYOUT", "typography", (1600, 2000),
     "tall vertical composition: a stack of thick dark chrome and clear glass geometric blocks balanced on each other, "
     "one block glowing emerald green inside, dramatic top light, glossy floor, no letters, " + LOOK),
    ("04-TYPOGRAPHY-LAYOUT", "editorial-layout", (1920, 1080),
     "isometric view of floating dark graphite website panels stacked in layers like a sliced web page, each panel with "
     "subtle glass edges, top panel showing an emerald glass ring object, thin green accent line, no text, " + LOOK),
    ("04-TYPOGRAPHY-LAYOUT", "grid-composition", (1920, 1080),
     "experimental grid of floating black glass tiles of varied sizes in 3D space, some tiles lit with green edge light, "
     "precise spacing, perspective depth, no text, " + LOOK),
    ("05-PORTFOLIO", "project-gallery", (1920, 1080),
     "3D gallery of floating dark framed project panels arranged in a gentle arc, each showing an abstract glass render, "
     "one panel lit with a green border, reflective floor, no text, " + LOOK),
    ("05-PORTFOLIO", "digital-artwork", (1920, 1080),
     "experimental digital artwork: flowing liquid black glass ribbon with green light trapped inside, suspended in space, "
     + LOOK),
    ("05-PORTFOLIO", "project-cards", (1600, 2000),
     "three large tall dark glass cards floating one behind another in perspective, the front card shows a glossy black "
     "twisted ribbon sculpture with green light, rear cards dimmed and blurred, front card has thin green border glow, no text, " + LOOK),
    ("06-MATERIALS-LIGHTING", "emerald-glass", (1920, 1080),
     "material study: row of emerald tinted glass spheres, cubes and cylinders with varied thickness, refraction, caustics, "
     "green rim light, on black glossy surface, " + LOOK),
    ("06-MATERIALS-LIGHTING", "dark-chrome", (1920, 1080),
     "material study: dark chrome and polished gunmetal spheres and bars, near-black environment reflections, one green "
     "edge light, " + LOOK),
    ("06-MATERIALS-LIGHTING", "studio-lighting", (1920, 1080),
     "three point studio lighting setup on a black glass object: large soft key light top-left, green rim light right, "
     "dark fill, visible softboxes reflected in the surface, " + LOOK),
    ("07-MOTION-STORYBOARDS", "hero-animation", (1920, 1080),
     "film strip of four sequential frames side by side showing thin glass slabs stacked closed, then fanning open around "
     "a green core, then fully open and glowing, separated by thin dark gaps, no text, " + LOOK),
    ("07-MOTION-STORYBOARDS", "product-reveal", (1920, 1080),
     "four sequential frames side by side showing glass UI panels tightly stacked, then separating in depth, then fanned "
     "out floating around a dark laptop, separated by thin gaps, " + UI + LOOK),
    ("07-MOTION-STORYBOARDS", "process-timeline", (1920, 1080),
     "five glass slabs standing in a row on a dark reflective floor connected by a thin light line, the slabs lighting up "
     "green one after another from left to right, cinematic, no text, " + LOOK),
]

only = set(sys.argv[1:])
for folder, name, (w, h), prompt in JOBS:
    if only and name not in only:
        continue
    dest = REF / folder / f"{name}.png"
    tmp = dest.with_suffix(".tmp.jpg")
    try:
        images.generate(prompt, 7, w, h, str(tmp))
    except images.Unsafe:
        print("blocked", name)
        continue
    Image.open(tmp).save(dest, "PNG", optimize=True)
    tmp.unlink()
    print("ok", f"{folder}/{name}.png")
