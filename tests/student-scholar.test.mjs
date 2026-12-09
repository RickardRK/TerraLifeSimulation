/* 学生 → 学者桥：有学院的国家，学生毕业可留校转学者。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
import { localCareer } from '../dist/data/career/careerTables.js';

const problems = [];
const e = EVENTS.find(x => x.id === 'scholar_graduation');
if (!e) problems.push('缺少 scholar_graduation');
else {
  for (const [country, place] of [['乌萨斯','圣骏堡'], ['维多利亚','伦蒂尼姆']]) {
    const s = createLife({ country, seed: 'student-scholar-' + country, birthYear: 1083 });
    s.career = '学生'; s.careerTier = 1; s.year = 1101; s.age = 18; s.place = place; s.stats.know = 55;
    s.lastCareerChangeYear = 1099;
    const list = resolveChoices(e, s);
    const idx = list.findIndex(c => c.t === '留校，继续读书');
    if (idx < 0) { problems.push(country + ' 学生看不到留校选项'); continue; }
    s.pending = e;
    choose(s, idx, list);
    if (s.career !== '学者') problems.push(country + ' 毕业未转学者：' + s.career);
    if (!localCareer(country, '学者')) problems.push(country + ' 学者缺本地职业表');
  }
}
if (problems.length) { console.log('✗ 学生→学者桥'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 学生→学者桥通过：乌萨斯/维多利亚毕业留校');
