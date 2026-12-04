/* 触发分布核对：模拟大量人生，记录每个事件实际触发的年份/年龄/地点，
   与 cond 里声明的窗口比对。能抓到「条件写得对但被 || 绕过」这类问题。
   用法：node tools/audit-distribution.mjs [局数] */
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';

const N = Number(process.argv[2] || 3000);
const countries = ['乌萨斯', '维多利亚', '莱塔尼亚', '哥伦比亚', '炎', '谢拉格', '拉特兰', '卡西米尔'];

/* 解析所有年份/年龄界限：多条条件取并集，出现 < 或 > 视为该侧不设限 */
function parseBounds(cond, field) {
  const nums = (re) => [...cond.matchAll(re)].map(m => Number(m[1]));
  const ge = nums(new RegExp(field + '\\s*>=\\s*(\\d+)', 'g'));
  const le = nums(new RegExp(field + '\\s*<=\\s*(\\d+)', 'g'));
  const eq = nums(new RegExp(field + '\\s*===\\s*(\\d+)', 'g'));
  const lt = new RegExp(field + '\\s*<(?!=)', 'g').test(cond);
  const gt = new RegExp(field + '\\s*>(?!=)', 'g').test(cond);
  const hasRange = ge.length || le.length || lt || gt;
  return {
    min: ge.length ? Math.min(...ge) : (gt || lt ? null : null),
    max: le.length ? Math.max(...le) : null,
    eq: hasRange ? null : (eq.length ? eq[0] : null),
    unboundedLow: lt || gt,
    unboundedHigh: gt
  };
}

const stats = new Map();
for (const e of EVENTS) {
  const cond = String(e.cond);
  stats.set(e.id, {
    years: [], ages: [], places: [],
    ...(() => { const y = parseBounds(cond, 'year'); const a = parseBounds(cond, 'age');
      return { minY: y.min, maxY: y.max, eqY: y.eq, minA: a.min, maxA: a.max }; })(),
    cities: e.cities || null
  });
}

for (let i = 0; i < N; i++) {
  const s = createLife({ country: countries[i % countries.length], seed: 'dist' + i });
  let g = 0;
  while (s.alive && g++ < 6000) {
    const r = tick(s);
    if (r.kind === 'event') {
      const st = stats.get(r.ev.id);
      if (st) {
        st.years.push(s.year);
        st.ages.push(s.age);
        st.places.push(s.place);
      }
      const ch = resolveChoices(r.ev, s);
      if (ch.length) choose(s, Math.floor(s.rng() * ch.length), ch); else s.pending = null;
    } else if (!s.alive) break;
  }
}

const issues = [];
for (const [id, st] of stats) {
  if (!st.years.length) continue;
  const minY = Math.min(...st.years), maxY = Math.max(...st.years);
  const minA = Math.min(...st.ages), maxA = Math.max(...st.ages);

  if (st.eqY && (minY < st.eqY || maxY > st.eqY)) issues.push(`${id}: 只在 ${st.eqY} 年，实际 ${minY}–${maxY}`);
  else {
    if (st.minY && minY < st.minY) issues.push(`${id}: 声明 year>=${st.minY}，实际最早 ${minY}`);
    if (st.maxY && maxY > st.maxY) issues.push(`${id}: 声明 year<=${st.maxY}，实际最晚 ${maxY}`);
  }
  if (st.minA && minA < st.minA) issues.push(`${id}: 声明 age>=${st.minA}，实际最小 ${minA}`);
  if (st.maxA && maxA > st.maxA) issues.push(`${id}: 声明 age<=${st.maxA}，实际最大 ${maxA}`);

  if (st.cities) {
    const bad = st.places.filter(p => !st.cities.includes((p || '').split('·')[0]));
    if (bad.length) issues.push(`${id}: 限城市 ${st.cities.join('/')}，却在 ${[...new Set(bad)].slice(0, 3).join('/')} 触发`);
  }
}

console.log(`模拟 ${N} 局，事件 ${stats.size} 种`);
if (!issues.length) console.log('✓ 触发分布与声明一致');
else {
  console.log(`✗ 发现 ${issues.length} 条：`);
  issues.slice(0, 40).forEach(x => console.log('  ' + x));
}
