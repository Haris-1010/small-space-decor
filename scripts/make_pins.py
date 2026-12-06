"""Generate simple text-based Pinterest pins (1000x1500) for posts.
Usage: python3 scripts/make_pins.py
Replace these with real photo pins in Canva later for better results."""
import re, glob, os, textwrap
from PIL import Image, ImageDraw, ImageFont

COLORS = {'bedroom': '#c9a38a', 'living-room': '#9fb39a', 'kitchen': '#d4b483',
          'apartment': '#a7b8c9', 'bathroom': '#b9a9c9', 'seasonal': '#c98a8a'}
SERIF = '/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf'
SANS = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
SITE = 'COZY NEST'

def hexrgb(h): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def make(title, cat, out, w=1000, h=1500):
    base = hexrgb(COLORS.get(cat, '#c9a38a'))
    img = Image.new('RGB', (w, h), (251, 248, 244))
    d = ImageDraw.Draw(img)
    # top colour block with soft gradient
    m = re.match(r'^(\d+)\s+(.*)$', title)
    lines = textwrap.wrap((m.group(2) if m else title).upper(), 18)
    block = max(int(h * .62), 470 + (180 if m else 0) + 84 * len(lines) + 60)
    for y in range(block):
        t = y / block
        c = tuple(int(base[i] * (1 - t * .25) + 255 * t * .1) for i in range(3))
        d.line([(0, y), (w, y)], fill=c)
    # house icon
    cx, cy = w // 2, 250
    d.polygon([(cx - 110, cy + 10), (cx, cy - 90), (cx + 110, cy + 10)], fill=(251, 248, 244))
    d.rectangle([cx - 85, cy + 10, cx + 85, cy + 150], fill=(251, 248, 244))
    d.rectangle([cx - 22, cy + 70, cx + 22, cy + 150], fill=base)
    # title
    y = 470
    if m:
        f_num = ImageFont.truetype(SERIF, 150)
        tw = d.textlength(m.group(1), font=f_num)
        d.text(((w - tw) / 2, y), m.group(1), font=f_num, fill=(255, 255, 255))
        y += 180
    f = ImageFont.truetype(SERIF, 68)
    for line in lines:
        tw = d.textlength(line, font=f)
        d.text(((w - tw) / 2, y), line, font=f, fill=(255, 255, 255))
        y += 84
    # bottom band
    f2 = ImageFont.truetype(SANS, 40)
    sub = 'SMALL SPACE IDEAS'
    d.text(((w - d.textlength(sub, font=f2)) / 2, block + 70), sub, font=f2, fill=(181, 105, 74))
    f3 = ImageFont.truetype(SERIF, 56)
    d.text(((w - d.textlength(SITE, font=f3)) / 2, h - 230), SITE, font=f3, fill=(43, 38, 34))
    f4 = ImageFont.truetype(SANS, 30)
    cta = 'TAP TO SEE ALL IDEAS  >'
    d.rounded_rectangle([w/2 - 260, h - 140, w/2 + 260, h - 70], 35, fill=(181, 105, 74))
    d.text(((w - d.textlength(cta, font=f4)) / 2, h - 123), cta, font=f4, fill=(255, 255, 255))
    img.save(out, optimize=True)

for path in glob.glob('src/content/posts/*.mdoc'):
    txt = open(path, encoding='utf-8').read()
    title = re.search(r'^title:\s*(.+)$', txt, re.M).group(1).strip().strip('"\'')
    cat = re.search(r'^category:\s*(.+)$', txt, re.M).group(1).strip()
    slug = os.path.splitext(os.path.basename(path))[0]
    out = f'public/images/pins/{slug}.png'
    if not os.path.exists(out):
        make(title, cat, out); print('pin', out)

# default social image
og = Image.new('RGB', (1200, 630), (181, 105, 74)); d = ImageDraw.Draw(og)
f = ImageFont.truetype(SERIF, 90); t = 'Cozy Nest'
d.text(((1200 - d.textlength(t, font=f)) / 2, 220), t, font=f, fill=(255, 255, 255))
f = ImageFont.truetype(SANS, 36); t = 'Small space decor ideas'
d.text(((1200 - d.textlength(t, font=f)) / 2, 350), t, font=f, fill=(251, 248, 244))
og.save('public/og-default.png', optimize=True)
