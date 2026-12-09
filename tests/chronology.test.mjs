/* 时代逻辑：切城灾难 1096.12；龙门分兵 1097.1，爱国者/黑蛇顺延到 2/3 月旧城，2 月新城。 */
import { EVENTS } from '../dist/data/events/index.js';
import { placesAt } from '../dist/data/world/misc.js';
import { createLife, tick } from '../dist/engine/index.js';

const problems = [];
if (placesAt(1097).includes('切尔诺伯格')) problems.push('placesAt(1097) 仍包含切尔诺伯格');
if (!placesAt(1096).includes('切尔诺伯格')) problems.push('placesAt(1096) 缺少切尔诺伯格');

const s = createLife({ country: '乌萨斯', seed: 'chernobog-relocate', birthYear: 1067 });
s.year = 1097; s.month = 1; s.age = 30; s.place = '切尔诺伯格'; s.settlement = 'town';
for (let i = 0; i < 8 && s.alive; i++) { s.pending = null; tick(s); }
if (s.place === '切尔诺伯格') problems.push('1097 年后仍停留在切尔诺伯格');
if (!s.has('moved_chernobog')) problems.push('没有记录迁往新城');

function mk(year, month, place) {
  const x = createLife({ country: '乌萨斯', seed: 'patriot-' + year + '-' + month + '-' + place, birthYear: year - 30 });
  x.year = year; x.month = month; x.age = 30; x.place = place; x.career = '整合运动';
  x.flags.add('talulah'); x.flags.add('longmen');
  return x;
}
for (const [id, month] of [['reunion_patriot', 2], ['reunion_black_snake', 3]]) {
  const e = EVENTS.find(x => x.id === id);
  if (!e) { problems.push('缺少 ' + id); continue; }
  if (e.cond(mk(1097, month, '切尔诺伯格'))) { /* expected */ } else problems.push(id + ' 在 1097.' + month + ' 旧城触发不了');
  if (id === 'reunion_black_snake') { if (!e.cond(mk(1097, month, '新城'))) problems.push(id + ' 在 1097.3 新城归一化后触发不了'); } else if (e.cond(mk(1097, month, '新城'))) problems.push(id + ' 在 1097 新城仍会触发');
}
{
  const e = EVENTS.find(x => x.id === 'reunion_longmen');
  if (!e || !e.cond(mk(1097, 1, '切尔诺伯格'))) problems.push('reunion_longmen 在 1097.1 旧城触发不了');
  if (e && e.cond(mk(1097, 2, '新城'))) problems.push('reunion_longmen 在 1097 新城仍会触发');
}
/* 坎伯兰/阿勒黛的清算讨论不应在 1098 年战争中途出现，应在 1099 年新议会。 */
{
  const e = EVENTS.find(x => x.id === 'vic_council_vote');
  if (!e) problems.push('缺少 vic_council_vote');
  else {
    const early = createLife({ country: '维多利亚', seed: 'council-early', birthYear: 1070 });
    early.year = 1098; early.month = 2; early.age = 28; early.place = '伦蒂尼姆'; early.career = '商人';
    if (e.cond(early)) problems.push('vic_council_vote 在 1098.2 仍会触发');
    const later = createLife({ country: '维多利亚', seed: 'council-late', birthYear: 1070 });
    later.year = 1099; later.month = 3; later.age = 29; later.place = '伦蒂尼姆'; later.career = '商人';
    if (!e.cond(later)) problems.push('vic_council_vote 在 1099 触发不了');
  }
}

/* 1099 年战争已结束，战争新闻/巷战/伦蒂尼姆战事不应继续触发。 */
for (const [id, year] of [['londinium_1098',1099], ['vic_glasgow_join',1099], ['vic_war_news',1099]]) {
  const e = EVENTS.find(x => x.id === id);
  if (!e) { problems.push('缺少 ' + id); continue; }
  const s = createLife({ country: '维多利亚', seed: 'war-end-' + id, birthYear: 1070 });
  s.year = year; s.month = 3; s.age = 29; s.place = '乡下'; s.career = '商人';
  if (e.cond(s)) problems.push(id + ' 在 1099 仍会触发');
}

if (problems.length) {
  console.log('✗ 时代逻辑回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 时代逻辑回归通过：切尔诺伯格 1096.12 灾难 / 龙门 1097.1 / 爱国者 1097.2 / 黑蛇 1097.3 旧城');
