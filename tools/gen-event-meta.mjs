/* 从 dist 事件生成静态事件元数据；避免运行时反复 Function.toString 做分桶。
   用法：node tools/gen-event-meta.mjs（先 build）。 */
import { readFileSync, writeFileSync } from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { COUNTRIES } from '../dist/data/core/countries.js';
const names = Object.keys(COUNTRIES);
const source = (e) => {
  try {
    if (typeof e.choices === 'function') return e.choices.toString();
    return (e.choices || []).map(c => { try { return typeof c.r === 'function' ? c.r.toString() : ''; } catch { return ''; } }).join('\n');
  } catch { return ''; }
};
const meta = {};
for (const e of EVENTS) {
  const c = e.cond.toString();
  const named = names.filter(n => c.includes("'" + n + "'"));
  const negated = named.some(n => c.includes("s.country!=='" + n + "'") || c.includes('s.country!=="' + n + '"'));
  const src = source(e);
  const item = {
    countries: (named.length && !negated) ? named : [],
    startsCampaign: /startCampaign\b/.test(src),
    lateOnly: e.lateOnly === true || (/1103/.test(c) && !/1102/.test(c))
  };
  meta[e.id] = item;
}
const out = '/* 自动生成：node tools/gen-event-meta.mjs。不要手改。 */\n' +
  'export const EVENT_META: Record<string, { countries?: string[]; startsCampaign?: boolean; lateOnly?: boolean }> = ' +
  JSON.stringify(meta, null, 2) + ';\n';
writeFileSync('src/data/meta/eventMeta.ts', out);
console.log('eventMeta', Object.keys(meta).length, 'entries');
