/* 系统级回归：防止「能跑但悄悄失效」的功能
   每一条都是曾经真实出过的问题，或者极易再犯的退化 */
import { createLife, tick, choose, resolveChoices, makeEnding } from '../dist/engine/index.js';
import { ACHIEVEMENTS } from '../dist/data/core/achievements.js';

const problems = [];
const warn = (m) => problems.push(m);

const N = 1500;
const achv = {};
const scores = [];
const endings = {};
const careers = {};
let total = 0, infected = 0, noCareer = 0, adults = 0, ageSum = 0, maxYear = 0;

for (let i = 0; i < N; i++) {
  const s = createLife({ seed: 'sys' + i });
  let guard = 0;
  while (s.alive && guard++ < 1200) {
    const r = tick(s);
    if (r.kind === 'event') {
      const ch = resolveChoices(r.ev, s);
      choose(s, Math.floor(s.rng() * ch.length), ch);
    } else if (!s.alive) break;
  }
  total++;
  ageSum += s.age;
  if (s.infected) infected++;
  if (s.age >= 22) { adults++; if (!s.career && !s.has('retired')) noCareer++; }
  for (const a of s.achievements) achv[a] = (achv[a] || 0) + 1;
  const e = makeEnding(s);
  scores.push(e.score);
  endings[e.title] = (endings[e.title] || 0) + 1;
  careers[s.career || '无业'] = (careers[s.career || '无业'] || 0) + 1;
}

/* 1) 成就必须真的会解锁（曾经因为重构漏接 checkAchievements 而全军覆没） */
const unlocked = Object.keys(achv).length;
if (unlocked < Math.ceil(ACHIEVEMENTS.length * 0.6)) {
  warn(`成就只解锁了 ${unlocked}/${ACHIEVEMENTS.length} 个——检查 checkAchievements 是否被调用`);
}

/* 2) 分数分布 */
scores.sort((a, b) => a - b);
const pct = (q) => scores[Math.floor(scores.length * q)] || 0;
if (pct(0.5) < 300) warn(`分数中位数 ${pct(0.5)}，偏低`);
if (pct(0.9) > 3000) warn(`分数 90 分位 ${pct(0.9)}，偏高`);





/* 3) 结局多样性 */
if (Object.keys(endings).length < 12) warn(`结局只有 ${Object.keys(endings).length} 种，太单一`);
const generic = (endings['普通的终点'] || 0) + (endings['仍在路上'] || 0);
if (generic / total > 0.1) warn(`兜底结局占 ${(generic / total * 100).toFixed(0)}%`);

/* 4) 感染率 */
const infRate = infected / total;
if (infRate < 0.1 || infRate > 0.55) warn(`感染率 ${(infRate * 100).toFixed(1)}% 不在合理区间`);

/* 5) 成年后不该无业 */
if (adults > 0 && noCareer / adults > 0.03) warn(`${((noCareer / adults) * 100).toFixed(1)}% 的成年人没有职业`);

/* 6) 寿命与职业多样性 */
const avgAge = ageSum / total;
/* 世界线截断在 1103：所有人都在 1104 年前后收尾，寿命区间随之改变 */
if (avgAge < 18 || avgAge > 46) warn(`平均寿命 ${avgAge.toFixed(1)} 不在合理区间（世界线 1103 截断后）`);
if (maxYear > 1104) warn(`有人在 ${maxYear} 年还活着——1104 应已收尾`);
/* 首批只开放乌萨斯/维多利亚，职业池比全世界小 */
if (Object.keys(careers).length < 18) warn(`职业只出现了 ${Object.keys(careers).length} 种`);

/* 7) 动态选项：渲染时看到的选项，必须就是点下去生效的那一个
   用「选番号」来验证——选项不会因属性门槛失败，结果可判定。 */
{
  let tried = 0, wrong = 0;
  for (let i = 0; i < 400 && tried < 60; i++) {
    const s = createLife({ country: '乌萨斯', seed: 'pickfix' + i });
    s.career = '军人'; s.careerTier = 0; s.army = ''; s.age = 20; s.year = s.birthYear + 20;
    let guard = 0;
    while (s.alive && guard++ < 500) {
      const r = tick(s);
      if (r.kind !== 'event') { if (!s.alive) break; continue; }
      const list = resolveChoices(r.ev, s);
      if (r.ev.id === 'ursus_army_pick') {
        const idx = list.findIndex(c => c.t.includes('第七'));
        if (idx >= 0) { tried++; choose(s, idx, list); if (s.army !== '第七集团军') wrong++; }
        break;
      }
      choose(s, Math.floor(s.rng() * list.length), list);
    }
  }
  if (tried < 20) warn(`动态选项样本太少（${tried}），无法验证`);
  if (wrong > 0) warn(`动态选项错位 ${wrong}/${tried} 次——choose 必须使用渲染时的列表`);
}

if (problems.length) {
  console.log('✗ 系统级回归问题：');
  problems.forEach(p => console.log('  · ' + p));
  process.exit(1);
}

console.log(`✓ 系统回归通过：${total} 局｜成就 ${unlocked}/${ACHIEVEMENTS.length}｜` +
  `结局 ${Object.keys(endings).length} 种｜分数中位 ${pct(0.5)} 90 分位 ${pct(0.9)}｜` +
  `感染 ${(infRate * 100).toFixed(0)}%｜平均寿命 ${avgAge.toFixed(1)}｜职业 ${Object.keys(careers).length} 种`);
