/* canEnterCareer Phase 1：只验证判定，不接入口。 */
import { createLife } from '../dist/engine/index.js';
import { canEnterCareer } from '../dist/data/career/careerEligibility.js';

const problems = [];
function st(country, career, place, stats = {}, estate = '平民') {
  const s = createLife({ country, seed: 'elig-' + country + career + place, birthYear: 1080 });
  s.career = career; s.place = place; s.estate = estate; s.year = 1100; s.age = 20;
  s.stats = { ...s.stats, ...stats };
  return s;
}
let s = st('乌萨斯', '', '圣骏堡', { vit: 60, know: 60, wealth: 10, fame: 10 });
if (!canEnterCareer(s, '工人').ok) problems.push('U 圣骏堡工人应可入');
if (canEnterCareer(s, '农人').ok) problems.push('U 圣骏堡农人地点不应通过');
s = st('乌萨斯', '', '圣骏堡', { know: 0 });
if (canEnterCareer(s, '学者').ok) problems.push('know 0 仍可入学者');
s = st('乌萨斯', '', '圣骏堡', { know: 60 });
if (!canEnterCareer(s, '学者').ok) problems.push('know 60 不可入学者');
s = st('乌萨斯', '', '圣骏堡', { wealth: 10 });
if (canEnterCareer(s, '商人').ok) problems.push('平民可入贵族限定商人');
s = st('乌萨斯', '', '圣骏堡', { wealth: 10 }, '贵族');
if (!canEnterCareer(s, '商人').ok) problems.push('贵族商人不可入');
s = st('乌萨斯', '', '圣骏堡', { vit: 60 });
s.infected = true;
if (canEnterCareer(s, '军人').ok) problems.push('U 感染者可入军人');
s = st('乌萨斯', '', '圣骏堡', { vit: 60 });
s.flag('deserter');
if (canEnterCareer(s, '军人').ok) problems.push('逃兵可入军人');
s = st('乌萨斯', '', '圣骏堡', {});
if (canEnterCareer(s, '整合运动').ok) problems.push('普通入口可入特殊职业');
s = st('乌萨斯', '', '圣骏堡', {});
if (canEnterCareer(s, '学生').ok) problems.push('普通入口可入 rare 学生');
if (!canEnterCareer(s, '学生', { explicit: true }).ok) problems.push('显式入口不能入学生');
if (problems.length) { console.log('✗ canEnterCareer'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ canEnterCareer Phase 1 通过');
