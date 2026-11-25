"""Generate placeholder project thumbnails via the existing studio image pipeline.

Reuses F:/THE UNTOLD STORIES/studio/images.py (Cloudflare FLUX). Credentials come
from that studio's .env / environment variables only, never from this repo.
Run with the studio venv:  "F:/THE UNTOLD STORIES/studio/.venv/Scripts/python" scripts/gen-images.py
"""
import os
import sys
from pathlib import Path

STUDIO = Path(os.getenv("EXOPY_STUDIO_DIR", r"F:\THE UNTOLD STORIES\studio"))
OUT = Path(__file__).resolve().parent.parent / "public" / "img" / "projects"

sys.path.insert(0, str(STUDIO))
try:
    from dotenv import load_dotenv
    load_dotenv(STUDIO / ".env")
except ImportError:
    pass
import images  # noqa: E402
from PIL import Image  # noqa: E402

os.environ.setdefault("CF_STEPS", "8")  # schnell max: more detail than the studio default of 4

STYLE = ("hyperrealistic 3D render, octane render, ray traced reflections, glossy black obsidian and smoked glass "
         "materials, clear glass slabs with thin glowing emerald green #49D257 edge light, glossy black reflective floor mirroring the object, subsurface glow, rim lighting, shallow depth of field, "
         "85mm lens, dark charcoal studio cyclorama, soft contact shadow on floor, ultra detailed, premium product "
         "photography, centered composition, minimal abstract object")
PROMPTS = {
    "project-1": "a twisted infinite ribbon sculpture of black glass with a glowing green core, " + STYLE,
    "project-2": "floating stack of thick dark glass UI panels in perspective with glowing green chart lines, " + STYLE,
    "project-3": "miniature faceted black crystal mountain range on a pedestal with glowing green ridgelines, " + STYLE,
    "project-4": "cluster of polished black faceted stones levitating with green light leaking through cracks, " + STYLE,
    "project-5": "sharp black monolith tower with a thin vertical green light slit, reflections on wet floor, " + STYLE,
    "project-6": "translucent emerald green glass cube with beveled edges on black reflective floor, caustics, " + STYLE,
}
SEEDS = (211, 977)  # two candidates per subject: pick the better one, then rename to <name>.webp

OUT.mkdir(parents=True, exist_ok=True)
for name, prompt in PROMPTS.items():
    for seed in SEEDS:
        dest = OUT / f"{name}-s{seed}.webp"
        if dest.exists():
            continue
        tmp = OUT / f"{name}.tmp.jpg"
        # FLUX schnell on Cloudflare ignores the seed param, so vary the prompt slightly per seed
        try:
            images.generate(f"{prompt}, variation {seed}", seed, 1280, 960, str(tmp))
        except images.Unsafe:  # the filter has false positives: skip, tweak the prompt, rerun
            print("blocked", dest.name)
            continue
        Image.open(tmp).save(dest, "WEBP", quality=82, method=6)
        tmp.unlink()
        print("ok", dest.name)
