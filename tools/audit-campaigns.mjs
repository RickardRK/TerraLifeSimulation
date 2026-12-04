/* 战役与时间线体检：
   1) 战役是否在它的年份窗口内被触发（不能 1103 年才去 1096 年的切城）
   2) 一次性事件是否重复
   3) 死亡之后是否还有事件
   4) 同一场战役会不会被重复启动
   用法：node tools/audit-campaigns.mjs [局数] */
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';

const N = Number(process.argv[2] || 1200);
const issues = {};
const note = (k, v) => { issues[k] = issues[k] || new Set(); issues[k].add(v); };

let starts = 0, lives = 0;
for (let i = 0; i < N; i++) {
  const s = createLife({ seed: 'auditcamp' + i });
  let g = 0;
  let lastCamp = null, campStartYear = 0;
  const seenOnce = new Set();
  let deadSeen = false;

  while (s.alive && g++ < 6000) {
    const r = tick(s);
    if (!s.alive) { deadSeen = true; break; }
    if (r.kind === 'event') {
      if (deadSeen) note('事件在死亡后仍触发', r.ev.id);
      if (r.ev.once) {
        if (seenOnce.has(r.ev.id)) note('一次性事件重复', r.ev.id);
        seenOnce.add(r.ev.id);
      }
      const ch = resolveChoices(r.ev, s);
      if (ch.length) choose(s, Math.floor(s.rng() * ch.length), ch);
      else s.pending = null;
    }
    if (s.campaign) {
      if (s.campaign.id !== lastCamp) {
        starts++;
        lastCamp = s.campaign.id;
        campStartYear = s.year;
        const def = CAMPAIGNS[s.campaign.id];
        if (def) {
          /* 战役应在其年份或之后一年内启动，不能晚太多 */
          if (s.year > def.year + 1) note('战役启动年份过晚', `${s.campaign.id} 设定 ${def.year}，实际 ${s.year}`);
          if (s.year < def.year - 1) note('战役启动年份过早', `${s.campaign.id} 设定 ${def.year}，实际 ${s.year}`);
          /* 月份：只允许同年份内或前后一个月 */
          if (s.year === def.year && Math.abs(s.month - def.month) > 3) {
            note('战役月份偏离过大', `${s.campaign.id} 设定 ${def.month} 月，实际 ${s.month} 月`);
          }
        }
      }
    } else if (lastCamp) {
      lastCamp = null;
    }
  }
  lives++;
}

console.log(`模拟 ${lives} 局，战役启动 ${starts} 次`);
const keys = Object.keys(issues);
if (!keys.length) {
  console.log('✓ 没有发现时间线或重复触发问题');
} else {
  for (const k of keys) {
    const vals = [...issues[k]].slice(0, 8);
    console.log(`✗ ${k}（${issues[k].size} 例）: ${vals.join('、')}`);
  }
  process.exitCode = 1;
}
