/* 生成「设定核对包」：抽几段完整人生 + 时间线参考 + 给外部 AI 的提问模板。
   用法：node tools/make-review-packet.mjs [输出文件名] */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { createLife, tick, choose, resolveChoices } from '../dist/engine/index.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
import { COUNTRIES } from '../dist/data/core/countries.js';

const OUT = process.argv[2] || join(dirname(fileURLToPath(import.meta.url)), '..', 'review-packet.md');
const TARGETS = [
  ['乌萨斯', null], ['乌萨斯', '军人'], ['卡西米尔', null], ['拉特兰', null]
];

function runLife(country, wantCareer, seed) {
  const s = createLife({ country, seed });
  let g = 0;
  while (s.alive && g++ < 3000) {
    const r = tick(s);
    if (r.kind === 'event') {
      const ch = resolveChoices(r.ev, s);
      if (!ch.length) { s.pending = null; continue; }
      choose(s, Math.floor(s.rng() * ch.length), ch);
    } else if (!s.alive) break;
  }
  return s;
}

const blocks = [];
for (const [country, wantCareer] of TARGETS) {
  let s = null;
  for (let i = 0; i < 4000 && !s; i++) {
    const cand = runLife(country, wantCareer, 'pack' + country + wantCareer + i);
    if (cand.age >= 22 && (!wantCareer || cand.career === wantCareer)) s = cand;
  }
  if (!s) continue;
  const lines = s.log
    .filter(x => ['birth', 'event', 'choice', 'milestone', 'world'].includes(x.kind))
    .map(x => {
      const tag = x.kind === 'choice' ? '▸ ' : x.kind === 'world' ? '（世界）' : '';
      return `[${x.year}年${x.month || 1}月｜${x.age}岁] ${tag}${x.text}`;
    }).slice(0, 110);
  blocks.push(`### ${country}${wantCareer ? '·' + wantCareer : ''}｜${s.name}｜${s.race.n}｜${s.birthYear}年生于${s.district}｜${s.estate}｜终职 ${s.careerName()}｜${s.year}年卒（${s.age}岁）\n\n` + lines.join('\n'));
}

const tl = TIMELINE.map(t => `- ${t.y}｜${t.t}`).join('\n');

const packet = `# 《泰拉一生》设定核对包

下面每一段是一条完整的人生轨迹，时间精确到月，含世界线与玩家选择。
请对照**明日方舟官方剧情 / PRTS 时间线 / 《大地巡旅》设定**，判断：

1. 事件发生的时间是否对（年份、先后顺序、组织成立前后）
2. 事件与身份是否对（职业、阶层、所在地、所属势力）
3. 制度与常识是否对（例如乌萨斯矿区用感染者做耗材、拉特兰的铳械、谢拉格的宗教结构）
4. 有没有「一年之内先后矛盾」的地方（先出现后发生的事）

输出格式：

\`\`\`
【年份｜角色所处的身份】问题类型：一句话说明 → 应该改成什么
\`\`\`

只列**确实有问题**的地方；没问题的段落不用评价。

---

## 参考：本作使用的世界线（1050–1103）

${tl}

---

## 待核对的人生

${blocks.join('\n\n---\n\n')}
`;

writeFileSync(OUT, packet, 'utf8');
console.log('已生成', OUT, '｜', packet.length, '字');
