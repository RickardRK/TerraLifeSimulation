/* 学生普通职业：择校 / 三年毕业 / 切尔诺伯格转学 / forward 前置。 */
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';

const problems = [];
for (const [country, id, place, option] of [
  ['乌萨斯', 'ursus_student_school', '圣骏堡', '去圣骏堡上学（学费 4）'],
  ['维多利亚', 'vic_student_school', '伦蒂尼姆', '去伦蒂尼姆上学（学费 3）'],
]) {
  const e = EVENTS.find(x => x.id === id);
  if (!e) { problems.push('缺少 ' + id); continue; }
  const s = createLife({ country, seed: 'school-' + country, birthYear: 1080 });
  s.age = 16; s.year = 1096; s.month = 4; s.stats.wealth = 10;
  const list = resolveChoices(e, s);
  const idx = list.findIndex(c => c.t === option);
  if (idx < 0) { problems.push(country + ' 看不到本国学校选项'); continue; }
  if (list.some(c => c.t.includes('去' + (country === '乌萨斯' ? '伦蒂尼姆' : '圣骏堡') + '上学'))) problems.push(country + ' 出现了外国学校');
  s.pending = e; choose(s, idx, list);
  if (s.career !== '学生') problems.push(country + ' 入学后不是学生：' + s.career);
  if (s.place !== place) problems.push(country + ' 入学后地点不对：' + s.place);
}
const grad = EVENTS.find(x => x.id === 'scholar_graduation');
const gs = createLife({ country: '乌萨斯', seed: 'grad-3y', birthYear: 1080 });
gs.career = '学生'; gs.careerSince = 1096; gs.year = 1098; gs.age = 18; gs.place = '圣骏堡'; gs.stats.know = 50;
if (grad.cond(gs)) problems.push('学生两年就能毕业');
gs.year = 1099;
if (!grad.cond(gs)) problems.push('学生三年不能毕业');
const tr = EVENTS.find(x => x.id === 'ursus_student_transfer');
const ts = createLife({ country: '乌萨斯', seed: 'transfer-test', birthYear: 1080 });
ts.career = '学生'; ts.careerSince = 1094; ts.year = 1097; ts.age = 17; ts.place = '新城'; ts.stats.know = 50; ts.flag('student_school_chernobog');
const tl = resolveChoices(tr, ts); ts.pending = tr; choose(ts, 0, tl);
if (ts.career !== '学生' || ts.place !== '圣骏堡') problems.push('切尔诺伯格转学失败');
const fw = CAMPAIGNS.forward;
const fs1 = createLife({ country: '乌萨斯', seed: 'forward-student', birthYear: 1080 });
fs1.career = '学生'; fs1.place = '圣骏堡';
if (fw.perspOf('学生', fs1) === 'student') problems.push('无运动经历的学生仍进 forward 学生视角');
fs1.flag('student_movement');
if (fw.perspOf('学生', fs1) !== 'student') problems.push('有运动经历的学生被挡在 forward 学生视角外');
if (problems.length) { console.log('✗ 学生普通职业/择校'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 学生普通职业通过：本国择校 / 三年毕业 / 转学 / forward 前置');
