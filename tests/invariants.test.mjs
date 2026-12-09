/* 不变量测试：跑 2000 条命，检查状态层面说不通的地方 */
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';
import { CAREERS } from '../dist/data/career/careers.js';
import { URSUS_DISTRICTS } from '../dist/data/world/misc.js';

const problems = [];
const note = (msg) => { if (problems.length < 40) problems.push(msg); };
const stat = Object.create(null);

const N = 2000;
for (let i = 0; i < N; i++) {
  const s = createLife({ seed: 'inv' + i });
  const firedOnce = new Set();
  let wasInfected = false;
  let guard = 0;

  while (guard++ < 1200) {
    const prevYear = s.year;
    const r = tick(s);

    /* 年份必须等于出生年 + 年龄，且只增不减 */
    if (s.year !== s.birthYear + s.age) note(`${s.seed}: 年份与年龄不符 ${s.year} / ${s.age}`);
    if (s.year < prevYear) note(`${s.seed}: 年份倒退`);

    /* 感染不可逆 */
    if (wasInfected && !s.infected) note(`${s.seed}: 感染状态回退`);
    if (s.infected) wasInfected = true;

    /* 属性越界 */
    for (const k of ['vit', 'fars', 'arts', 'know', 'will', 'fame']) {
      const v = s.stats[k];
      if (!Number.isFinite(v) || v < 0 || v > 99) note(`${s.seed}: ${k}=${v} 越界`);
    }
    if (!Number.isFinite(s.stats.wealth) || s.stats.wealth < -9 || s.stats.wealth > 40) {
      note(`${s.seed}: 财富=${s.stats.wealth} 越界`);
    }

    /* 所在地必须合法 */
    if (s.country === '乌萨斯' && s.place && !URSUS_DISTRICTS.includes(s.place)) {
      note(`${s.seed}: 乌萨斯境内出现未知地区 ${s.place}`);
    }
    if (s.country !== '乌萨斯' && s.place) {
    if (s.country !== '乌萨斯' && ['圣骏堡','切尔诺伯格','泽尔格勒','布列斯克','远北矿区','苔原','乌卡边境'].includes(s.place)) note(`${s.seed}: 离开乌萨斯后仍保留地区 ${s.place}`);
    }

    /* 非军人不得保留集团军番号 */
    if (s.career !== '军人' && s.army) note(`${s.seed}: ${s.career || '无业'} 却挂着 ${s.army}`);

    /* 职业必须合法 */
    if (s.career && !CAREERS[s.career]) note(`${s.seed}: 未知职业 ${s.career}`);

    if (r.kind === 'event') {
      /* once 事件不能重复 */
      if (r.ev.once && firedOnce.has(r.ev.id)) note(`${s.seed}: 一次性事件重复触发 ${r.ev.id}`);
      firedOnce.add(r.ev.id);

      /* 日志里事件正文必须已写入 */
      const body = safeText(r.ev, s);
      if (!s.log.some(x => x.kind === 'event' && (x.text === body || x.text.endsWith(body)))) {
        note(`${s.seed}: ${r.ev.id} 正文没有写进日志`);
      }

      const ch = resolveChoices(r.ev, s);
      if (!ch.length) { note(`${s.seed}: ${r.ev.id} 没有可选项`); break; }
      choose(s, Math.floor(s.rng() * ch.length), ch);

      /* 逃兵不该还挂着军人身份 */
      if (s.flags.has('deserter') && s.career === '军人') {
        note(`${s.seed}: 已当逃兵却仍是军人（事件 ${r.ev.id}）`);
      }
      stat['event:' + r.ev.id] = (stat['event:' + r.ev.id] || 0) + 1;
      continue;
    }

    if (r.kind === 'death' || !s.alive) {
      if (!s.deathCause) note(`${s.seed}: 死亡但没有死因`);
      if (/矿石病/.test(s.deathCause) && !s.infected) note(`${s.seed}: 死于矿石病但没感染`);
      if (s.deathCause === '寿终' && s.age < s.lifespan - 1) note(`${s.seed}: 没到寿命却判定寿终`);
      break;
    }
    /* 感染度大于 0 必然是感染者 */
    if (s.infection > 0 && !s.infected) note(`${s.seed}: 有感染度却没有感染标记`);
    if (r.kind === 'dead') break;
  }

  /* 死后不应该再有事件 */
  if (s.alive) s.die('测试结束');
  const before = s.log.length;
  tick(s);
  if (s.log.length !== before) note(`${s.seed}: 死后还在写日志`);

  /* 日志必须按年龄非降序 */
  for (let k = 1; k < s.log.length; k++) {
    if (s.log[k].age < s.log[k - 1].age) { note(`${s.seed}: 日志年龄乱序`); break; }
  }
}

function safeText(ev, s) {
  try { return ev.text(s); } catch (e) { return ''; }
}

const uniq = [...new Set(problems)];
console.log(`跑了 ${N} 条命，事件 ${Object.keys(stat).length} 种`);
if (uniq.length) {
  console.log('✗ 不变量问题 ' + uniq.length + ' 类：');
  uniq.slice(0, 15).forEach(p => console.log('  · ' + p));
  process.exit(1);
}
console.log('✓ 不变量全部通过');
