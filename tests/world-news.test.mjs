/* 远方大事也要给别国玩家行动；外国编年史单次最多三条、全年最多五条。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';
import { logWorld } from '../dist/engine/tick.js';

const problems = [];
function mk(country, year, month) {
  const s = createLife({ country, seed: 'world-news-' + country + year, birthYear: year - 30 });
  s.year = year; s.month = month; s.age = 30; s.place = country === '维多利亚' ? '伦蒂尼姆' : '乡下';
  return s;
}
const vw = EVENTS.find(e => e.id === 'far_victoria_war');
const uc = EVENTS.find(e => e.id === 'far_ursus_coup');
if (!vw) problems.push('缺少 far_victoria_war');
else if (!vw.cond(mk('乌萨斯', 1098, 6))) problems.push('乌萨斯玩家无法触发维多利亚远方战事');
if (!uc) problems.push('缺少 far_ursus_coup');
else if (!uc.cond(mk('维多利亚', 1102, 5))) problems.push('维多利亚玩家无法触发乌萨斯远方政变');

const s = mk('乌萨斯', 1098, 12);
s.log = []; s.flags.clear();
logWorld(s);
const foreign = s.log.filter(e => e.kind === 'world' && e.year === 1098);
if (foreign.length > 3) problems.push('1098 年外国编年史一次显示 ' + foreign.length + ' 条，超过 3 条');

const sy = mk('乌萨斯', 1098, 1);
sy.log = []; sy.flags.clear();
for (let m = 1; m <= 12; m++) { sy.month = m; logWorld(sy); }
const foreignYear = sy.log.filter(e => e.kind === 'world' && e.year === 1098);
if (foreignYear.length > 5) problems.push('1098 年外国编年史全年显示 ' + foreignYear.length + ' 条，超过 5 条');

/* 封闭期不是整年只剩一句模糊消息：邻国/重要消息与商队模糊消息要混着出现。 */
{
  const k = mk('谢拉格', 1097, 12);
  k.log = []; k.flags.clear(); logWorld(k);
  const all = k.log.filter(e => e.kind === 'world');
  const vague = all.filter(e => /山口的商队|商队说得不细|商队从山口|山外来的货|货栈传了|山口的雪化/.test(e.text));
  const normal = all.filter(e => !/山口的商队|商队说得不细|商队从山口|山外来的货|货栈传了|山口的雪化/.test(e.text));
  if (!vague.length) problems.push('谢拉格 1100 前完全没有模糊商队消息');
  if (!normal.length) problems.push('谢拉格 1100 前没有任何正常外国消息');
}

if (problems.length) {
  console.log('✗ 远方事件/编年史摘要回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
// 邻国加权：谢拉格在 1098 年应能看到维多利亚的邻近消息。
const nearK = mk('谢拉格', 1098, 12);
nearK.log = []; nearK.flags.clear(); logWorld(nearK);
if (!nearK.log.some(e => e.kind === 'world' && e.year === 1098)) problems.push('谢拉格看不到邻国维多利亚的 1098 消息');
/* 谢拉格信息封锁：1100 前外国消息每年最多一条模糊商队消息，不能逐条播报。 */
for (const [yy, mm] of [[1097,12],[1098,12],[1099,12]]) {
  const k = mk('谢拉格', yy, mm);
  k.log = []; k.flags.clear(); logWorld(k);
  const ext = k.log.filter(e => e.kind === 'world' && e.year >= 1097 && e.year <= 1099);
  const vague = ext.filter(e => /山口的商队|商队说得不细/.test(e.text));
  const normal = ext.filter(e => !/山口的商队|商队说得不细/.test(e.text));
  if (vague.length > 1) problems.push('谢拉格 ' + yy + ' 年模糊消息超过 1 条：' + vague.length);
  if (normal.length > 2) problems.push('谢拉格 ' + yy + ' 年正常外国消息超过 2 条：' + normal.length);
  if (yy === 1098 && !normal.length) problems.push('谢拉格 1098 年没有任何正常邻国消息');
}

console.log('✓ 远方事件/编年史摘要回归通过：别国可行动 / 邻国加权');
