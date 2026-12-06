"""Generate elegant text Pinterest pins (1000x1500) for posts without one.
Usage: python3 scripts/make_pins.py   (delete a pin to regenerate it)
Photo pins made in Canva usually perform even better."""
import re, glob, os, textwrap
from PIL import Image, ImageDraw, ImageFont

FD = 'node_modules/@fontsource'
SERIF = f'{FD}/playfair-display/files/playfair-display-latin-700-normal.woff'
SERIF_I = f'{FD}/playfair-display/files/playfair-display-latin-400-italic.woff'
SANS = f'{FD}/dm-sans/files/dm-sans-latin-700-normal.woff'
HAND = f'{FD}/caveat/files/caveat-latin-600-normal.woff'
PALETTE = {'bedroom': '#e9d3c3', 'living-room': '#d9e0d0', 'kitchen': '#efdcc0',
           'apartment': '#d6dfe6', 'bathroom': '#e2d9e8', 'seasonal': '#ecd0cb'}
INK, ACCENT, CREAM = (42, 36, 32), (184, 103, 74), (251, 247, 242)

def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))
def center(d, y, text, font, fill, w=1000):
    d.text(((w - d.textlength(text, font=font)) / 2, y), text, font=font, fill=fill)

def make(title, cat, out, w=1000, h=1500):
    img = Image.new('RGB', (w, h), hexrgb(PALETTE.get(cat, '#e9d3c3')))
    d = ImageDraw.Draw(img)
    # cream card
    d.rounded_rectangle([60, 60, w - 60, h - 60], 40, fill=CREAM)
    d.rounded_rectangle([84, 84, w - 84, h - 84], 30, outline=ACCENT, width=3)
    center(d, 150, 'small space ideas', ImageFont.truetype(HAND, 64), ACCENT)
    m = re.match(r'^(\d+)\s+(.*)$', title)
    y = 260
    if m:
        center(d, y, m.group(1), ImageFont.truetype(SERIF, 230), INK); y += 290
        title = m.group(2)
    f = ImageFont.truetype(SERIF, 74)
    for line in textwrap.wrap(title, 17):
        center(d, y, line, f, INK); y += 92
    y += 30
    d.line([(w/2 - 70, y), (w/2 + 70, y)], fill=ACCENT, width=4)
    center(d, y + 40, 'easy • cozy • budget-friendly', ImageFont.truetype(SERIF_I, 40), (122, 109, 100))
    fb = ImageFont.truetype(SANS, 32)
    d.rounded_rectangle([w/2 - 250, h - 260, w/2 + 250, h - 180], 40, fill=ACCENT)
    center(d, h - 240, 'READ ALL THE IDEAS', fb, (255, 255, 255))
    center(d, h - 160, 'Cozy Nest', ImageFont.truetype(SERIF_I, 44), INK)
    img.save(out, optimize=True)

for path in glob.glob('src/content/posts/*.mdoc'):
    txt = open(path, encoding='utf-8').read()
    title = re.search(r'^title:\s*(.+)$', txt, re.M).group(1).strip().strip('"\'')
    cat = re.search(r'^category:\s*(.+)$', txt, re.M).group(1).strip()
    slug = os.path.splitext(os.path.basename(path))[0]
    out = f'public/images/pins/{slug}.png'
    if not os.path.exists(out):
        make(title, cat, out); print('pin', out)

og = Image.new('RGB', (1200, 630), CREAM); d = ImageDraw.Draw(og)
d.rectangle([0, 0, 1200, 630], fill=(233, 211, 195)); d.rounded_rectangle([40, 40, 1160, 590], 30, fill=CREAM)
center(d, 170, 'little homes, big heart', ImageFont.truetype(HAND, 60), ACCENT, 1200)
center(d, 250, 'Cozy Nest', ImageFont.truetype(SERIF, 120), INK, 1200)
center(d, 420, 'Small space decor ideas', ImageFont.truetype(SERIF_I, 44), (122, 109, 100), 1200)
og.save('public/og-default.png', optimize=True)
