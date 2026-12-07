// Builds photo Pinterest pins (1000x1500) for every post before `astro build`.
// Output: public/images/pins/photo/<slug>-p1.png, -p2.png, -p3.png
// Photos come from each post's cover and inline Pexels images, downloaded at build time.
// If a photo cannot be downloaded, the pin is skipped and the post keeps its text pin.
// Local test without internet: PIN_TEST_IMAGE=/path/to/photo.jpg node scripts/photo-pins.mjs
import fs from 'node:fs';
import path from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';

const W = 1000, H = 1500;
const OUT = 'public/images/pins/photo';
const FD = 'node_modules/@fontsource';
const font = (p) => fs.readFileSync(path.join(FD, p));
const fonts = [
  { name: 'Fraunces', data: font('fraunces/files/fraunces-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'Fraunces', data: font('fraunces/files/fraunces-latin-400-italic.woff'), weight: 400, style: 'italic' },
  { name: 'Nunito', data: font('nunito/files/nunito-latin-700-normal.woff'), weight: 700, style: 'normal' },
  { name: 'Caveat', data: font('caveat/files/caveat-latin-600-normal.woff'), weight: 600, style: 'normal' },
];
const INK = '#2a2420', ACCENT = '#b8674a', CREAM = '#fbf7f2', MUTED = '#7a6d64';

const h = (type, style = {}, ...children) => ({
  type,
  props: { style: { display: 'flex', ...style }, children: children.flat().filter((c) => c !== null && c !== undefined && c !== false) },
});
const img = (src, style) => ({ type: 'img', props: { src, style } });

const pexels = (id) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1100`;

async function photo(url) {
  if (process.env.PIN_TEST_IMAGE) {
    return 'data:image/jpeg;base64,' + fs.readFileSync(process.env.PIN_TEST_IMAGE).toString('base64');
  }
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!r.ok) return null;
    const buf = Buffer.from(await r.arrayBuffer());
    return 'data:image/jpeg;base64,' + buf.toString('base64');
  } catch {
    return null;
  }
}

function splitTitle(title) {
  const clean = title.replace(/\s*\(.*?\)\s*/g, ' ').trim();
  const m = clean.match(/^(\d+)\s+(.*)$/);
  return m ? { num: m[1], rest: m[2] } : { num: '', rest: clean };
}

// Design 1: photo on top, cream title card below
function design1(t, p) {
  const { num, rest } = splitTitle(t);
  return h('div', { width: W, height: H, flexDirection: 'column', background: CREAM },
    img(p, { width: W, height: 860, objectFit: 'cover' }),
    h('div', { flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, padding: '30px 70px 40px', borderTop: `10px solid ${ACCENT}` },
      h('div', { fontFamily: 'Caveat', fontSize: 52, color: ACCENT }, 'small space ideas'),
      h('div', { fontFamily: 'Fraunces', fontWeight: 700, fontSize: 70, color: INK, textAlign: 'center', lineHeight: 1.12, marginTop: 10, justifyContent: 'center' },
        num ? `${num} ${rest}` : rest),
      h('div', { width: 120, height: 4, background: ACCENT, marginTop: 28, marginBottom: 22 }),
      h('div', { fontFamily: 'Nunito', fontWeight: 700, fontSize: 28, letterSpacing: 3, color: MUTED }, 'COZY NEST'),
    ),
  );
}

// Design 2: full photo with a dark fade and white text
function design2(t, p) {
  const { num, rest } = splitTitle(t);
  return h('div', { width: W, height: H, position: 'relative', background: INK },
    img(p, { position: 'absolute', top: 0, left: 0, width: W, height: H, objectFit: 'cover' }),
    h('div', { position: 'absolute', top: 0, left: 0, width: W, height: H, backgroundImage: 'linear-gradient(180deg, rgba(20,14,10,0) 30%, rgba(20,14,10,0.55) 58%, rgba(20,14,10,0.88) 100%)' }),
    h('div', { position: 'absolute', top: 60, left: 60, background: CREAM, color: INK, borderRadius: 40, padding: '12px 30px', fontFamily: 'Nunito', fontWeight: 700, fontSize: 28, letterSpacing: 2 }, 'SAVE FOR LATER'),
    h('div', { position: 'absolute', left: 70, right: 70, bottom: 90, flexDirection: 'column' },
      num ? h('div', { fontFamily: 'Fraunces', fontWeight: 700, fontSize: 190, color: '#ffffff', lineHeight: 1 }, num) : null,
      h('div', { fontFamily: 'Fraunces', fontWeight: 700, fontSize: 78, color: '#ffffff', lineHeight: 1.1, marginTop: 8 }, rest),
      h('div', { fontFamily: 'Fraunces', fontStyle: 'italic', fontSize: 38, color: '#f3dccd', marginTop: 26 }, 'easy, cozy & budget-friendly · Cozy Nest'),
    ),
  );
}

// Design 3: two photos with a title band in the middle
function design3(t, p1, p2) {
  const { num, rest } = splitTitle(t);
  return h('div', { width: W, height: H, flexDirection: 'column', background: CREAM },
    img(p1, { width: W, height: 560, objectFit: 'cover' }),
    h('div', { flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: 420, background: ACCENT, padding: '0 60px' },
      h('div', { fontFamily: 'Caveat', fontSize: 50, color: '#ffe4d6' }, 'tiny home, big ideas'),
      h('div', { fontFamily: 'Fraunces', fontWeight: 700, fontSize: 66, color: '#ffffff', textAlign: 'center', lineHeight: 1.12, marginTop: 6, justifyContent: 'center' },
        num ? `${num} ${rest}` : rest),
    ),
    img(p2, { width: W, height: 520, objectFit: 'cover' }),
  );
}

async function render(tree, out) {
  const svg = await satori(tree, { width: W, height: H, fonts });
  const png = new Resvg(svg, { fitTo: { mode: 'width', value: W } }).render().asPng();
  fs.writeFileSync(out, png);
}

fs.mkdirSync(OUT, { recursive: true });
const posts = fs.readdirSync('src/content/posts').filter((f) => f.endsWith('.mdoc'));
let made = 0, skipped = 0;
for (const file of posts) {
  const slug = file.replace(/\.mdoc$/, '');
  const txt = fs.readFileSync(path.join('src/content/posts', file), 'utf8');
  const title = (txt.match(/^title:\s*(.+)$/m)?.[1] || '').trim().replace(/^["']|["']$/g, '');
  const coverId = txt.match(/^coverImageUrl:\s*"?(\d+)"?/m)?.[1];
  const inline = [...txt.matchAll(/images\.pexels\.com\/photos\/(\d+)\//g)].map((m) => m[1]);
  const ids = [...new Set([coverId, ...inline].filter(Boolean))];
  if (!ids.length) continue;
  const [a, b, c] = await Promise.all([ids[0], ids[1] || ids[0], ids[2] || ids[1] || ids[0]].map((id) => photo(pexels(id))));
  const jobs = [
    [`${slug}-p1.png`, a && (() => design1(title, a))],
    [`${slug}-p2.png`, b && (() => design2(title, b))],
    [`${slug}-p3.png`, a && c && (() => design3(title, c, a))],
  ];
  for (const [name, mk] of jobs) {
    if (!mk) { skipped++; continue; }
    await render(mk(), path.join(OUT, name));
    made++;
  }
}
console.log(`photo pins: ${made} made, ${skipped} skipped`);
