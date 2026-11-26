// Generates the Japanese-style artwork for the Nijiro site.
// Run: npm run gen:art:v2   (writes to v2/public/art)
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const out = fileURLToPath(new URL('../public/art/', import.meta.url));
mkdirSync(out, { recursive: true });

let seed = 8_8_2026;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = (n) => Math.round(n * 10) / 10;
const save = (name, svg) => {
  writeFileSync(out + name, svg);
  console.log('wrote', name, (svg.length / 1024).toFixed(1) + 'KB');
};

const P = {
  sumi: '#0f0e0c',
  washi: '#f5efe3',
  shu: '#e03c1f',
  beni: '#c3272b',
  kin: '#c9a55a',
  ai: '#1e3157',
  ai2: '#2b4470',
  sakura: '#f4b6c2',
  sakura2: '#f9dde3',
  matcha: '#7f9a5b',
};

/* ------------------------------------------------------------ ensō brush circle */
function enso(color) {
  const S = 1000, cx = 500, cy = 500, R = 360;
  const a0 = (-70 * Math.PI) / 180, span = (318 * Math.PI) / 180;
  const thick = (t) => 118 * Math.pow(1 - t, 0.5) + 7;
  let paths = '';
  for (let k = 0; k < 96; k++) {
    const o = r(-1, 1);
    const end = 1 - Math.abs(o) * r(0, 0.55) - r(0, 0.06);
    const wob = r(0, 6.28);
    let d = '';
    for (let t = 0; t <= end; t += 0.008) {
      const a = a0 + span * t;
      const rad = R + (o * thick(t)) / 2 + Math.sin(t * 9 + wob) * 2.2;
      d += `${t === 0 ? 'M' : 'L'}${f(cx + Math.cos(a) * rad)} ${f(cy + Math.sin(a) * rad)}`;
    }
    paths += `<path d="${d}" stroke-width="${f(r(2.2, 4.8))}" stroke-opacity="${f(r(0.45, 0.95))}"/>`;
  }
  // ink pooling where the brush lands
  const sa = a0;
  const blob = `<ellipse cx="${f(cx + Math.cos(sa) * R)}" cy="${f(cy + Math.sin(sa) * R)}" rx="62" ry="44" transform="rotate(${f((sa * 180) / Math.PI + 90)} ${f(cx + Math.cos(sa) * R)} ${f(cy + Math.sin(sa) * R)})" fill="${color}" opacity=".9"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}">${blob}<g fill="none" stroke="${color}" stroke-linecap="round">${paths}</g></svg>`;
}

