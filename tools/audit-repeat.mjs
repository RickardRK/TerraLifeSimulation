/* 全事件重复统计：不是审稿，是统计。
用法：node tools/audit-repeat.mjs [--lives=150] [--countries=乌萨斯,维多利亚,谢拉格] [--strict]
输出：docs/event-repeat-report.md / .json
判定：once:true 的事件在同一角色身上出现 >1 次 = 硬错误；
      可选 --strict 时，把 36 个月内重复 >=3 次的 once:false 事件也视为可疑。 */
import { writeFileSync } from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, tick, resolveChoices, choose } from '../dist/engine/index.js';

const args = Object.fromEntries(process.argv.slice(2).map(x => {
  const m = x.match(/^--([^=]+)=(.*)$/); return m ? [m[1], m[2]] : [x.replace(/^--/, ''), true];
}));
const LIVES = Math.max(10, Math.min(2000, Number(args.lives || 180)));
const COUNTRIES = String(args.countries || '乌萨斯,维多利亚,谢拉格').split(',');
const STRICT = !!args.strict;
const meta = new Map(EVENTS.map(e => [e.id, { once: !!e.once, w: e.w, text: typeof e.text === 'function' ? '' : String(e.text) }]));
const campaignMeta = new Map();
for (const [cid, c] of Object.entries(CAMPAIGNS)) for (let i = 0; i < c.stages.length; i++) campaignMeta.set('camp_' + cid + '_' + i, { once: true, w: 0, text: c.stages[i].text, campaign: cid, stage: i });

const fired = []; /* {id,country,seed,age,y,m} */
let lives = 0, events = 0, dead = 0;
for (const country of COUNTRIES) {
  for (let n = 0; n < LIVES; n++) {
    const s = createLife({ country, seed: 'repeat-' + country + '-' + n, birthYear: 1040 + (n * 13) % 45 });
    lives++;
    const policy = n % 5;
    let guard = 0;
    while (s.alive && guard++ < 12000) {
      const r = tick(s);
      if (r.kind !== 'event') continue;
      fired.push({ id: r.ev.id, country, seed: s.seed, age: s.age, y: s.year, m: s.month });
      events++;
      const list = resolveChoices(r.ev, s);
      if (!list.length) { s.pending = null; continue; }
      const valid = list.filter(c => !c.req || c.req(s));
      if (!valid.length) { s.pending = null; continue; }
      let idx = 0;
      if (policy === 0) idx = Math.floor(s.rng() * valid.length);
      else if (policy === 1) idx = 0;
      else if (policy === 2) idx = valid.length - 1;
      else if (policy === 3) idx = Math.floor(valid.length / 2);
      else idx = valid.findIndex(c => /留下|继续|接|去|跟着/.test(c.t)); if (idx < 0) idx = 0;
      choose(s, list.indexOf(valid[idx]), list);
    }
    if (!s.alive) dead++;
  }
}

