import { hubs } from '../lib/content';

type Pt = [number, number];

// Rough continent outlines (lon, lat). Decorative only.
const LAND: Pt[][] = [
  // North America
  [[-168, 65], [-160, 71], [-140, 70], [-120, 74], [-95, 73], [-82, 70], [-78, 62], [-64, 60], [-56, 52], [-66, 45], [-70, 42], [-76, 38], [-76, 35], [-81, 31], [-80, 25], [-82, 28], [-90, 30], [-97, 27], [-97, 21], [-92, 18], [-87, 21], [-88, 15], [-83, 10], [-78, 8], [-85, 12], [-92, 15], [-105, 20], [-110, 24], [-114, 31], [-118, 34], [-124, 40], [-124, 48], [-132, 55], [-140, 59], [-152, 60], [-158, 57], [-165, 60]],
  // Greenland
  [[-55, 60], [-43, 60], [-22, 70], [-18, 78], [-30, 83], [-60, 82], [-72, 77], [-58, 70]],
  // South America
  [[-80, 9], [-72, 12], [-62, 10], [-52, 5], [-50, 0], [-38, -4], [-35, -8], [-39, -15], [-41, -22], [-48, -26], [-53, -34], [-58, -38], [-65, -42], [-68, -50], [-70, -55], [-74, -50], [-73, -40], [-72, -30], [-70, -18], [-76, -14], [-81, -6], [-80, 1]],
  // Europe
  [[-9, 37], [-9, 43], [-1, 44], [-4, 48], [2, 51], [8, 54], [9, 57], [12, 56], [11, 59], [5, 59], [5, 62], [14, 67], [20, 70], [28, 71], [31, 70], [30, 60], [23, 60], [21, 57], [14, 55], [19, 55], [28, 46], [28, 41], [23, 40], [23, 36], [19, 40], [16, 38], [12, 42], [8, 44], [3, 43], [-2, 37]],
  // UK & Ireland
  [[-6, 50], [2, 51], [1, 53], [-2, 56], [-3, 58.5], [-6, 58], [-5, 55]],
  [[-10, 52], [-6, 52], [-6, 55], [-9, 55]],
  // Africa
  [[-17, 15], [-17, 21], [-13, 28], [-10, 30], [-6, 36], [10, 37], [11, 33], [20, 31], [32, 31], [35, 28], [38, 20], [43, 12], [51, 12], [49, 7], [42, 0], [40, -10], [40, -15], [35, -24], [32, -29], [27, -34], [20, -35], [17, -29], [12, -17], [13, -9], [9, -1], [9, 4], [4, 6], [-5, 5], [-8, 4.5], [-13, 8]],
  // Madagascar
  [[44, -25], [47, -25], [50, -15], [49, -12], [44, -17]],
  // Arabia
  [[35, 29], [39, 21], [43, 13], [45, 13], [52, 16], [59, 22], [56, 26], [51, 25], [48, 30]],
  // Asia
  [[26, 41], [36, 36], [48, 30], [57, 25], [66, 25], [72, 21], [77, 8], [80, 13], [88, 22], [92, 21], [98, 16], [99, 8], [104, 1], [104, 10], [109, 12], [108, 21], [117, 23], [122, 30], [121, 37], [126, 35], [129, 35], [130, 42], [140, 47], [141, 53], [135, 55], [143, 59], [155, 59], [163, 62], [180, 65], [180, 70], [160, 71], [140, 73], [113, 74], [104, 78], [90, 76], [70, 73], [66, 69], [55, 68], [45, 68], [40, 66], [30, 70]],
  // Japan
  [[130, 31], [134, 34], [140, 35], [142, 40], [141, 45], [145, 44], [140, 41], [136, 36], [131, 34]],
  // Indonesia & Philippines
  [[95, 5], [104, -6], [115, -8.5], [127, -9], [140, -8], [141, -3], [131, -1], [119, 3], [110, 2], [100, 2]],
  [[118, 6], [122, 18], [125, 12], [126, 7]],
  // Australia
  [[113, -22], [122, -17], [131, -12], [137, -12], [142, -11], [146, -19], [153, -28], [150, -37], [141, -38], [131, -31], [115, -34]],
  // New Zealand
  [[167, -46], [174, -41], [178, -38], [173, -34], [172, -41]],
];

