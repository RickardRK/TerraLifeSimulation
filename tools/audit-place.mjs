// 事件触发地点审计：检查「正文点名地点」与 cond 的 place/atPlace/country 是否矛盾。
// 用法：node tools/audit-place.mjs
import { EVENTS } from '../dist/data/events/index.js';
import { URSUS_DISTRICTS } from '../dist/data/world/misc.js';

const VIC = ['伦蒂尼姆', '小丘郡', '卡拉顿', '纳斯尔纱', '开斯特', '高多汀', '温德米尔', '威灵顿', '斯塔福德', '坎伯兰', '卡文迪许', '港口城', '诺伯特区'];
const GENERIC = new Set(['乡下', '无名村庄', '无名小镇', '某座移动城市', '新城', '苔原', '乌卡边境', '远北矿区']);
const PLACES = [
  ...VIC.map(p => ({ p, country: '维多利亚' })),
  ...URSUS_DISTRICTS.filter(p => !GENERIC.has(p)).map(p => ({ p, country: '乌萨斯' })),
].sort((a, b) => b.p.length - a.p.length);
const PERSON = ['威灵顿公爵', '温德米尔公爵', '开斯特公爵', '高多汀公爵', '诺曼底公爵', '坎伯兰', '戴菲恩', '克洛维希娅', '阿勒黛', '林奇'];
const PERSON_RE = new RegExp(PERSON.join('|'), 'g');
const NEWS = /消息|广播|听说|传闻|报上|报纸|传回|传来|来信|信里|信上|通报|通缉|告示|新闻|前线|那边|据说|谣言|公告|招工|征兵|招募/;
const SUB = { '诺伯特区': '伦蒂尼姆', '奥克特里格区': '伦蒂尼姆', '西涅塞德': '伦蒂尼姆' };
const BACKGROUND = new Set([
  'windermere_heiress',
  'wellington_deep',
  'wd_aftermath',
  'deep_pool_letter',
  'vic_council_surrender_1097', // 全国传闻：市长被暗杀/议会投降
  'vic_duke_choice', // 选项里列出各公爵领，是选择去向，不是当前地点
]);

function textOf(e) {
  const parts = [];
  const add = v => { if (v != null) parts.push(typeof v === 'function' ? v.toString() : String(v)); };
  add(e.text);
  if (Array.isArray(e.choices)) for (const c of e.choices) { add(c.t); add(c.r); add(c.when); }
  return parts.join('\n');
}
function gateOf(cond) {
  const eq = [...cond.matchAll(/s\.place\s*===\s*'([^']+)'/g)].map(m => m[1]);
  const starts = [...cond.matchAll(/s\.place\.startsWith\(\s*'([^']+)'/g)].map(m => m[1]);
  const neq = [...cond.matchAll(/s\.place\s*!==\s*'([^']+)'/g)].map(m => m[1]);
  const at = [];
  const m = cond.match(/atPlace\(\[([^\]]*)\]\)/);
  if (m) for (const x of m[1].split(',')) {
    const q = x.trim().replace(/^'|'$/g, '');
    if (q) at.push(q);
  }
  return { eq, starts, at, neq, has: eq.length + starts.length + at.length > 0 };
}
function inGate(g, p) {
  if (g.eq.includes(p) || g.at.includes(p)) return true;
  if (g.starts.some(x => p.startsWith(x))) return true;
  /* 新区域模型：温德米尔·某地 覆盖 温德米尔 */
  const prefixed = [...g.eq, ...g.at].some(x => x.startsWith(p + '·'));
  return prefixed;
}
function countryOf(cond) {
  if (/维多利亚/.test(cond)) return '维多利亚';
  if (/乌萨斯/.test(cond)) return '乌萨斯';
  return '';
}
function mentions(text) {
  const t = text.replace(PERSON_RE, '');
  const out = [];
  const used = [];
  for (const { p, country } of PLACES) {
    let idx = t.indexOf(p);
    while (idx >= 0) {
      if (!used.some(([s, e]) => idx < e && idx + p.length > s)) {
        out.push({ p, country, idx });
        used.push([idx, idx + p.length]);
      }
      idx = t.indexOf(p, idx + p.length);
    }
  }
  return out.sort((a, b) => a.idx - b.idx);
}
const errors = [];
const warns = [];
for (const e of EVENTS) {
  if (!e || (e.choices && typeof e.choices === 'function')) continue;
  const cond = typeof e.cond === 'function' ? e.cond.toString() : String(e.cond || '');
  const country = countryOf(cond);
  if (!country) continue;
  const text = textOf(e);
  const ms = mentions(text);
  if (!ms.length || BACKGROUND.has(e.id)) continue;
  const g = gateOf(cond);
  for (const m of ms) {
    if (GENERIC.has(m.p)) continue;
    if (g.neq.includes(m.p)) continue;
    const parent = SUB[m.p];
    if (inGate(g, m.p) || (parent && inGate(g, parent))) continue;
    const nearby = text.slice(Math.max(0, m.idx - 60), m.idx + m.p.length + 60);
    const travel = text.includes("'" + m.p + "'") || text.includes('"' + m.p + '"');
    if (travel || NEWS.test(nearby)) continue;
    if (m.country !== country) {
      errors.push({ id: e.id, kind: '跨地域', detail: '国家是「' + country + '」，正文点名「' + m.p + '」（' + m.country + '），且没有前往/听闻写法' });
    } else if (g.has) {
      errors.push({ id: e.id, kind: '地点不符', detail: '正文点名「' + m.p + '」，cond 的 place/atPlace 只覆盖 ' + [...g.eq, ...g.at, ...g.starts].join('/') });
    } else {
      warns.push({ id: e.id, kind: '无地点闸门', detail: '正文点名「' + m.p + '」，cond 只有国家' });
    }
  }
}
const uniq = arr => { const seen = new Set(); return arr.filter(x => { const k = x.id + x.kind + x.detail; if (seen.has(k)) return false; seen.add(k); return true; }); };
const E = uniq(errors), W = uniq(warns);
console.log('地点审计：扫描 ' + EVENTS.length + ' 个事件｜错误 ' + E.length + '｜提醒 ' + W.length);
for (const x of E.slice(0, 40)) console.log('  ✗ ' + x.kind + ' ｜ ' + x.id + '：' + x.detail);
for (const x of W.slice(0, 15)) console.log('  · ' + x.kind + ' ｜ ' + x.id + '：' + x.detail);
if (W.length > 15) console.log('  ……其余 ' + (W.length - 15) + ' 条提醒略');
if (E.length) process.exitCode = 1; else console.log('✓ 没有发现明显的地点触发矛盾');
