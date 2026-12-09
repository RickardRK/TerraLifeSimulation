/* Canon 批量审计：地点寿命/人物活跃期 vs 事件年份窗口。
   用法：node tools/audit-canon.mjs
   输出 docs/canon-audit.md；有硬问题时 exit 1。 */
import { writeFileSync } from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { CANON_PLACES, CANON_PEOPLE, CANON_PHRASES } from '../dist/data/core/canon.js';

const textOf = (e) => {
  const t = typeof e.text === 'function' ? e.text.toString() : String(e.text || '');
  return t;
};
const bounds = (e) => {
  const src = e.cond.toString();
  const eq = Number((src.match(/year\s*===\s*(\d{4})/) || [])[1] || 0);
  const ge = Number((src.match(/year\s*>=\s*(\d{4})/) || [])[1] || 0);
  const le = Number((src.match(/year\s*<=\s*(\d{4})/) || [])[1] || 0);
  const eqM = Number((src.match(/month\s*===\s*(\d{1,2})/) || [])[1] || 0);
  const geM = Number((src.match(/month\s*>=\s*(\d{1,2})/) || [])[1] || 0);
  const leM = Number((src.match(/month\s*<=\s*(\d{1,2})/) || [])[1] || 0);
  const inY = /inYears\(\s*(\d{4})\s*,\s*(\d{4})\s*\)/.exec(src);
  const startYear = inY ? Number(inY[1]) : (eq || ge || 0);
  const endYear = inY ? Number(inY[2]) : (eq || le || 1103);
  const startMonth = eqM || geM || e.month || 1;
  const endMonth = eqM || leM || e.month || 12;
  return { min: startYear * 12 + startMonth - 1, max: endYear * 12 + endMonth - 1 };
};
const AFTER = /死|之后|死后|清算|追|回忆|纪念|名字|名单|最后|废墟|旧城|曾经|战后|遗|传说|历史|提到|说起|追查|审判|嘉奖|平反|看见|看到|讲|版本|传/;
const issues = [];
const notes = [];
const ALLOW = new Set(['catastrophe']);
for (const e of EVENTS) {
  if (ALLOW.has(e.id)) continue;
  const cond = e.cond.toString();
  const b = bounds(e);
  const text = textOf(e);
  for (const [name, sp] of Object.entries(CANON_PEOPLE)) {
    if (!text.includes(name)) continue;
    if (!sp.to) continue;
    const toKey = sp.to[0] * 12 + (sp.to[1] - 1);
    const max = b.max;
    if (max > toKey && !AFTER.test(text)) {
      issues.push({ id: e.id, kind: '人物', name, window: sp.to.join('.'), cond: cond.slice(0, 120) });
    }
  }
  for (const [place, sp] of Object.entries(CANON_PLACES)) {
    if (!sp.to || !text.includes(place)) continue;
    const toKey = sp.to[0] * 12 + (sp.to[1] - 1);
    const max = b.max;
    if (max > toKey && !AFTER.test(text)) {
      issues.push({ id: e.id, kind: '地点', name: place, window: sp.to.join('.'), cond: cond.slice(0, 120) });
    }
  }
}
for (const e of EVENTS) {
  if (ALLOW.has(e.id)) continue;
  const src = e.text.toString() + ' ' + (e.choices ? e.choices.toString() : '');
  const b = bounds(e);
  for (const x of CANON_PHRASES) {
    if (!src.includes(x.phrase)) continue;
    const from = x.from ? x.from[0] * 12 + (x.from[1] - 1) : 0;
    if (b.max < from) issues.push({ id: e.id, kind: '短语', name: x.phrase, window: x.note, cond: '' });
  }
}
const lines = ['# Canon 批量审计', '', '事件数：' + EVENTS.length, ''];
if (!issues.length) lines.push('✓ 没有发现条件窗口越过人物/地点活跃期的硬问题。');
else {
  lines.push('发现 ' + issues.length + ' 条需复核：', '');
  for (const x of issues) lines.push('- [' + x.kind + '] ' + x.name + '（至 ' + x.window + '）事件 `' + x.id + '`：' + x.cond);
}
if (!issues.length) lines.push('', '说明：追忆/名单/战后清算类文字已由关键词放行，本审计只抓“仍按活人/现存地点写”的窗口。');
writeFileSync('docs/canon-audit.md', lines.join('\n'), 'utf8');
console.log(lines.join('\n'));
if (issues.length) process.exitCode = 1;
