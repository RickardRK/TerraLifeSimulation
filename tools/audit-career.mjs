/* 职业×事件一致性抽查：模拟若干局，找出「职业与事件不符」的情况。
   用法：node tools/audit-career.mjs [局数] */
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';

const N = Number(process.argv[2] || 2000);

/* 这些职业不该遇到「招工／搬家／开铺子／第一份活」那类事件 */
const SPECIAL = ['军人', '内卫', '整合运动', '自救军', '深池', '学生', '图林追随者', '起义矿工'];
const WATCH = ['teen_work', 'teen_first_job', 'vic_move', 'child_crew', 'conscript', 'ursus_shop', 'trader_house'];

const bad = {};
let events = 0, lives = 0;
for (let i = 0; i < N; i++) {
  const s = createLife({ seed: 'auditc' + i });
  let g = 0;
  while (s.alive && g++ < 6000) {
    const r = tick(s);
    if (r.kind === 'event') {
      events++;
      if (WATCH.includes(r.ev.id) && SPECIAL.includes(s.career)) {
        const k = r.ev.id + ' @' + s.career;
        bad[k] = (bad[k] || 0) + 1;
      }
      const ch = resolveChoices(r.ev, s);
      if (ch.length) choose(s, Math.floor(s.rng() * ch.length), ch); else s.pending = null;
    } else if (!s.alive) break;
  }
  lives++;
}

console.log(`模拟 ${lives} 局，事件 ${events} 次`);
/* 空月占比：特殊职业每月有多少比例遇不到任何事件（>95% 说明池子太薄） */
const DENS = ['整合运动','自救军','深池','学生','内卫','图林追随者','起义矿工','希尔达追随者'];
const dens = [];
const thin = [];
for (const c of DENS) {
  const country = ['自救军','深池'].includes(c) ? '维多利亚' : '乌萨斯';
  let empty = 0, months = 0;
  for (let i = 0; i < 120; i++) {
    const s = createLife({ country, seed: 'dens' + c + i });
    s.career = c; s.careerTier = 0; s.age = 18; s.careerSince = s.year;
    let g = 0, y0 = s.year;
    while (s.alive && g++ < 6000 && s.year - y0 < 25) {
      const r = tick(s);
      months++;
      if (r.kind === 'event') {
        const ch = resolveChoices(r.ev, s);
        if (ch.length) choose(s, Math.floor(s.rng() * ch.length), ch); else s.pending = null;
      } else if (!s.alive) break;
      else empty++;
    }
  }
  const pct = months ? empty / months * 100 : 0;
  dens.push([c, pct]);
  if (pct > 95) thin.push(c + ' ' + pct.toFixed(1) + '%');
}

const entries = Object.entries(bad);
console.log('空月占比：' + dens.map(([c, p]) => c + ' ' + p.toFixed(0) + '%').join('｜'));
if (thin.length) console.log('✗ 池子偏薄（>95%）：' + thin.join('、'));
if (!entries.length) {
  console.log('✓ 没有发现职业与事件不符');
} else {
  console.log('✗ 发现不符：');
  entries.sort((a, b) => b[1] - a[1]).forEach(([k, v]) => console.log(`  ${k} × ${v}`));
  process.exitCode = 1;
}
