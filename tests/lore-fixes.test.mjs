/* 语料审校发现的硬冲突/人物逻辑回归。 */
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';

const problems = [];
const ev = id => EVENTS.find(e => e.id === id);
const textOf = (e, s) => e ? (typeof e.text === 'function' ? e.text(s) : e.text) : '';
const s = createLife({ country: '维多利亚', seed: 'lore-check', birthYear: 1075 });
s.career = '深池'; s.place = '小丘郡'; s.age = 23; s.year = 1098; s.month = 12;

const disband = ev('deep_pool_disband');
if (!disband) problems.push('缺少 deep_pool_disband');
else if (textOf(disband, s).includes('爱布拉娜没有露面')) problems.push('深池解散仍写成爱布拉娜在世发令');

const after = ev('tara_after');
if (!after) problems.push('缺少 tara_after');
else if (textOf(after, s).includes('收获季')) problems.push('tara_after 把收获季放在非收获月份');

const infected = ev('vic_after_infected');
if (!infected) problems.push('缺少 vic_after_infected');
else {
  const t = textOf(infected, { ...s, infected: true, career: '商人' });
  if (t.includes('开始登记感染者')) problems.push('感染者登记在 1103 仍写成「开始」');
}

const sweep = ev('infected_sweep');
if (!sweep) problems.push('缺少 infected_sweep');
else if (!textOf(sweep, { ...s, infected: true, country: '维多利亚' }).includes('巡警')) problems.push('维多利亚清查仍用乌萨斯「纠察」措辞');

const kestrel = ev('vic_kastrel_sherlock_1100');
if (!kestrel) problems.push('缺少 vic_kastrel_sherlock_1100');
else if (kestrel.month !== 12) problems.push('开斯特—谢拉格事件没有固定到 1100.12');

const coup = CAMPAIGNS.tara_coup;
const coupText = coup ? coup.stages.map(x => x.text).join('\n') : '';
if (!coup) problems.push('缺少 tara_coup');
else {
  if (coupText.includes('拉芙希妮的人围住大殿') || coupText.includes('城头换了旗')) problems.push('还火战役仍写成拉芙希妮带深池私兵换旗');
  if (!coup.stages.some(st => st.text.includes('没有戴冠，也没有带兵'))) problems.push('还火战役缺少拉芙希妮被市民/守灵人推举的画面');
}

const mv = ev('vic_move');
if (mv) {
  const arr = resolveChoices(mv, s);
  if (arr.some(c => c.t.includes('回乡'))) problems.push('vic_move 仍使用回乡');
}

/* 天灾文案：城市/乡野都要具体，不能出现「跟着移动城市跑」 */
const cat = ev('catastrophe');
if (!cat) problems.push('缺少 catastrophe');
else {
  const city = { ...s, place: '卡文迪许·某座移动城市', danger: () => 5 };
  const rural = { ...s, place: '乡下', danger: () => 5 };
  const ct = textOf(cat, city), rt = textOf(cat, rural);
  if (/像有人在天上把地面撕了一页/.test(ct + rt)) problems.push('天灾仍在用歧义句');
  if (!/警报|城/.test(ct)) problems.push('城市天灾没有城市场景');
  if (!/地面/.test(rt)) problems.push('乡野天灾没有地面场景');
  const list = resolveChoices(cat, city);
  if (list.some(c => c.t.includes('跟着移动城市跑'))) problems.push('天灾仍有「跟着移动城市跑」');
}

/* 1098.12 是战后，不是第二次「战争结束」 */
for (const id of ['vic_after_entry','vic_selfsave_after']) {
  const e = EVENTS.find(x => x.id === id);
  if (!e) continue;
  const st = { ...s, year: 1098, month: 12, place: '伦蒂尼姆', career: '商人' };
  const txt = typeof e.text === 'function' ? e.text(st) : e.text;
  if (/十二月，战争结束了/.test(txt)) problems.push(id + ' 又把十二月写成战争结束');
}

if (problems.length) {
  console.log('✗ 语料/人物逻辑回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 语料/人物逻辑回归通过：爱布拉娜死后无发令 / 还火非深池换旗 / 登记非二次开始 / 维多利亚清查措辞');
