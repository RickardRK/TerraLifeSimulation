import type { State } from '../types';
import { MAP_NODES, MAP_EDGES, MAP_LABELS, MAP_COUNTRY_CENTERS, MAP_OUTLINES, MAP_HEX_CELLS, MAP_DECOR, MAP_DUCHIES, findMapNode, findDuchyForPlace } from '../data/world/map';
import { MAP_ICON_URSUS, MAP_ICON_VICTORIA, MAP_ICON_KJERAG } from '../data/world/mapIcons';

const esc = (s: string): string => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[c] as string));
const COUNTRY_CLASS: Record<string, string> = { 乌萨斯: 'ursus', 维多利亚: 'victoria', 谢拉格: 'kjerag' };

function countryIcon(country: string, x: number, y: number): string {
  const href = country === '乌萨斯' ? MAP_ICON_URSUS : country === '维多利亚' ? MAP_ICON_VICTORIA : MAP_ICON_KJERAG;
  return '<image class="map-flag" href="' + href + '" x="' + (x - 23) + '" y="' + (y - 23) + '" width="46" height="46" preserveAspectRatio="xMidYMid meet"/>';
}

function hexPoints(cx: number, cy: number, r: number): string {
  const out: string[] = [];
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 180 * (30 + 60 * i);
    out.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1));
  }
  return out.join(' ');
}

function hexGridPath(): string {
  const R = 18;
  const W = Math.sqrt(3) * R;
  const H = 1.5 * R;
  let d = '';
  for (let row = 0, y = 22; y <= 640; row++, y += H) {
    for (let col = 0, x = 220 + (row % 2 ? W / 2 : 0); x <= 940; col++, x += W) {
      d += 'M' + hexPoints(x, y, R).split(' ').join(' L') + ' Z ';
    }
  }
  return d;
}
function hexVerts(cx: number, cy: number, r: number): { x: number; y: number }[] {
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < 6; i++) {
    const a = Math.PI / 180 * (30 + 60 * i);
    out.push({ x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) });
  }
  return out;
}

const HEX_GRID = hexGridPath();