const inPoly = ([x, y]: Pt, poly: Pt[]) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i];
    const [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

const W = 1000;
const H = 400;
// Pacific-centred projection so Tokyo (our home) sits in the middle of the map.
const CENTER_LON = 150;
const project = (lon: number, lat: number): Pt => [(((lon - CENTER_LON + 540) % 360) / 360) * W, ((84 - lat) / 144) * H];

const dots: Pt[] = [];
const STEP = 2.6;
for (let lat = 82; lat > -58; lat -= STEP)
  for (let lon = -178; lon < 180; lon += STEP) if (LAND.some((p) => inPoly([lon, lat], p))) dots.push(project(lon, lat));

const hq = hubs.find((h) => h.hq)!;
const links: [typeof hq, typeof hq][] = [
  ...hubs.filter((h) => !h.hq).map((h) => [hq, h] as [typeof hq, typeof hq]),
  [hubs[7], hubs[8]],
  [hubs[10], hubs[11]],
  [hubs[6], hubs[9]],
  [hubs[4], hubs[5]],
];

type Place = 'above' | 'below' | 'left' | 'right';
const PLACE: Record<string, Place> = { Tokyo: 'right', Taipei: 'right', 'Ho Chi Minh City': 'left', Singapore: 'below', Sydney: 'below' };
const labelProps = (name: string) => {
  const p = PLACE[name] ?? 'above';
  if (p === 'right') return { x: 13, y: 4, textAnchor: 'start' as const };
  if (p === 'left') return { x: -13, y: 4, textAnchor: 'end' as const };
  if (p === 'below') return { x: 0, y: 24, textAnchor: 'middle' as const };
  return { x: 0, y: -13, textAnchor: 'middle' as const };
};

export default function WorldMap() {
  return (
    <svg className="world-map" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Map of Nijiro's Tokyo headquarters and planned global hubs">
      <defs>
        <linearGradient id="mapdots" x1="0" x2="1">
          <stop offset="0" stopColor="#c9a55a" />
          <stop offset="1" stopColor="#f3d58a" />
        </linearGradient>
        <linearGradient id="arc" x1="0" x2="1">
          <stop offset="0" stopColor="#f3d58a" />
          <stop offset="1" stopColor="#e03c1f" />
        </linearGradient>
      </defs>
      <g fill="url(#mapdots)" opacity=".55">
        {dots.map(([x, y], i) => (
          <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="1.6" />
        ))}
      </g>
      <g fill="none" stroke="url(#arc)" strokeWidth="1.5" strokeLinecap="round">
        {links.map(([a, b], i) => {
          const [x1, y1] = project(a.lon, a.lat);
          const [x2, y2] = project(b.lon, b.lat);
          const mx = (x1 + x2) / 2;
          const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.3;
          return (
            <path
              key={i}
              className="map-arc"
              style={{ animationDelay: `${i * 0.35}s` }}
              d={`M${x1.toFixed(1)} ${y1.toFixed(1)} Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`}
            />
          );
        })}
      </g>
      {hubs.map((h, i) => {
        const [x, y] = project(h.lon, h.lat);
        return (
          <g key={h.name} transform={`translate(${x.toFixed(1)} ${y.toFixed(1)})`} className="map-hub">
            <circle r="14" className="hub-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
            <circle r={h.hq ? 6 : 4.5} className={h.hq ? 'hub-core hq' : 'hub-core'} />
            <text {...labelProps(h.name)} className={h.hq ? 'hq-label' : ''}>
              {h.hq ? `${h.name} · HQ` : h.name}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