/* ------------------------------------------------------------ seigaiha tile */
function seigaiha(bg, line, R = 40) {
  const W = 2 * R, H = R;
  let s = `<rect width="${W}" height="${H}" fill="${bg}"/>`;
  for (let row = -6; row <= 4; row++) {
    const y = (row * R) / 2;
    const off = row % 2 === 0 ? 0 : R;
    for (let col = -2; col <= 3; col++) {
      const x = col * 2 * R + off;
      s += `<circle cx="${x}" cy="${y}" r="${R}" fill="${bg}"/>`;
      for (let k = 1; k <= 4; k++) s += `<circle cx="${x}" cy="${y}" r="${f((R * k) / 4.4)}" fill="none" stroke="${line}" stroke-width="1.4"/>`;
      s += `<circle cx="${x}" cy="${y}" r="${R - 1}" fill="none" stroke="${line}" stroke-width="1.4"/>`;
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}

/* ------------------------------------------------------------- asanoha tile */
function asanoha(line, s = 64) {
  const h = (s * Math.sqrt(3)) / 2;
  const W = s, H = 2 * h;
  const pt = (i, j) => [i * s + (((j % 2) + 2) % 2) * (s / 2), j * h];
  let d = '';
  const tri = (a, b, c) => {
    const g = [(a[0] + b[0] + c[0]) / 3, (a[1] + b[1] + c[1]) / 3];
    d += `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}L${f(c[0])} ${f(c[1])}Z`;
    for (const v of [a, b, c]) d += `M${f(v[0])} ${f(v[1])}L${f(g[0])} ${f(g[1])}`;
  };
  for (let j = -1; j <= 2; j++)
    for (let i = -2; i <= 2; i++) {
      const even = ((j % 2) + 2) % 2 === 0;
      const k = even ? i : i + 1;
      tri(pt(i, j), pt(i + 1, j), pt(k, j + 1));
      const kk = even ? i : i + 1;
      tri(pt(kk, j + 1), pt(kk + 1, j + 1), pt(i + 1, j));
    }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${f(W)}" height="${f(H)}" viewBox="0 0 ${f(W)} ${f(H)}"><path d="${d}" fill="none" stroke="${line}" stroke-width="1"/></svg>`;
}

/* --------------------------------------------------------------- washi paper */
function washi() {
  const S = 360;
  let fibers = '';
  for (let i = 0; i < 70; i++) {
    const x = r(0, S), y = r(0, S), a = r(0, 6.28), l = r(10, 46);
    fibers += `<path d="M${f(x)} ${f(y)} q ${f(Math.cos(a + 0.6) * l * 0.5)} ${f(Math.sin(a + 0.6) * l * 0.5)} ${f(Math.cos(a) * l)} ${f(Math.sin(a) * l)}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
<filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="3" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45  0 0 0 0 .38  0 0 0 0 .28  0 0 0 .09 0"/></filter>
<rect width="${S}" height="${S}" filter="url(#n)"/>
<g fill="none" stroke="#a8946c" stroke-opacity=".22" stroke-width=".7" stroke-linecap="round">${fibers}</g></svg>`;
}

/* --------------------------------------------------------- gold leaf flakes */
function kinpaku() {
  const S = 700;
  let s = '';
  for (let i = 0; i < 90; i++) {
    const x = r(0, S), y = r(0, S), z = r(0.6, i % 9 === 0 ? 7 : 2.6);
    const pts = Array.from({ length: 5 }, (_, k) => {
      const a = (k / 5) * 6.28 + r(-0.4, 0.4), rr = z * r(0.6, 1.3);
      return `${f(x + Math.cos(a) * rr)},${f(y + Math.sin(a) * rr)}`;
    }).join(' ');
    s += `<polygon points="${pts}" fill="${P.kin}" opacity="${f(r(0.25, 0.85))}"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">${s}</svg>`;
}

/* ------------------------------------------------------- sumi-e mountains */
function mountains(colors, mist) {
  const W = 1600, H = 420;
  let s = '<defs>';
  colors.forEach((c, i) => {
    s += `<linearGradient id="m${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c}"/><stop offset=".75" stop-color="${c}" stop-opacity="${0.15 + i * 0.12}"/><stop offset="1" stop-color="${mist}" stop-opacity="0"/></linearGradient>`;
  });
  s += '</defs>';
  colors.forEach((c, i) => {
    const base = 120 + i * 70, amp = 120 - i * 18, ph = r(0, 6), fq = 0.0035 + i * 0.0012;
    let d = `M0 ${H}`;
    for (let x = 0; x <= W; x += 16) {
      const y = base - Math.abs(Math.sin(x * fq + ph)) * amp - Math.sin(x * 0.013 + ph * 2) * 16 - Math.sin(x * 0.041 + i) * 5;
      d += ` L${x} ${f(y)}`;
    }
    d += ` L${W} ${H}Z`;
    s += `<path d="${d}" fill="url(#m${i})"/>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice">${s}</svg>`;
}

/* ------------------------------------------------------------ ukiyo-e scenes */
const blossom = (x, y, rr, fill, rot = 0) => {
  let p = '';
  for (let k = 0; k < 5; k++) {
    const a = rot + (k / 5) * 360;
    p += `<path d="M0 0 C ${f(-rr * 0.55)} ${f(-rr * 0.5)} ${f(-rr * 0.45)} ${f(-rr * 1.05)} 0 ${f(-rr)} C ${f(rr * 0.45)} ${f(-rr * 1.05)} ${f(rr * 0.55)} ${f(-rr * 0.5)} 0 0Z" fill="${fill}" transform="rotate(${f(a)})"/>`;
  }
  return `<g transform="translate(${f(x)} ${f(y)})">${p}<circle r="${f(rr * 0.18)}" fill="${P.beni}"/></g>`;
};

function scene(kind) {
  const W = 800, H = 600;
  let s = '';
  if (kind === 'wave') {
    s += `<rect width="${W}" height="${H}" fill="${P.washi}"/>`;
    s += `<path d="M330 430 L400 330 L470 430Z" fill="${P.ai}"/><path d="M380 358 L400 330 L420 358 L410 352 L400 362 L390 352Z" fill="#fff"/>`;
    const bands = [P.ai, P.ai2, '#3d5b91', '#6f8cbf'];
    bands.forEach((c, i) => {
      const y0 = 300 + i * 70;
      s += `<path d="M-20 ${H} L-20 ${y0} C 120 ${y0 - 160 + i * 30} 260 ${y0 - 220 + i * 40} 330 ${y0 - 120} C 360 ${y0 - 60} 300 ${y0 - 30} 270 ${y0 - 70} C 420 ${y0 + 40} 620 ${y0 - 40} 820 ${y0 + 20} L820 ${H}Z" fill="${c}"/>`;
    });
    for (let i = 0; i < 26; i++) {
      const a = (i / 26) * Math.PI * 0.95 + 3.4;
      s += `<circle cx="${f(250 + Math.cos(a) * 110)}" cy="${f(210 + Math.sin(a) * 110)}" r="${f(r(5, 11))}" fill="#fff"/>`;
    }
  } else if (kind === 'fuji') {
    s += `<defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.sakura}"/><stop offset="1" stop-color="${P.washi}"/></linearGradient></defs>`;
    s += `<rect width="${W}" height="${H}" fill="url(#sk)"/><circle cx="560" cy="180" r="95" fill="${P.shu}"/>`;
    s += `<path d="M90 560 L380 190 Q400 170 420 190 L710 560Z" fill="${P.ai}"/>`;
    s += `<path d="M335 248 L380 190 Q400 170 420 190 L465 248 L440 236 L425 262 L405 238 L385 264 L368 236Z" fill="#fff"/>`;
    for (let i = 0; i < 4; i++) s += `<rect x="${f(r(-40, 300))}" y="${380 + i * 48}" width="${f(r(260, 480))}" height="16" rx="8" fill="#fff" opacity=".75"/>`;
  } else if (kind === 'bamboo') {
    s += `<rect width="${W}" height="${H}" fill="#e9eedb"/>`;
    for (let i = 0; i < 9; i++) {
      const x = 40 + i * 90 + r(-15, 15), w = r(22, 38), c = i % 2 ? P.matcha : '#5d7a3d';
      s += `<rect x="${f(x)}" y="-10" width="${f(w)}" height="${H + 20}" fill="${c}"/>`;
      for (let y = r(40, 120); y < H; y += r(110, 160)) s += `<rect x="${f(x - 3)}" y="${f(y)}" width="${f(w + 6)}" height="7" rx="3" fill="#3f5529"/>`;
      for (let k = 0; k < 3; k++) {
        const ly = r(40, 560);
        s += `<ellipse cx="${f(x + w + 30)}" cy="${f(ly)}" rx="38" ry="7" fill="#4c6a31" transform="rotate(${f(r(-35, 15))} ${f(x + w)} ${f(ly)})"/>`;
      }
    }
  } else if (kind === 'sakura') {
    s += `<rect width="${W}" height="${H}" fill="${P.ai}"/><circle cx="640" cy="130" r="70" fill="${P.washi}" opacity=".9"/>`;
    s += `<path d="M-20 520 C 160 470 260 380 380 330 C 470 290 560 300 820 210" fill="none" stroke="#2a1a14" stroke-width="22" stroke-linecap="round"/>`;
    s += `<path d="M300 360 C 330 280 300 220 340 160 M520 300 C 560 360 620 380 700 400" fill="none" stroke="#2a1a14" stroke-width="10" stroke-linecap="round"/>`;
    for (let i = 0; i < 26; i++) {
      const t = rnd();
      s += blossom(-20 + t * 840 + r(-30, 30), 520 - t * 310 + r(-70, 50), r(14, 26), i % 3 ? P.sakura : P.sakura2, r(0, 72));
    }
    for (let i = 0; i < 18; i++) s += `<ellipse cx="${f(r(0, W))}" cy="${f(r(0, H))}" rx="6" ry="3.5" fill="${P.sakura}" transform="rotate(${f(r(0, 180))})" opacity=".8"/>`;
  } else if (kind === 'moon') {
    s += `<rect width="${W}" height="${H}" fill="#141c33"/><circle cx="400" cy="250" r="160" fill="${P.kin}"/>`;
    for (let i = 0; i < 5; i++) {
      const y = 300 + i * 52, x = r(-60, 400);
      s += `<path d="M${f(x)} ${y} h 300 a 22 22 0 0 0 0 -44 a 30 30 0 0 0 -56 -10 a 26 26 0 0 0 -50 14 h -194" fill="none" stroke="${P.washi}" stroke-width="6" stroke-linecap="round" opacity=".85"/>`;
    }
    for (let i = 0; i < 5; i++) {
      const x = 180 + i * 40, y = 150 + (i % 2) * 24;
      s += `<path d="M${x} ${y} q 10 -10 20 0 q 10 -10 20 0" fill="none" stroke="${P.sumi}" stroke-width="4" stroke-linecap="round"/>`;
    }
  } else if (kind === 'torii') {
    s += `<defs><linearGradient id="ss" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.kin}"/><stop offset=".55" stop-color="${P.shu}"/><stop offset="1" stop-color="${P.beni}"/></linearGradient></defs>`;
    s += `<rect width="${W}" height="${H}" fill="url(#ss)"/><circle cx="400" cy="300" r="120" fill="#ffd27a" opacity=".85"/>`;
    s += `<rect y="380" width="${W}" height="220" fill="${P.sumi}" opacity=".35"/>`;
    const tor = (y0, flip) => {
      const k = flip ? -1 : 1;
      return `<g transform="translate(0 ${y0}) scale(1 ${k})" fill="${P.sumi}"><rect x="290" y="-250" width="22" height="250"/><rect x="488" y="-250" width="22" height="250"/><rect x="250" y="-262" width="300" height="20"/><path d="M230 -282 Q400 -268 570 -282 L566 -262 Q400 -250 234 -262Z"/><rect x="270" y="-212" width="260" height="13"/><rect x="392" y="-246" width="16" height="36"/></g>`;
    };
    s += tor(380, false) + `<g opacity=".35">${tor(380, true)}</g>`;
    for (let i = 0; i < 10; i++) s += `<rect x="${f(r(100, 600))}" y="${f(400 + i * 18)}" width="${f(r(60, 220))}" height="3" fill="#ffd27a" opacity=".5"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
}

save('enso-ink.svg', enso(P.sumi));
save('enso-shu.svg', enso(P.shu));
save('enso-gold.svg', enso(P.kin));
save('seigaiha-sumi.svg', seigaiha(P.sumi, 'rgba(201,165,90,.38)'));
save('seigaiha-ai.svg', seigaiha(P.ai, 'rgba(245,239,227,.16)'));
save('seigaiha-washi.svg', seigaiha(P.washi, 'rgba(224,60,31,.22)', 30));
save('asanoha-gold.svg', asanoha('rgba(201,165,90,.22)'));
save('asanoha-ink.svg', asanoha('rgba(15,14,12,.07)'));
save('washi.svg', washi());
save('kinpaku.svg', kinpaku());
save('mountains-ink.svg', mountains(['#cfc6b4', '#a79d8a', '#6d665a', '#2e2b26'], P.washi));
save('mountains-night.svg', mountains(['#2b3550', '#22293d', '#191d2a', '#121318'], P.sumi));
save('scene-wave.svg', scene('wave'));
save('scene-fuji.svg', scene('fuji'));
save('scene-bamboo.svg', scene('bamboo'));
save('scene-sakura.svg', scene('sakura'));
save('scene-moon.svg', scene('moon'));
save('scene-torii.svg', scene('torii'));
