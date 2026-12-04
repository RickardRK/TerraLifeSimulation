/* 回放审校里确认的几类错误：日期排序 / 感染文案 / 塔拉春天 / 战役入口。 */
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { logWorld } from '../dist/engine/tick.js';

const problems = [];
/* 1) 同月日序：12月8日必须在12月24日之前 */
{
  const s = createLife({ country: '维多利亚', seed: 'timeline-day', birthYear: 1070 });
  s.year = 1098; s.month = 12; s.age = 28; s.place = '伦蒂尼姆'; s.log = []; s.flags.clear();
  logWorld(s);
  const texts = s.log.filter(e => e.year === 1098 && e.month === 12).map(e => e.text);
  const i8 = texts.findIndex(t => t.includes('十二月八日'));
  const i24 = texts.findIndex(t => t.includes('十二月二十四日'));
  if (i8 < 0 || i24 < 0) problems.push('12月世界线缺少8日或24日');
  else if (i8 > i24) problems.push('12月24日排在12月8日之前');
}
/* 2) 感染必须写日志 */
{
  const s = createLife({ country: '乌萨斯', seed: 'infect-log', birthYear: 1075 });
  s.log = []; s.infected = false; s.infection = 0;
  s.infect(6);
  if (!s.log.some(e => e.text.includes('结晶') || e.text.includes('咳嗽'))) problems.push('首次感染没有可见日志');
}
/* 3) teen_infect 新感染时不能说「没事」 */
{
  const e = EVENTS.find(x => x.id === 'teen_infect');
  const s = createLife({ country: '维多利亚', seed: 'teen-infect', birthYear: 1080 });
  s.age = 20; s.career = '矿工'; s.infected = false; s.infection = 0; s.rng = () => 0;
  const list = resolveChoices(e, s);
  const i = list.findIndex(c => c.t === '问清楚');
  if (i < 0) problems.push('teen_infect 缺少问清楚');
  else { s.pending = e; choose(s, i, list); const last = s.log[s.log.length - 1].text; if (!s.infected) problems.push('teen_infect 没有造成感染'); else if (last.includes('没事')) problems.push('新感染却回复「没事」'); }
}
/* 4) 塔拉春天不能年年叫第一个 */
{
  const e = EVENTS.find(x => x.id === 'tara_after');
  const s = createLife({ country: '维多利亚', seed: 'tara-after', birthYear: 1080 });
  s.year = 1101; s.month = 5; s.age = 21; s.place = '小丘郡';
  if (e && e.cond(s) && String(e.text(s)).includes('第一个春天')) problems.push('1101 仍写「第一个春天」');
}

/* 5) 放弃人生 / 史书断页不能长出错误死因 */
{
  const a = createLife({ country: '乌萨斯', seed: 'ending-abandon', birthYear: 1080 });
  a.flags.add('abandoned'); a.alive = false; a.deathCause = '';
  const ea = makeEnding(a);
  if (ea.title === '普通的终点' || ea.text.includes('你死于')) problems.push('放弃人生仍走普通死亡结局');
  const b = createLife({ country: '乌萨斯', seed: 'ending-postcanon', birthYear: 1080 });
  b.alive = false; b.deathCause = '此后的事，史书上还没有写'; b.career = ''; b.year = 1104;
  const eb = makeEnding(b);
  if (eb.title !== '史书之外') problems.push('无职业时史书断页没有命中 postcanon：' + eb.title);
}
if (problems.length) { console.log('✗ 审校修复回归：'); for(const p of problems) console.log('  · '+p); process.exit(1); }
console.log('✓ 审校修复回归通过：日序 / 感染日志 / 体检文案 / 塔拉春天 / 结局兜底');
