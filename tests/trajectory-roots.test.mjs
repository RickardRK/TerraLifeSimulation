/* 轨迹根因回归：特殊职业转出、战役入口日志同月、兜底职业看门槛。 */
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { localCareer } from '../dist/data/careerTables.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';

const problems = [];
/* 1) 特殊职业可以转出，内卫不能 */
{
  const s = createLife({ country: '维多利亚', seed: 'special-switch', birthYear: 1078 });
  s.setCareer('学生', 0);
  s.setCareer('深池', 0);
  if (s.career !== '深池') problems.push('学生转深池失败：' + s.career);
  const b = createLife({ country: '乌萨斯', seed: 'blade-lock', birthYear: 1078 });
  b.setCareer('内卫', 0);
  b.setCareer('深池', 0);
  if (b.career !== '内卫') problems.push('内卫被普通转职覆盖：' + b.career);
}
/* 1b) leaveCareer 后的转职必须写日志 */
{
  const s = createLife({ country: '乌萨斯', seed: 'career-log', birthYear: 1075 });
  s.setCareer('矿工', 0);
  s.leaveCareer();
  s.setCareer('流民', 0);
  if (!s.log.some(x => String(x.text).includes('转行了：矿工 → 流民'))) problems.push('leaveCareer 后缺少转行日志');
}
/* 2) 战役入口的选项/事件/结果必须落在同一月，并被标为第1阶段 */
{
  const e = EVENTS.find(x => x.id === 'ursus_1101_trouble');
  const s = createLife({ country: '乌萨斯', seed: 'entry-log', birthYear: 1080 });
  s.year = 1101; s.month = 10; s.age = 21; s.place = '圣骏堡'; s.career = '军人'; s.army = '第七集团军';
  s.pending = e;
  const list = resolveChoices(e, s);
  const i = list.findIndex(c => c.t.includes('去卡托加'));
  if (i < 0) problems.push('缺少去卡托加');
  else {
    choose(s, i, list);
    const lines = s.log.filter(x => x.year === 1101 && x.month === 12);
    const text = lines.map(x => String(x.text)).join(' ');
    if (!text.includes('去卡托加')) problems.push('入口选项没有落到战役月');
    if (text.includes('（第1阶段）')) problems.push('入口结果被误标为第1阶段');
    const r = tick(s);
    if (r.kind === 'event' && !s.log.some(x => String(x.text).includes('（第1阶段）'))) problems.push('战役第一段没有第1阶段标签');
  }
}
/* 3) 兜底职业不能无视本地门槛/地点 */
{
  const e = EVENTS.find(x => x.id === 'no_career_fallback');
  const s = createLife({ country: '维多利亚', seed: 'fallback-gate', birthYear: 1075 });
  s.year = 1100; s.month = 5; s.age = 25; s.place = '伦蒂尼姆'; s.career = '流民'; s.estate = '平民';
  s.stats.vit = 10; s.stats.know = 10; s.stats.fars = 10; s.stats.will = 10;
  const list = resolveChoices(e, s);
  for (const c of list) {
    const m = c.r.toString().match(/setCareer\('([^']+)'/);
    if (!m) continue;
    const lc = localCareer(s.country, m[1]);
    if (lc) {
      if ((s.stats[lc.gate.stat] || 0) < lc.gate.min) problems.push('兜底职业越属性门槛：' + m[1]);
      if (lc.places && !lc.places.includes(s.place)) problems.push('兜底职业越地点：' + m[1]);
      if (lc.estate && lc.estate !== s.estate) problems.push('兜底职业越阶层：' + m[1]);
    }
  }
}
/* 4) forward 第一段「送家人出城」不能把玩家移出圣骏堡 */
{
  const st = createLife({ country: '乌萨斯', seed: 'forward-place', birthYear: 1078 });
  st.year = 1102; st.month = 2; st.age = 24; st.place = '圣骏堡'; st.career = '学生';
  const ch = CAMPAIGNS.forward.stages[0].choices.find(c => c.t.includes('先送家里人出城'));
  if (!ch) problems.push('forward 缺少送家人选项');
  else { ch.r(st); if (st.place !== '圣骏堡') problems.push('送家人出城把玩家移到了 ' + st.place); }
}
/* 5) 死亡必须写日志 */
{
  const st = createLife({ country: '乌萨斯', seed: 'death-log', birthYear: 1080 });
  st.stats.vit = 0;
  st.die('一场意外');
  if (!st.log.some(x => String(x.text).includes('你死了'))) problems.push('死亡没有写日志');
}
/* 5b) 出国后职业失效日志必须写离开的国家，不是新国家 */
{
  const s = createLife({ country: '维多利亚', seed: 'country-log', birthYear: 1075 });
  s.setCareer('文官', 0);
  s.careerCountry = '维多利亚';
  s.country = '荒地'; s.place = '乡下';
  tick(s);
  const line = s.log.find(x => String(x.text).includes('身份不再作数'));
  if (!line) problems.push('出国后缺少身份失效日志');
  else if (!line.text.includes('离开了维多利亚')) problems.push('身份失效日志写错国家：' + line.text);
}
/* 6) 阵亡/编年史终点结局优先级 */
{
  const st = createLife({ country: '维多利亚', seed: 'ending-fallen', birthYear: 1070 });
  st.career = '军人'; st.army = '城防军'; st.age = 28; st.year = 1098; st.deathCause = '阵亡于维多利亚的战事';
  if (makeEnding(st).title !== '阵亡') problems.push('阵亡结局优先级错误：' + makeEnding(st).title);
  const late = createLife({ country: '乌萨斯', seed: 'ending-post', birthYear: 1085 });
  late.age = 20; late.year = 1105; late.deathCause = '此后的事，史书上还没有写';
  if (makeEnding(late).title !== '史书之外') problems.push('编年史终点被太早覆盖：' + makeEnding(late).title);
}
if (problems.length) { console.log('✗ 轨迹根因回归：'); for(const p of problems) console.log('  · '+p); process.exit(1); }
console.log('✓ 轨迹根因回归通过：特殊职业转出/入口同月/兜底门槛');
