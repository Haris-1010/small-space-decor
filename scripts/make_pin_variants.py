"""Extra pin designs per post: <slug>-2.png (dark) and <slug>-3.png (idea list).
Usage: python3 scripts/make_pin_variants.py  (delete a file to regenerate it)"""
import re, glob, os, textwrap
from PIL import Image, ImageDraw, ImageFont
FD = 'node_modules/@fontsource'
SERIF = f'{FD}/fraunces/files/fraunces-latin-700-normal.woff'
SERIF_I = f'{FD}/fraunces/files/fraunces-latin-400-italic.woff'
SANS = f'{FD}/nunito/files/nunito-latin-700-normal.woff'
SANS_R = f'{FD}/nunito/files/nunito-latin-400-normal.woff'
HAND = f'{FD}/caveat/files/caveat-latin-600-normal.woff'
INK, ACCENT, CREAM, MUTED = (42, 36, 32), (184, 103, 74), (251, 247, 242), (122, 109, 100)
DARK = {'bedroom': (74, 52, 44), 'living-room': (52, 66, 52), 'kitchen': (88, 64, 40),
        'apartment': (44, 58, 72), 'bathroom': (66, 54, 78), 'seasonal': (92, 40, 40)}
F = lambda p, s: ImageFont.truetype(p, s)
def center(d, y, t, f, fill, w=1000): d.text(((w - d.textlength(t, font=f)) / 2, y), t, font=f, fill=fill)
def wrap(d, text, f, maxw):
    words, lines, cur = text.split(), [], ''
    for w in words:
        t = (cur + ' ' + w).strip()
        if d.textlength(t, font=f) <= maxw: cur = t
        else: lines.append(cur); cur = w
    if cur: lines.append(cur)
    return lines

def dark(title, cat, out, w=1000, h=1500):
    bg = DARK.get(cat, INK)
    img = Image.new('RGB', (w, h), bg); d = ImageDraw.Draw(img)
    for i in range(0, w + h, 46):  # soft diagonal texture
        d.line([(i, 0), (i - h, h)], fill=tuple(min(255, c + 8) for c in bg), width=2)
    m = re.match(r'^(\d+)\s+(.*)$', title); num, rest = (m.group(1), m.group(2)) if m else ('', title)
    rest = re.sub(r'\s*\(.*?\)\s*', ' ', rest).strip()
    center(d, 170, 'save this for later', F(HAND, 62), (255, 210, 190))
    y = 280
    if num:
        center(d, y, num, F(SERIF, 260), CREAM); y += 320
    f = F(SERIF, 78)
    for line in wrap(d, rest, f, 820): center(d, y, line, f, CREAM); y += 96
    y += 40; d.line([(w/2 - 80, y), (w/2 + 80, y)], fill=(255, 210, 190), width=4)
    center(d, y + 40, 'renter-friendly  •  on a budget', F(SERIF_I, 40), (230, 215, 205))
    d.rounded_rectangle([w/2 - 260, h - 250, w/2 + 260, h - 168], 42, fill=CREAM)
    center(d, h - 230, 'SEE ALL THE IDEAS', F(SANS, 34), bg)
    center(d, h - 130, 'Cozy Nest', F(SERIF_I, 44), CREAM)
    img.save(out, optimize=True)

def listpin(title, cat, ideas, out, w=1000, h=1500):
    img = Image.new('RGB', (w, h), CREAM); d = ImageDraw.Draw(img)
    d.rectangle([0, 0, w, 470], fill=ACCENT)
    m = re.match(r'^(\d+)\s+(.*)$', title); rest = m.group(2) if m else title
    rest = re.sub(r'\s*\(.*?\)\s*', ' ', rest).strip()
    center(d, 70, 'tiny home, big ideas', F(HAND, 58), (255, 228, 214))
    f = F(SERIF, 70); y = 160
    for line in wrap(d, rest, f, 860)[:3]: center(d, y, line, f, (255, 255, 255)); y += 86
    y = 540
    center(d, y, 'a few of our favorites:', F(SERIF_I, 42), MUTED); y += 90
    fi = F(SANS, 40)
    for i, idea in enumerate(ideas[:5], 1):
        d.ellipse([110, y + 2, 170, y + 62], fill=ACCENT)
        n = str(i); d.text((140 - d.textlength(n, font=F(SANS, 34)) / 2, y + 8), n, font=F(SANS, 34), fill=(255, 255, 255))
        lines = wrap(d, idea, fi, 690)[:2]
        for j, ln in enumerate(lines): d.text((200, y + 6 + j * 50), ln, font=fi, fill=INK)
        y += 60 + 50 * len(lines)
    if m:
        center(d, y + 10, f'+ {int(m.group(1)) - min(5, len(ideas))} more ideas inside', F(SERIF_I, 40), ACCENT)
    d.rounded_rectangle([w/2 - 250, h - 210, w/2 + 250, h - 130], 40, fill=INK)
    center(d, h - 190, 'READ THE FULL LIST', F(SANS, 32), (255, 255, 255))
    center(d, h - 105, 'Cozy Nest', F(SERIF_I, 40), INK)
    img.save(out, optimize=True)

for path in sorted(glob.glob('src/content/posts/*.mdoc')):
    txt = open(path, encoding='utf-8').read()
    title = re.search(r'^title:\s*(.+)$', txt, re.M).group(1).strip().strip('"\'')
    cat = re.search(r'^category:\s*(.+)$', txt, re.M).group(1).strip()
    ideas = [re.sub(r'[*_`]', '', x).strip() for x in re.findall(r'^###\s+\d+\.\s+(.+)$', txt, re.M)]
    slug = os.path.splitext(os.path.basename(path))[0]
    o2, o3 = f'public/images/pins/{slug}-2.png', f'public/images/pins/{slug}-3.png'
    if not os.path.exists(o2): dark(title, cat, o2); print('pin', o2)
    if not os.path.exists(o3) and ideas: listpin(title, cat, ideas, o3); print('pin', o3)
