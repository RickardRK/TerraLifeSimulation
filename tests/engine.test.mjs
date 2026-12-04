import { createLife, tick, choose, resolveChoices, makeEnding } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';

let errs = 0;
const ages = [], scores = [], careers = {};
const N = 600;
for (let i = 0; i < N; i++) {
  try {
    const s = createLife({ seed: 'ts' + i });
    let guard = 0;
    while (s.alive && guard++ < 1000) {
      const r = tick(s);
      if (r.kind === 'event') {
        const ch = resolveChoices(r.ev, s);
        if (!ch.length) { errs++; break; }
        choose(s, Math.floor(s.rng() * ch.length), ch);
      } else if (r.kind === 'death' || !s.alive) break;
    }
    if (s.alive) s.die('测试结束');
    const e = makeEnding(s);
    ages.push(s.age);
    scores.push(e.score);
    careers[s.career || '无业'] = (careers[s.career || '无业'] || 0) + 1;
  } catch (err) {
    errs++;
    if (errs <= 3) console.log('ERR', err.message);
  }
}
const avg = ages.reduce((a, b) => a + b, 0) / ages.length;
console.log('事件总数', EVENTS.length, '｜样本', N, '｜错误', errs);
console.log('平均死亡年龄', avg.toFixed(1));
scores.sort((a,b)=>a-b);
console.log('分数 中位', scores[Math.floor(scores.length/2)], '最高', scores[scores.length-1]);
console.log('职业数', Object.keys(careers).length);
if (errs) process.exit(1);