export function renderMap(s: State, local = false): string {
  const here = findMapNode(s.place, s.district, s.country);
  const all = local ? MAP_NODES.filter(n => n.country === s.country) : MAP_NODES;
  const nodes = all.filter(n => !n.hidden);
  const fallback = MAP_COUNTRY_CENTERS[s.country] || { x: 500, y: 350 };
  const duchy = s.country === '维多利亚' ? findDuchyForPlace(s.place, s.district) : undefined;
  const generic = !here || ['乡下', '无名村庄', '无名小镇', '某座移动城市'].includes(s.place);
  const hx = duchy && generic ? duchy.cx : (here ? here.x : fallback.x);
  const hy = duchy && generic ? duchy.cy : (here ? here.y : fallback.y);
  /* 缩略图以玩家当前位置为中心，不再把整个国家缩成一张小图。 */
  const localW = s.country === '谢拉格' ? 290 : 380;
  const localH = localW * 310 / 380;
  const view = local ? (hx - localW / 2) + ' ' + (hy - localH / 2) + ' ' + localW + ' ' + localH : '0 0 1200 620';
  const cx = local ? hx : 600;
  const cy = local ? hy : 295;
  const ring = local ? 70 : 82;
  const parts: string[] = [];
  parts.push('<svg class="map-svg" viewBox="' + view + '" role="img" aria-label="泰拉关系地图">');
  parts.push('<defs><pattern id="mapgrid" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M34 0H0V34" fill="none" stroke="rgba(157,255,184,.055)" stroke-width="1"/></pattern>');
  parts.push('<radialGradient id="mapglow" cx="50%" cy="50%" r="60%"><stop offset="0%" stop-color="rgba(57,255,116,.10)"/><stop offset="100%" stop-color="rgba(57,255,116,0)"/></radialGradient>');
  parts.push('<linearGradient id="radarsweep" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="rgba(57,255,116,.18)"/><stop offset="100%" stop-color="rgba(57,255,116,0)"/></linearGradient>');
  for (const o of MAP_OUTLINES) {
    const cls = COUNTRY_CLASS[o.country] || '';
    parts.push('<clipPath id="clip-' + cls + '"><path d="' + o.path + '"/></clipPath>');
  }
  parts.push('<g id="hex-tex"><path class="hex-grid-path" d="' + HEX_GRID + '"/></g>');
  const vHexPaths = MAP_HEX_CELLS.filter(c => c.country === '维多利亚').map(c => 'M' + hexPoints(c.x, c.y, 30).split(' ').join(' L') + ' Z').join(' ');
  parts.push('<clipPath id="duchy-clip"><path d="' + vHexPaths + '"/></clipPath>');
    parts.push('<filter id="map-pulse"><feGaussianBlur stdDeviation="2.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>');
  parts.push('<rect x="-2200" y="-2200" width="4400" height="4400" class="map-bg"/><rect x="-2200" y="-2200" width="4400" height="4400" fill="url(#mapgrid)" opacity=".8"/>');
  /* 雷达底纹：同心圆 + 十字轴 + 旋转扫描线 */
  parts.push('<g class="map-radar">');
  for (let i = 1; i <= 5; i++) parts.push('<circle cx="' + cx + '" cy="' + cy + '" r="' + (ring * i) + '" class="radar-ring"/>');
  parts.push('<line x1="' + (cx - ring * 5) + '" y1="' + cy + '" x2="' + (cx + ring * 5) + '" y2="' + cy + '" class="radar-axis"/>');
  parts.push('<line x1="' + cx + '" y1="' + (cy - ring * 5) + '" x2="' + cx + '" y2="' + (cy + ring * 5) + '" class="radar-axis"/>');
  parts.push('<line x1="' + cx + '" y1="' + (cy - ring * 5) + '" x2="' + cx + '" y2="' + (cy - ring * 4.5) + '" class="radar-mark"/>');
  parts.push('</g>');
  const cells = MAP_HEX_CELLS.filter(cell => !local || cell.country === s.country);
  const sparseK = cells.filter(cell => cell.country === '谢拉格').length < 6;
  const keepKLabels = new Set(['图里卡姆', '蔓珠院', '布里格关口', '布朗陶货栈']);
  for (const cell of cells) {
    parts.push('<polygon class="map-hex terr-' + (COUNTRY_CLASS[cell.country] || '') + '" points="' + hexPoints(cell.x, cell.y, 30) + '"/>');
  }
  for (const cell of cells) {
    const verts = hexVerts(cell.x, cell.y, 30);
    for (let i = 0; i < 6; i++) {
      const a = verts[i], b = verts[(i + 1) % 6];
      const mx = (a.x + b.x) / 2, my = (b.y + a.y) / 2;
      const nx = cell.x + 2 * (mx - cell.x), ny = cell.y + 2 * (my - cell.y);
      const neighbor = cells.find(c => Math.abs(c.x - nx) < 1.2 && Math.abs(c.y - ny) < 1.2);
      if (!neighbor) parts.push('<line class="map-hex-border terr-' + (COUNTRY_CLASS[cell.country] || '') + '" x1="' + a.x.toFixed(1) + '" y1="' + a.y.toFixed(1) + '" x2="' + b.x.toFixed(1) + '" y2="' + b.y.toFixed(1) + '"/>');
    }
  }
  /* 维多利亚公爵领：裁剪在维多利亚六边形范围内，避免画到国境外。 */
  if (!(local && s.country !== '维多利亚')) {
    parts.push('<g clip-path="url(#duchy-clip)">');
    for (const d of MAP_DUCHIES) {
      const dn = nodes.find(n => n.id === d.name);
      const dx = dn ? dn.x : d.cx;
      const dy = dn ? dn.y : d.cy;
      parts.push('<circle class="map-duchy' + (duchy && d.name === duchy.name ? ' current' : '') + '" cx="' + dx + '" cy="' + dy + '" r="' + d.r + '"><title>' + d.name + '公爵领</title></circle>');
    }
    parts.push('</g>');
    for (const d of MAP_DUCHIES) {
      if (!duchy || d.name !== duchy.name) continue;
      const dn = nodes.find(n => n.id === d.name);
      const dx = dn ? dn.x : d.cx;
      const dy = dn ? dn.y : d.cy;
      parts.push('<text class="map-duchy-label current" x="' + dx + '" y="' + (dy - d.r - 5) + '">' + d.name + '</text>');
    }
  }
  if (!local) {
    parts.push('<ellipse cx="390" cy="286" rx="150" ry="130" fill="url(#mapglow)" opacity=".55"/><ellipse cx="566" cy="446" rx="150" ry="115" fill="url(#mapglow)" opacity=".45"/><ellipse cx="744" cy="216" rx="170" ry="145" fill="url(#mapglow)" opacity=".55"/>');
    for (const l of MAP_LABELS) parts.push('<text class="map-neighbor" x="' + l.x + '" y="' + l.y + '">' + esc(l.name) + '</text>');
  }
  for (const e of MAP_EDGES) {
    const a = nodes.find(n => n.id === e.a); const b = nodes.find(n => n.id === e.b);
    if (!a || !b) continue;
    parts.push('<line class="map-edge' + (e.kind === 'route' ? ' map-route' : '') + '" x1="' + a.x + '" y1="' + a.y + '" x2="' + b.x + '" y2="' + b.y + '"/>');
  }
  for (const n of nodes) {
    if (n.fromYear && s.year < n.fromYear) continue;
    const ruined = !!n.ruinAfter && s.year >= n.ruinAfter;
    const active = !!here && n.id === here.id && n.country === s.country;
    const nearHere = Math.hypot(n.x - hx, n.y - hy) < 22;
    const cls = 'map-node ' + (COUNTRY_CLASS[n.country] || '') + (n.major ? ' major' : '') + (active ? ' here' : '') + (ruined ? ' ruin' : '');
    const r = n.major ? 4.2 : 2.6;
    const nodeName = ruined ? (n.label || n.id) + '（废墟）' : (n.label || n.id);
    const lx = n.x + (n.labelDx ?? 7);
    const ly = n.y + (n.labelDy ?? 3.5);
    const anchor = n.labelAnchorEnd ? ' text-anchor="end"' : '';
    const label = (active || nearHere || (sparseK && n.country === '谢拉格' && !n.major && !keepKLabels.has(n.id))) ? '' : '<text class="map-node-label" x="' + lx + '" y="' + ly + '"' + anchor + '>' + esc(nodeName) + '</text>';
    parts.push('<g class="' + cls + '"><circle cx="' + n.x + '" cy="' + n.y + '" r="' + r + '"/>' + label + '</g>');
  }
  for (const d of MAP_DECOR) {
    if (local && d.country !== s.country) continue;
    parts.push('<circle class="map-decor" cx="' + d.x + '" cy="' + d.y + '" r="1.6"><title>' + esc(d.id) + '</title></circle>');
  }
  const rawPlace = here ? (here.label || here.id) : (s.place || s.country);
  const placeLabel = String(rawPlace).split('·').pop() || rawPlace;
  parts.push('<g class="map-here" transform="translate(' + hx + ',' + hy + ')" filter="url(#map-pulse)"><circle r="11" class="here-ring"/><circle r="3.5" class="here-dot"/><text x="0" y="18" text-anchor="middle" class="here-label">' + esc(placeLabel) + '</text></g>');
  if (!local) { parts.push(countryIcon('乌萨斯', 925, 58)); parts.push(countryIcon('维多利亚', 700, 588)); parts.push(countryIcon('谢拉格', 330, 141)); }
  parts.push('</svg>');
  return parts.join('');
}
