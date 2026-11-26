// Procedurally generates the AI-themed background artwork used across the site.
// Run with: npm run gen:art  (outputs to public/images)
import { writeFileSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const outDir = fileURLToPath(new URL('../public/images/', import.meta.url));
mkdirSync(outDir, { recursive: true });

let seed = 20261124;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const r = (a, b) => a + rnd() * (b - a);
const f = (n) => Math.round(n * 10) / 10;
const save = (name, svg) => {
  writeFileSync(outDir + name, svg.replace(/\s+\n/g, '\n'));
  console.log('wrote', name, (svg.length / 1024).toFixed(1) + 'KB');
};

/* ---------------------------------------------------------------- AI brain */
function brain() {
  const W = 1200, H = 900;
  const inEll = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
  const inside = (x, y) =>
    inEll(x, y, 590, 400, 390, 275) ||
    inEll(x, y, 400, 330, 220, 200) ||
    inEll(x, y, 800, 600, 160, 105) ||
    (x > 640 && x < 730 && y > 560 && y < 820);

  const pts = [];
  while (pts.length < 330) {
    const x = r(160, 1000), y = r(100, 830);
    if (inside(x, y) && pts.every((p) => Math.hypot(p.x - x, p.y - y) > 22)) pts.push({ x, y, s: r(1.6, 5.2) });
  }
  const edges = new Set();
  const lines = [];
  pts.forEach((p, i) => {
    pts
      .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter((o) => o.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3)
      .forEach(({ j }) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!edges.has(key)) {
          edges.add(key);
          lines.push(`<line x1="${f(p.x)}" y1="${f(p.y)}" x2="${f(pts[j].x)}" y2="${f(pts[j].y)}"/>`);
        }
      });
  });

  // circuit traces leaving the brain towards the canvas edges
  const traces = [];
  const ends = [];
  pts
    .filter((p) => p.x < 300 || p.x > 930)
    .slice(0, 26)
    .forEach((p) => {
      const dir = p.x < 600 ? -1 : 1;
      const x1 = p.x + dir * r(30, 90);
      const dy = r(-60, 60);
      const x2 = x1 + dir * Math.abs(dy);
      const x3 = dir < 0 ? r(0, 80) : r(1120, 1200);
      traces.push(`<polyline points="${f(p.x)},${f(p.y)} ${f(x1)},${f(p.y)} ${f(x2)},${f(p.y + dy)} ${f(x3)},${f(p.y + dy)}"/>`);
      ends.push(`<circle cx="${f(x3)}" cy="${f(p.y + dy)}" r="4"/>`);
    });

  const nodes = pts
    .map((p) => `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(p.s)}"/>`)
    .join('');
  const cores = pts
    .filter(() => rnd() > 0.7)
    .map((p) => `<circle cx="${f(p.x)}" cy="${f(p.y)}" r="${f(p.s * 0.45)}"/>`)
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<defs>
<linearGradient id="g" gradientUnits="userSpaceOnUse" x1="150" y1="120" x2="1050" y2="820">
<stop offset="0" stop-color="#ff2e93"/><stop offset=".45" stop-color="#8b5cf6"/><stop offset="1" stop-color="#00c2ff"/>
</linearGradient>
<radialGradient id="halo" cx="50%" cy="48%" r="50%">
<stop offset="0" stop-color="#c084fc" stop-opacity=".35"/><stop offset="1" stop-color="#c084fc" stop-opacity="0"/>
</radialGradient>
<filter id="glow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<ellipse cx="590" cy="440" rx="560" ry="420" fill="url(#halo)"/>
<g stroke="url(#g)" stroke-width="1.4" fill="none" opacity=".55" stroke-linejoin="round">${traces.join('')}</g>
<g fill="url(#g)" opacity=".8">${ends.join('')}</g>
<g stroke="url(#g)" stroke-width="1.1" opacity=".55">${lines.join('')}</g>
<g fill="url(#g)" filter="url(#glow)">${nodes}</g>
<g fill="#fff">${cores}</g>
</svg>`;
}

/* ------------------------------------------------------------ neural waves */
function waves() {
  const W = 1600, H = 600;
  const paths = [];
  for (let i = 0; i < 46; i++) {
    let d = '';
    for (let x = -20; x <= W + 20; x += 20) {
      const env = Math.sin((x / W) * Math.PI);
      const y =
        H / 2 +
        Math.sin(x * 0.0042 + i * 0.13) * 120 * env +
        Math.sin(x * 0.011 + i * 0.31) * 30 * env +
        (i - 23) * 3.2;
      d += `${x === -20 ? 'M' : 'L'}${x},${f(y)}`;
    }
    paths.push(`<path d="${d}" opacity="${f(0.15 + (i % 5) * 0.08)}"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none">
<defs><linearGradient id="w" x1="0" x2="1"><stop offset="0" stop-color="#ff2e93"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#00c2ff"/></linearGradient></defs>
<g fill="none" stroke="url(#w)" stroke-width="1.3">${paths.join('')}</g>
</svg>`;
}

/* --------------------------------------------------------- circuit pattern */
function circuit() {
  const S = 240;
  const out = [];
  const vias = [];
  for (let i = 0; i < 14; i++) {
    let x = Math.round(r(20, S - 20) / 10) * 10;
    let y = Math.round(r(20, S - 20) / 10) * 10;
    const pts = [[x, y]];
    for (let k = 0; k < 3; k++) {
      const horiz = rnd() > 0.5;
      const len = Math.round(r(20, 70) / 10) * 10 * (rnd() > 0.5 ? 1 : -1);
      if (horiz) x = Math.min(S - 14, Math.max(14, x + len));
      else y = Math.min(S - 14, Math.max(14, y + len));
      pts.push([x, y]);
    }
    out.push(`<polyline points="${pts.map((p) => p.join(',')).join(' ')}"/>`);
    vias.push(`<circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="3"/><circle cx="${x}" cy="${y}" r="3"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${S}" height="${S}" viewBox="0 0 ${S} ${S}">
<g fill="none" stroke="#7c3aed" stroke-opacity=".16" stroke-width="1.4" stroke-linejoin="round">${out.join('')}</g>
<g fill="none" stroke="#ff2e93" stroke-opacity=".28" stroke-width="1.4">${vias.join('')}</g>
</svg>`;
}

/* ------------------------------------------------------------ project art */
function cover(kind, c1, c2, c3) {
  const W = 800, H = 500;
  let body = '';
  if (kind === 'rings') {
    for (let i = 1; i < 22; i++)
      body += `<circle cx="560" cy="250" r="${i * 22}" fill="none" stroke="#fff" stroke-opacity="${f(0.55 - i * 0.022)}" stroke-width="${i % 3 ? 1 : 2.5}"/>`;
    body += `<circle cx="560" cy="250" r="60" fill="#fff" fill-opacity=".85"/>`;
  } else if (kind === 'bars') {
    for (let i = 0; i < 64; i++) {
      const h = 40 + Math.abs(Math.sin(i * 0.35) * 160) + r(0, 60);
      body += `<rect x="${i * 12.5 + 2}" y="${f(250 - h / 2)}" width="7" height="${f(h)}" rx="3.5" fill="#fff" fill-opacity="${f(0.35 + (i % 4) * 0.15)}"/>`;
    }
  } else if (kind === 'dots') {
    for (let x = 0; x < W; x += 22)
      for (let y = 0; y < H; y += 22) {
        const d = Math.hypot(x - 520, y - 250);
        const s = Math.max(0.8, 7 - d / 45);
        body += `<circle cx="${x + 11}" cy="${y + 11}" r="${f(s)}" fill="#fff" fill-opacity="${f(Math.max(0.2, 1 - d / 400))}"/>`;
      }
  } else if (kind === 'flow') {
    for (let i = 0; i < 30; i++) {
      const y = 40 + i * 15;
      body += `<path d="M-10 ${y} C 200 ${y - 160 + i * 6}, 500 ${y + 220 - i * 8}, 810 ${y - 40}" fill="none" stroke="#fff" stroke-opacity="${f(0.2 + (i % 6) * 0.1)}" stroke-width="1.6"/>`;
    }
  } else if (kind === 'hex') {
    const nodes = [];
    for (let row = 0; row < 9; row++)
      for (let col = 0; col < 14; col++) {
        const x = col * 62 + (row % 2) * 31 + 10, y = row * 56 + 20;
        if (rnd() > 0.3) nodes.push([x, y]);
      }
    nodes.forEach(([x, y], i) =>
      nodes.slice(i + 1).forEach(([a, b]) => {
        if (Math.hypot(a - x, b - y) < 70) body += `<line x1="${x}" y1="${y}" x2="${a}" y2="${b}" stroke="#fff" stroke-opacity=".45"/>`;
      })
    );
    nodes.forEach(([x, y]) => (body += `<circle cx="${x}" cy="${y}" r="${f(r(2.5, 6))}" fill="#fff"/>`));
  } else if (kind === 'burst') {
    for (let i = 0; i < 90; i++) {
      const a = (i / 90) * Math.PI * 2, len = r(120, 330);
      body += `<line x1="520" y1="250" x2="${f(520 + Math.cos(a) * len)}" y2="${f(250 + Math.sin(a) * len)}" stroke="#fff" stroke-opacity="${f(r(0.2, 0.7))}" stroke-width="${f(r(0.8, 2.4))}"/>`;
    }
    body += `<circle cx="520" cy="250" r="46" fill="#fff"/>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></linearGradient>
<radialGradient id="l" cx="25%" cy="20%" r="60%"><stop offset="0" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/><rect width="${W}" height="${H}" fill="url(#l)"/>${body}
</svg>`;
}

save('ai-brain.svg', brain());
save('neural-waves.svg', waves());
save('circuit.svg', circuit());
save('work-health.svg', cover('rings', '#ff2e93', '#ff6a3d', '#ffd60a'));
save('work-finance.svg', cover('bars', '#7c3aed', '#4f46e5', '#00c2ff'));
save('work-education.svg', cover('dots', '#00c2ff', '#00d9a5', '#a3ff12'));
save('work-agri.svg', cover('flow', '#ffb800', '#ff7a00', '#ff2e93'));
save('work-logistics.svg', cover('hex', '#5b21b6', '#8b5cf6', '#ec4899'));
save('work-city.svg', cover('burst', '#ff8a00', '#ff2e93', '#7c3aed'));
