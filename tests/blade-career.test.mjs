/* 内卫线：入行难度、切城专用选项、1102 后终局、四个艰巨任务。 */
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const E = id => EVENTS.find(e => e.id === id);
function mk(career='内卫', year=1102, month=4, age=30, vit=80, will=80) {
  const s = createLife({ country: '乌萨斯', seed: 'blade-test-' + year + '-' + month, birthYear: year - age });
  s.career = career; s.careerTier = 0; s.careerCountry = '乌萨斯';
  s.place = '圣骏堡'; s.year = year; s.month = month; s.age = age;
  s.stats.vit = vit; s.stats.will = will;
  return s;
}

/* 1. 入行门槛：46 体魄不能再触发 */
const low = mk('军人', 1097, 5, 22, 46, 80);
const select = E('blade_select');
if (!select) problems.push('缺少 blade_select');
else if (select.cond(low)) problems.push('体魄 46 仍能触发内卫入行');
const high = mk('军人', 1097, 5, 22, 65, 80);
if (select && !select.cond(high)) problems.push('体魄 65 / 意志 80 无法触发内卫入行');

/* 2. 切城：内卫走专用事件，不再出现「带着家里人走」 */
const c = mk('内卫', 1096, 12, 30);
c.place = '切尔诺伯格'; c.year = 1096; c.month = 12;
const generic = E('chernobog_1096');
const bladeC = E('blade_chernobog');
if (!bladeC) problems.push('缺少 blade_chernobog');
else {
  if (!bladeC.cond(c)) problems.push('内卫在切城 1096.12 无法触发 blade_chernobog');
  const list = resolveChoices(bladeC, c);
  if (!list.some(x => x.t.includes('档案') || x.t.includes('动力区'))) problems.push('blade_chernobog 缺少内卫任务选项');
  if (list.some(x => x.t.includes('家里人'))) problems.push('blade_chernobog 仍出现带家人选项');
}
if (generic && generic.cond(c)) problems.push('内卫仍会触发通用 chernobog_1096');

/* 3b. 皇宫战役：内卫放下武器不转流民 */
{
  const camp = CAMPAIGNS['blade_camp'];
  const stage = camp && camp.stages && camp.stages[2];
  const drop = stage && stage.choices && stage.choices.find(x => x.t.includes('把武器放下'));
  if (!drop) problems.push('blade_camp 缺少内卫放下武器选项');
  else {
    const s = mk('内卫', 1102, 2, 30);
    s.pending = null;
    drop.r(s);
    if (s.career !== '内卫') problems.push('皇宫战役内卫放下武器后变成了：' + s.career);
  }
}

/* 3. 1102 后终局 */
const end = E('blade_after_empire');
if (!end) problems.push('缺少 blade_after_empire');
else {
  const s = mk('内卫', 1102, 4, 30);
  if (!end.cond(s)) problems.push('1102 后内卫无法触发终局');
  const list = resolveChoices(end, s);
  const follow = list.findIndex(x => x.t.includes('新军登记'));
  if (follow < 0) problems.push('终局缺少追随新乌萨斯选项');
  else {
    s.pending = end; choose(s, follow, list);
    if (s.alive) problems.push('旧内卫去新军登记没有失败/死亡');
  }
  if (list.some(x => x.t.includes('乡下') || x.t.includes('流民'))) problems.push('内卫终局仍能转流民');
  const snow = list.findIndex(x => x.t.includes('雪原'));
  if (snow < 0) problems.push('终局缺少走入雪原选项');
  else {
    const s2 = mk('内卫', 1102, 4, 30);
    s2.pending = end; choose(s2, snow, list);
    if (s2.alive) problems.push('走入雪原没有死亡');
  }
}

/* 4. 四个艰巨任务至少能触发并渲染 */
for (const [id, year, month, place] of [
  ['blade_talulah', 1097, 6, '圣骏堡'],
  ['blade_patriot', 1097, 8, '圣骏堡'],
  ['blade_rebel_legion', 1102, 3, '圣骏堡'],
  ['blade_collapsal', 1100, 6, '苔原']
]) {
  const e = E(id);
  if (!e) { problems.push('缺少任务 ' + id); continue; }
  const s = mk('内卫', year, month, 30);
  s.place = place;
  if (!e.cond(s)) problems.push(id + ' 条件不成立');
  else if (!resolveChoices(e, s).length) problems.push(id + ' 没有选项');
}

if (problems.length) {
  console.log('✗ 内卫线回归问题：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 内卫线回归通过：门槛 / 切城专线 / 四任务 / 1102 终局');
