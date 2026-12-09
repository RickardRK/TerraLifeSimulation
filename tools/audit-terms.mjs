/* 国别术语审计：node tools/audit-terms.mjs（退出码只对硬禁用词敏感） */
import { EVENTS } from '../dist/data/events/index.js';
import { EVENT_META } from '../dist/data/meta/eventMeta.js';
import { COUNTRY_TERMS } from '../dist/data/core/glossary.js';

const source = (e) => {
  const bits = [typeof e.text === 'string' ? e.text : (typeof e.text === 'function' ? e.text.toString() : '')];
  const cs = typeof e.choices === 'function' ? e.choices.toString() : ((e.choices || []).map(c => (typeof c.r === 'function' ? c.r.toString() : '') + ' ' + (c.t || '') + ' ' + (c.reqText || ''))).join(' ');
  bits.push(cs || '');
  return bits.join(' ');
};
const errors = [];
const warnings = [];
for (const e of EVENTS) {
  const meta = EVENT_META[e.id] || {};
  const countries = meta.countries || [];
  const text = source(e);
  for (const [country, rule] of Object.entries(COUNTRY_TERMS)) {
    if (!countries.includes(country)) continue;
    for (const word of rule.forbid) {
      if (text.includes(word)) errors.push(e.id + ' [' + country + '] 禁用词：' + word);
    }
  }
}
console.log(JSON.stringify({ events: EVENTS.length, errors: errors.slice(0, 50), errorCount: errors.length, warnings: warnings.slice(0, 30), warningCount: warnings.length }, null, 2));
if (errors.length) process.exit(1);
console.log('术语审计通过：无国别硬禁用词');
