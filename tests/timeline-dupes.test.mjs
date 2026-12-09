/* 防止同一年同一月出现内容高度重复的世界线条目（玩家日志会连着刷两遍）。 */
import { TIMELINE } from '../dist/data/core/timeline.js';
import { createLife } from '../dist/engine/index.js';
import { logWorld } from '../dist/engine/tick.js';

const norm = (s) => String(s || '').replace(/[，。！？；：、“”‘’「」《》（）\s]/g, '').replace(/^[0-9一二三四五六七八九十]+月/, '');
function bigrams(s) {
  const out = new Set();
  for (let i = 0; i < s.length - 1; i++) out.add(s.slice(i, i + 2));
  return out;
}
function dice(a, b) {
  const A = bigrams(a), B = bigrams(b);
  if (!A.size || !B.size) return 0;
  let inter = 0;
  for (const x of A) if (B.has(x)) inter++;
  return (2 * inter) / (A.size + B.size);
}
const problems = [];
for (let i = 0; i < TIMELINE.length; i++) {
  for (let j = i + 1; j < TIMELINE.length; j++) {
    const a = TIMELINE[i], b = TIMELINE[j];
    if (!a.m || !b.m || a.y !== b.y || a.m !== b.m) continue;
    const ca = a.c || [], cb = b.c || [];
    if (ca.length && cb.length && !ca.some(x => cb.includes(x))) continue;
    const ta = norm(a.t), tb = norm(b.t);
    const aa = norm(a.alt), ab = norm(b.alt);
    const sim = Math.max(dice(ta, tb), dice(ta, ab), dice(aa, tb), dice(aa, ab));
    if (sim >= 0.5) problems.push({ y: a.y, m: a.m, sim: sim.toFixed(2), a: a.t, b: b.t });
  }
}
if (problems.length) {
  console.log('✗ 同月世界线条目疑似重复：');
  for (const p of problems) console.log(`  · ${p.y}.${p.m}（相似度 ${p.sim}）\n    A: ${p.a.slice(0, 80)}\n    B: ${p.b.slice(0, 80)}`);
  process.exit(1);
}
console.log('✓ 世界线同月条目无高度重复：' + TIMELINE.length + ' 条');

/* 正文写了「九月/十月」而条目没写 m，会导致日志盖成当前月。 */
{
  const map = { 一:1, 二:2, 三:3, 四:4, 五:5, 六:6, 七:7, 八:8, 九:9, 十:10, 十一:11, 十二:12 };
  for (const tl of TIMELINE) {
    const z = String(tl.t || '').match(/^(一|二|三|四|五|六|七|八|九|十|十一|十二)月/);
    if (!z) continue;
    const expected = map[z[1]];
    if (tl.m !== expected) problems.push(`正文月份与 m 不一致：${tl.y} 年「${tl.t.slice(0, 40)}」m=${tl.m ?? '缺失'}，应为 ${expected}`);
  }
}


/* 世界线补记必须带事件自己的年月，不能全盖成「当前月」。
   玩家在 23 岁 2 月看到「九月」「七月」的世界线，就是补记时用了当前月。 */
{
  const s = createLife({ country: '维多利亚', seed: 'tl-log-dates', birthYear: 1075 });
  s.log = [];
  s.flags.clear();
  s.age = 24;
  s.year = 1099;
  s.month = 2;
  logWorld(s);
  const checks = [
    ['威灵顿公爵借着这场战争', 1098, 9, 23],
    ['有人进了诸王长眠之所', 1098, 7, 23],
  ];
  for (const [needle, y, m, age] of checks) {
    const e = s.log.find(x => x.text.includes(needle));
    if (!e) { problems.push('缺少世界线补记：' + needle); continue; }
    if (e.year !== y || e.month !== m) problems.push(`世界线补记日期错误：${needle} 记为 ${e.year}.${e.month}，应为 ${y}.${m}`);
    if (e.age !== age) problems.push(`世界线补记年龄错误：${needle} 记为 ${e.age} 岁，应为 ${age} 岁`);
  }
  const keys = s.log.map(x => x.year * 12 + x.month);
  if (keys.some((k, i) => i > 0 && k < keys[i - 1])) problems.push('世界线补记插入后日志年月倒序');
  if (s.log.some((x, i) => i > 0 && x.age < s.log[i - 1].age)) problems.push('世界线补记插入后日志年龄倒序');
  if (!problems.some(p => p.includes('世界线补记'))) console.log('✓ 世界线补记使用事件年月');
}
/* 没写月份的年度事件不能在该年年初提前写入日志。 */
{
  const s = createLife({ country: '维多利亚', seed: 'tl-year-only', birthYear: 1075 });
  s.log = []; s.flags.clear();
  s.age = 23; s.year = 1098; s.month = 2;
  logWorld(s);
  if (s.log.some(x => x.text.includes('公爵们的军队把伦蒂尼姆围住'))) {
    problems.push('年度事件在 1098.2 被提前写入日志');
  }
  s.month = 12;
  logWorld(s);
  const late = s.log.find(x => x.text.includes('公爵们的军队把伦蒂尼姆围住'));
  if (!late) problems.push('年度事件到 12 月仍未写入日志');
  else if (late.month !== 12) problems.push('年度事件补记月份不是 12：' + late.month);
}

if (problems.length) { console.log('✗ 世界线日期回归问题：'); for (const p of problems) console.log('  · ' + p); process.exit(1); }
