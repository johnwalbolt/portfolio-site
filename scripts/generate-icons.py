#!/usr/bin/env python3
"""Regenerate the site icons: a 'JW' monogram in SF Pro, white on #222222.

Run from the portfolio directory:  python3 scripts/generate-icons.py

Needs Pillow and SF Pro installed locally (Apple's developer download puts
it in /Library/Fonts or ~/Library/Fonts). SF Pro is not redistributable, so
the fonts are not in this repo and the PNGs this writes are committed as the
build output.

Sizes are tuned individually rather than scaled from one master. 'W' needs
three stems and two counters, which is about six pixels of structure it does
not have at 16px, so the small icon is set tighter and heavier than the large
one. That is ordinary optical sizing, not an inconsistency.
"""

from PIL import Image, ImageDraw, ImageFont
import os
import sys

FONT_DIRS = ["/Library/Fonts", os.path.expanduser("~/Library/Fonts")]
INK = "#222222"  # the near-black the h1 uses
PAPER = "#FFFFFF"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "public")


def render(size, font_file, pad_ratio, radius_ratio=0.2237, supersample=1):
    """Draw 'JW' fitted to the box by width and centred on its own ink bounds.

    Font metrics include descender space that neither J nor W fills, so
    centring by metrics sits the pair visibly high. Centring on the ink box
    is what makes it look centred.

    supersample=1 renders through FreeType at the final size. Comparing the
    two at 16px, that is sharper than drawing large and downsampling, which
    softens exactly the strokes that are already marginal.
    """
    # Resolved by hand against both font directories. Handing PIL a path it
    # cannot open makes it fall back to searching the system directories by
    # basename, which would quietly render some other face rather than fail.
    path = next((os.path.join(d, font_file) for d in FONT_DIRS
                 if os.path.exists(os.path.join(d, font_file))), None)
    if path is None:
        sys.exit(f"Missing font {font_file} in {' or '.join(FONT_DIRS)}.\n"
                 "Install SF Pro from developer.apple.com/fonts")

    S = size * supersample
    img = Image.new("RGBA", (S, S), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    if radius_ratio:
        d.rounded_rectangle([0, 0, S - 1, S - 1], radius=S * radius_ratio, fill=INK)
    else:
        d.rectangle([0, 0, S - 1, S - 1], fill=INK)

    avail = S * (1 - 2 * pad_ratio)
    lo, hi = 1.0, float(S)
    for _ in range(50):
        mid = (lo + hi) / 2
        f = ImageFont.truetype(path, max(1, int(round(mid))))
        l, t, r, b = d.textbbox((0, 0), "JW", font=f)
        if (r - l) > avail:
            hi = mid
        else:
            lo = mid

    f = ImageFont.truetype(path, max(1, int(round(lo))))
    l, t, r, b = d.textbbox((0, 0), "JW", font=f)
    x = (S - (r - l)) / 2 - l
    y = (S - (b - t)) / 2 - t
    d.text((x, y), "JW", font=f, fill=PAPER)

    return img.resize((size, size), Image.LANCZOS) if supersample > 1 else img


def main():
    os.makedirs(OUT, exist_ok=True)

    # Browser tab. 32px is what a retina display actually requests for a
    # 16pt slot, so it is rendered at native size rather than downscaled.
    render(32, "SF-Pro-Text-Semibold.otf", pad_ratio=0.10).save(
        os.path.join(OUT, "favicon.png")
    )

    # The 1x fallback. Bold and nearly edge to edge: at this size the choice
    # is between a cramped mark and an illegible one.
    render(16, "SF-Pro-Text-Bold.otf", pad_ratio=0.05).save(
        os.path.join(OUT, "favicon-16.png")
    )

    # iOS home screen. No corner radius and no transparency on purpose: iOS
    # applies its own rounded mask, so a pre-rounded icon gets clipped twice
    # and shows dark slivers at the corners. The padding keeps the letters
    # inside that mask. Display is the optical size Apple intends this large,
    # and Semibold matches the weight of the name on the page.
    render(180, "SF-Pro-Display-Semibold.otf", pad_ratio=0.18,
           radius_ratio=0, supersample=4).save(os.path.join(OUT, "apple-icon.png"))

    for name in ("favicon.png", "favicon-16.png", "apple-icon.png"):
        p = os.path.join(OUT, name)
        print(f"{name:18s} {Image.open(p).size}  {os.path.getsize(p):>6,} bytes")


if __name__ == "__main__":
    main()