const byId = new Map();
for (const f of fired) {
  let rec = byId.get(f.id);
  if (!rec) {
    const m = meta.get(f.id) || campaignMeta.get(f.id) || { once: false, w: 0, text: '' };
    rec = { id: f.id, once: !!m.once, w: m.w || 0, text: m.text || '', total: 0, lives: new Set(), maxLife: 0, maxWindow: 0, windowAt: '', examples: [] };
    byId.set(f.id, rec);
  }
  rec.total++; rec.lives.add(f.seed);
  if (rec.examples.length < 3) rec.examples.push(f.age + '岁 ' + f.y + '.' + f.m);
}
/* 每个角色的重复次数 / 36 个月窗口 */
const perLife = new Map();
for (const f of fired) {
  const key = f.id + '|' + f.seed;
  const rec = byId.get(f.id);
  const c = (perLife.get(key) || 0) + 1; perLife.set(key, c);
  if (c > rec.maxLife) rec.maxLife = c;
}
for (const rec of byId.values()) {
  const dates = fired.filter(x => x.id === rec.id).map(x => ({ seed: x.seed, t: x.y * 12 + x.m }));
  let best = 0, at = '';
  for (const a of dates) {
    let c = 0;
    for (const b of dates) if (b.seed === a.seed && Math.abs(b.t - a.t) <= 35) c++;
    if (c > best) { best = c; at = a.t; }
  }
  rec.maxWindow = best;
  if (at) rec.windowAt = Math.floor(at / 12) + '.' + ((at % 12) || 12);
}
const all = [...byId.values()];
const onceBreach = all.filter(r => r.once && r.maxLife > 1);
const suspicious = all.filter(r => !r.once && r.maxWindow >= 2);
const highFreq = all.filter(r => !r.once && r.maxLife >= 4);
const top = [...all].sort((a, b) => b.maxLife - a.maxLife || b.maxWindow - a.maxWindow || b.total - a.total);
const topTotal = [...all].sort((a, b) => b.total - a.total);
const line = (r) => `| \`${r.id}\` | ${r.once ? 'once' : 'repeat'} | ${r.total} | ${r.lives.size} | ${r.maxLife} | ${r.maxWindow} | ${r.examples.join('；')} |`;
const lines = [];
lines.push('# 全事件重复统计', '');
lines.push(`- 国家：${COUNTRIES.join('、')}`);
lines.push(`- 每国人生：${LIVES}，总计 ${lives} 条；死亡 ${dead} 条`);
lines.push(`- 事件触发：${events} 次；不同事件：${all.length}`);
lines.push(`- 判定：once 重复 ${onceBreach.length} 个；重复可疑 ${suspicious.length} 个`);
lines.push('');
lines.push('## 重复次数最高的 50 个事件', '');
lines.push('| 事件 | 类型 | 总次数 | 角色数 | 单角色最高 | 36月内最高 | 示例 |');
lines.push('|---|---:|---:|---:|---:|---:|---|');
for (const r of top.slice(0, 50)) lines.push(line(r));
lines.push('');
lines.push('## 总触发次数最高的 30 个事件', '');
lines.push('| 事件 | 类型 | 总次数 | 角色数 | 单角色最高 | 36月内最高 | 示例 |');
lines.push('|---|---:|---:|---:|---:|---:|---|');
for (const r of topTotal.slice(0, 30)) lines.push(line(r));
lines.push('');
lines.push('## 可疑清单', '');
lines.push('### once 事件重复（硬错误）', '');
lines.push(onceBreach.length ? onceBreach.map(r => '- ' + r.id + '：单角色最高 ' + r.maxLife + '，示例 ' + r.examples.join('；')).join('\n') : '（无）');
lines.push('');
lines.push('### 36 个月内重复 >=2（短间隔可疑）', '');
lines.push(suspicious.length ? suspicious.map(r => '- ' + r.id + '：单角色最高 ' + r.maxLife + '，36月内最高 ' + r.maxWindow + '，示例 ' + r.examples.join('；')).join('\n') : '（无）');
lines.push('', '### 单角色 >=4 但间隔较长（设计上可能可接受，人工确认）', '');
lines.push(highFreq.length ? highFreq.map(r => '- ' + r.id + '：单角色最高 ' + r.maxLife + '，36月内最高 ' + r.maxWindow + '，示例 ' + r.examples.join('；')).join('\n') : '（无）');
writeFileSync('docs/event-repeat-report.md', lines.join('\n'), 'utf8');
writeFileSync('docs/event-repeat-report.json', JSON.stringify({ config: { lives: LIVES, countries: COUNTRIES }, stats: { lives, dead, events, unique: all.length }, onceBreach, suspicious, highFreq, top: top.slice(0, 100) }, null, 2));
console.log(JSON.stringify({ lives, dead, events, unique: all.length, onceBreach: onceBreach.length, suspicious: suspicious.length, highFreq: highFreq.length, report: 'docs/event-repeat-report.md' }, null, 2));
if (onceBreach.length > 0) process.exit(1);
if (STRICT && suspicious.length > 0) process.exit(1);
