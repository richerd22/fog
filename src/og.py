"""OG image + touch icon for The Fog: one beam through haze over a dark stage. No brand marks."""
import os, sys, random
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageChops
H = os.path.dirname(os.path.abspath(__file__))
OUT = os.environ.get("FOG_OUT", "/home/claude/fog")
T = lambda n, s: ImageFont.truetype(f"{H}/ttf/{n}.ttf", s)
W, Hh = 1200, 630
BG, INK, AMBER, MUTED = (7, 8, 11), (238, 241, 245), (255, 181, 71), (154, 163, 173)


def haze(w, h, seed=3, n=260):
    random.seed(seed); im = Image.new("L", (w, h), 0); d = ImageDraw.Draw(im)
    for _ in range(n):
        x, y, r = random.uniform(0, w), random.uniform(0, h), random.uniform(20, 90)
        d.ellipse([x - r, y - r, x + r, y + r], fill=random.randint(30, 80))
    return im.filter(ImageFilter.GaussianBlur(28))


def scene(w, h, fx, s=1.0):
    im = Image.new("RGB", (w, h), BG)
    cone = Image.new("L", (w, h), 0); ImageDraw.Draw(cone).polygon([(fx - 8 * s, 30 * s), (fx + 8 * s, 30 * s), (fx + 230 * s, h - 40 * s), (fx - 120 * s, h - 40 * s)], fill=255)
    cone = cone.filter(ImageFilter.GaussianBlur(6 * s))
    hz = haze(w, h)
    lit = ImageChops.multiply(cone, hz.point(lambda v: min(255, v * 3 + 40)))
    beam = Image.new("RGB", (w, h), (255, 214, 150))
    im = Image.composite(beam, im, lit)
    amb = Image.new("RGB", (w, h), (60, 66, 78)); im = Image.composite(amb, im, hz.point(lambda v: v // 3))
    d = ImageDraw.Draw(im)
    d.ellipse([fx + 55 * s - 150 * s, h - 52 * s, fx + 55 * s + 150 * s, h - 28 * s], fill=(255, 205, 130))
    d.rectangle([0, 14 * s, w, 22 * s], fill=(22, 25, 31)); d.rectangle([fx - 14 * s, 18 * s, fx + 14 * s, 38 * s], fill=(42, 46, 54))
    return im


im = scene(W, Hh, 860)
d = ImageDraw.Draw(im)
n_src = sys.argv[1] if len(sys.argv) > 1 else ""
d.text((60, 70), "COLD.FYI DEEP DIVE NO. 25", font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
d.text((56, 100), "THE", font=T("anton-latin-400-normal", 120), fill=INK)
d.text((56, 228), "FOG", font=T("anton-latin-400-normal", 230), fill=AMBER)
d.text((60, 548), "FOG.COLD.FYI" + (f"  -  {n_src} SOURCES" if n_src else ""), font=T("ibm-plex-mono-latin-600-normal", 22), fill=MUTED)
im.save(f"{OUT}/og.png")
scene(180, 180, 70, .28).save(f"{OUT}/apple-touch-icon.png")
print("og ok")
