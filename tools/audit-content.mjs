/* 内容审计：把“审稿人靠眼睛找”的类型固化成规则。
   只在语义上无法判定时才交给人/子代理；能用代码判定的，直接进 check。 */
import { readFileSync } from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { LOCAL_CAREERS } from '../dist/data/career/careerTables.js';
import { ARMIES } from '../dist/data/core/armies.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
import { createLife, tick, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
const bad = (m) => problems.push(m);
const textOf = (e) => typeof e.text === 'function' ? e.text.toString() : String(e.text || '');
const stageName = (country, career) => LOCAL_CAREERS[country]?.find(x => x.id === career)?.stages || [];

/* 1. 事件 id 唯一 */
const ids = new Set();
for (const e of EVENTS) { if (ids.has(e.id)) bad('事件 id 重复：' + e.id); ids.add(e.id); }

/* 2. 军制/官制/职级：用固定事实锁住 */
if (ARMIES.some(a => a.id.includes('第九兵团'))) bad('乌萨斯出现语料无据的第九兵团');
const uMil = stageName('乌萨斯', '军人');
if (uMil.some(x => /少校|上校/.test(x))) bad('乌萨斯军人职级仍从士官跳校官：' + uMil.join('→'));
const vMil = stageName('维多利亚', '军人');
if (vMil.some(x => /上尉|上校/.test(x))) bad('维多利亚军人职级仍有尉/校跳级：' + vMil.join('→'));
const mp = stageName('维多利亚', '议员');
if (mp[1] === '秘书') bad('议员第二级仍是秘书，晋升倒挂：' + mp.join('→'));
if (!mp[0].includes('候补')) bad('议员第一级不是候补议员：' + mp.join('→'));

/* 3. 关键事件/事实 */
const mpEntry = EVENTS.find(e => e.id === 'vic_mp_entry');
if (!mpEntry) bad('缺少 vic_mp_entry');
else if (String(mpEntry.cond).includes('1097')) bad('vic_mp_entry 仍可在 1097 触发');
const pv = CAMPAIGNS.parliament_vote;
if (!pv || !pv.perspOf) bad('parliament_vote 没有自定义视角');
else if (pv.perspOf('议员') !== 'council') bad('议员在 parliament_vote 不是 council 视角');
if (!EVENTS.find(e => e.id === 'vic_wellington_tara_1098')) bad('缺少威灵顿出身的塔拉独立分支');
const silver = TIMELINE.find(x => x.t && x.t.includes('银灰家的夫妇'));
if (!silver || silver.y !== 1083) bad('银灰父母事故年份不是 1083');
const plagueSrc = readFileSync(new URL('../src/data/events/generic.ts', import.meta.url), 'utf8');
const plagueBlock = plagueSrc.slice(plagueSrc.indexOf("id:'plague'"), plagueSrc.indexOf("id:'gamble'"));
if (/expose\(/.test(plagueBlock)) bad('plague 仍调用 expose()，传染病与矿石病暴露混淆');
const migrationSrc = readFileSync(new URL('../src/data/world/migrationEvent.ts', import.meta.url), 'utf8');
if (!/留在原地[^\n]*lastMoveYear/.test(migrationSrc)) bad('迁移事件「留在原地」没有写 lastMoveYear，会重复触发');

/* 4. 明确禁用的现代词/错词（只列已经确认的硬错，不列风格词） */
const forbidden = ['交钱免役', '第九兵团'];
for (const e of EVENTS) {
  const src = textOf(e) + (Array.isArray(e.choices) ? e.choices.map(c => String(c.t) + String(c.r)).join('') : '');
  for (const w of forbidden) if (src.includes(w)) bad('事件 ' + e.id + ' 仍含禁用词：' + w);
}

/* 5. 重复触发压力测试：只锁已知的“同文本反复刷”事件 */
const WATCH = ['victoria_move', 'career_study', 'tag_military_levy', 'career_transfer'];
for (const country of ['乌萨斯', '维多利亚']) {
  for (let n = 0; n < 60; n++) {
    const s = createLife({ country, seed: 'repeat-' + country + '-' + n, birthYear: 1050 + (n % 25) });
    const count = new Map();
    let guard = 0;
    while (s.alive && guard++ < 8000) {
      const r = tick(s);
      if (r.kind !== 'event') continue;
      const list = resolveChoices(r.ev, s);
      if (!list.length) { s.pending = null; continue; }
      const valid = list.filter(c => !c.req || c.req(s));
      if (!valid.length) { s.pending = null; continue; }
      if (WATCH.includes(r.ev.id)) count.set(r.ev.id, (count.get(r.ev.id) || 0) + 1);
      choose(s, Math.floor(s.rng() * valid.length), valid);
    }
    for (const [id, c] of count) if (c > 4) bad('同一角色重复触发 ' + id + ' ' + c + ' 次');
  }
}

if (problems.length) {
  console.log('✗ 内容审计：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 内容审计通过：军制/议员/威灵顿/年份/暴露/重复触发');
