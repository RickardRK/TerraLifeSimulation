/* Style audit: option-count distribution, ending openers, exact duplicate endings,
   effect signatures, and Top-20 patterned events. Advisory only.
   Usage: node tools/audit-style.mjs */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../dist/data/events/index.js';
import { EVENT_META } from '../dist/data/meta/eventMeta.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const FENCE = String.fromCharCode(96).repeat(3);
const tick = String.fromCharCode(96);
const STats = ['vit', 'fars', 'arts', 'know', 'will', 'fame', 'wealth'];
const STAT_CN = { vit: '体魄', fars: '远见', arts: '技艺', know: '学识', will: '意志', fame: '声望', wealth: '财富' };

function countryOf(id) {
  const m = EVENT_META[id];
  return (m && m.countries && m.countries.length) ? m.countries.join('/') : 'GLOBAL';
}
function extractChineseStrings(src) {
  const out = [];
  const re1 = /'((?:[^'\\]|\\.)*)'/g;
  const re2 = /"((?:[^"\\]|\\.)*)"/g;
  for (const re of [re1, re2]) {
    for (const m of src.matchAll(re)) {
      const v = m[1].replace(/\\n/g, ' ').replace(/\\'/g, "'");
      if (/[\u4e00-\u9fa5]/.test(v)) out.push(v);
    }
  }
  return out;
}
function textOf(e) {
  if (typeof e.text === 'string') return e.text;
  if (typeof e.text === 'function') return extractChineseStrings(e.text.toString()).join('。');
  return '';
}
function lastSentence(text) {
  const parts = String(text).split(/[。！？!?…]+/)
    .map(x => x.replace(/^[「」『』“”\"'《》]+|[「」『』“”\"'《》]+$/g, '').trim())
    .filter(x => x.length >= 2 && /[\u4e00-\u9fa5]/.test(x));
  return parts.length ? parts[parts.length - 1] : '';
}
function optionCount(e) {
  if (Array.isArray(e.choices)) return { n: e.choices.length, dynamic: false };
  if (typeof e.choices === 'function') {
    const src = e.choices.toString();
    const n = (src.match(/\bt\s*:/g) || []).length;
    return { n: n || null, dynamic: true };
  }
  return { n: 0, dynamic: false };
}
function optionEffects(e) {
  if (!Array.isArray(e.choices)) return [];
  return e.choices.map(c => {
    const src = typeof c.r === 'function' ? c.r.toString() : '';
    const stats = [];
    for (const m of src.matchAll(/\.add\(\{([^}]*)\}\)/g)) {
      for (const p of m[1].matchAll(/(vit|fars|arts|know|will|fame|wealth)\s*:\s*(-?\d+)/g)) {
        stats.push({ k: p[1], v: parseInt(p[2], 10) });
      }
    }
    const pos = stats.some(x => x.v > 0);
    const neg = stats.some(x => x.v < 0);
    const type = !stats.length ? 'none' : (pos && neg ? 'mixed' : pos ? 'gain' : 'cost');
    const sig = [...new Set(stats.map(x => x.k + (x.v > 0 ? '+' : '') + x.v))].sort().join(',') || 'none';
    return { type, sig, risk: /\.die\(|\.risk\(|\.chance\(/.test(src) };
  });
}

const rows = EVENTS.map(e => {
  const text = textOf(e);
  const last = lastSentence(text);
  const oc = optionCount(e);
  const fx = optionEffects(e);
  return { id: e.id, country: countryOf(e.id), text, last, starter: last.slice(0, 2), oc, fx };
});

const optionDist = new Map();
for (const r of rows) {
  const key = r.oc.dynamic ? (r.oc.n ? 'dynamic:' + r.oc.n : 'dynamic:?') : String(r.oc.n);
  optionDist.set(key, (optionDist.get(key) || 0) + 1);
}
const endingStarts = new Map();
const endingExact = new Map();
for (const r of rows) {
  if (!r.last) continue;
  endingStarts.set(r.starter, (endingStarts.get(r.starter) || 0) + 1);
  if (!endingExact.has(r.last)) endingExact.set(r.last, []);
  endingExact.get(r.last).push(r.id);
}
const sigDist = new Map();
for (const r of rows) {
  const key = r.fx.map(x => x.type).join('/') || 'no-options';
  sigDist.set(key, (sigDist.get(key) || 0) + 1);
}
const top = m => [...m.entries()].sort((a, b) => b[1] - a[1] || String(a[0]).localeCompare(String(b[0])));
const topStarts = top(endingStarts);
const topSigs = top(sigDist);
const dupEndings = [...endingExact.entries()].filter(([, ids]) => ids.length > 1).sort((a, b) => b[1].length - a[1].length);
const topStarter = topStarts[0] ? topStarts[0][0] : '';
const topSig = topSigs[0] ? topSigs[0][0] : '';
const commonOption = top(optionDist)[0] ? top(optionDist)[0][0] : '';

const scored = rows.map(r => {
  const reasons = [];
  let score = 0;
  if (r.oc.n === 3) { score += 1; reasons.push('3 选项'); }
  if (r.starter && r.starter === topStarter) { score += 2; reasons.push('热门结尾开头'); }
  const dup = endingExact.get(r.last) || [];
  if (r.last && dup.length > 1) { score += 3; reasons.push('结尾完全相同 x' + dup.length); }
  const sig = r.fx.map(x => x.type).join('/') || 'no-options';
  if (sig === topSig) { score += 2; reasons.push('热门效果签名'); }
  if (r.fx.length >= 2 && r.fx.every(x => x.type === 'mixed')) { score += 2; reasons.push('所有选项一正一负'); }
  if (r.fx.length >= 2 && r.fx.every(x => x.risk)) { score += 1; reasons.push('所有选项带风险'); }
  return { ...r, score, reasons, sig };
}).sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));

const json = {
  generatedAt: new Date().toISOString(),
  events: rows.length,
  optionDistribution: Object.fromEntries(top(optionDist)),
  endingStarters: topStarts.slice(0, 20).map(([k, v]) => ({ starter: k, count: v })),
  exactDuplicateEndings: dupEndings.map(([ending, ids]) => ({ ending, count: ids.length, ids })),
  effectSignatures: topSigs.slice(0, 20).map(([sig, count]) => ({ sig, count })),
  top20: scored.slice(0, 20).map(r => ({ id: r.id, country: r.country, options: r.oc.n, dynamic: r.oc.dynamic, last: r.last, sig: r.sig, score: r.score, reasons: r.reasons }))
};
mkdirSync(join(ROOT, 'tmp'), { recursive: true });
writeFileSync(join(ROOT, 'tmp', 'style-report.json'), JSON.stringify(json, null, 2));

const md = [];
md.push('# Style audit','', 'Generated: ' + json.generatedAt, '');
md.push(FENCE, 'events: ' + rows.length, 'option distribution: ' + JSON.stringify(json.optionDistribution), 'top ending starter: ' + topStarter + ' x' + (topStarts[0] ? topStarts[0][1] : 0), 'top effect signature: ' + topSig, 'duplicate endings: ' + dupEndings.length, FENCE, '');
md.push('## Option count distribution','', '| count | events |','|---|---:|');
for (const [k, v] of top(optionDist)) md.push('| ' + k + ' | ' + v + ' |');
md.push('','## Top ending starters','', '| starter | events |','|---|---:|');
for (const [k, v] of topStarts.slice(0, 15)) md.push('| ' + k + ' | ' + v + ' |');
md.push('', '## Exact duplicate endings','');
if (!dupEndings.length) md.push('(none)');
for (const [ending, ids] of dupEndings.slice(0, 15)) md.push('- ' + tick + ending + tick + ' x' + ids.length + ' -> ' + ids.slice(0, 8).join(', '));
md.push('', '## Effect signatures','', '| types | events |','|---|---:|');
for (const [k, v] of topSigs.slice(0, 15)) md.push('| ' + k + ' | ' + v + ' |');
md.push('', '## Top 20 patterned events','', '| event | country | options | ending | score | reasons |','|---|---|---:|---|---:|---|');
for (const r of scored.slice(0, 20)) md.push('| ' + r.id + ' | ' + r.country + ' | ' + (r.oc.dynamic ? 'dyn' : r.oc.n) + ' | ' + r.last + ' | ' + r.score + ' | ' + r.reasons.join(' / ') + ' |');
md.push('', '## Note','', 'Advisory only. 3 options and short endings are genre choices, not automatic defects. Review the top 20 first.');
writeFileSync(join(ROOT, 'docs', 'style-report.md'), md.join('\n') + '\n');
console.log(JSON.stringify({ events: rows.length, optionDistribution: json.optionDistribution, topStarter, topStarterCount: topStarts[0] ? topStarts[0][1] : 0, duplicateEndings: dupEndings.length, topEffect: topSig, top20: json.top20.length }, null, 2));
