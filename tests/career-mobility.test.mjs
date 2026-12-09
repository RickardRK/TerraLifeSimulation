/* 跨国职业流动性底表（Phase A）。 */
import { CAREERS } from '../dist/data/career/careers.js';
import { CAREER_MOBILITY, mobilityOf } from '../dist/data/career/careerMobility.js';

const problems = [];
for (const id of Object.keys(CAREERS)) {
  if (!CAREER_MOBILITY[id]) problems.push('缺少流动性定义：' + id);
}
if (CAREER_MOBILITY['教师']) problems.push('教师幽灵职业仍在流动性表');
if (mobilityOf('学者').transferAtTier !== 3) problems.push('学者应 T3 可转移');
if (mobilityOf('商人').transferAtTier !== 3) problems.push('商人应 T3 可转移');
if (mobilityOf('文官').transferAtTier) problems.push('文官不应合法转移');
if (mobilityOf('议员').transferAtTier) problems.push('议员不应合法转移');
if (!mobilityOf('军人').assignment || !mobilityOf('骑士').assignment) problems.push('军人/骑士应可外派');
if (!mobilityOf('军人').travel || !mobilityOf('骑士').travel) problems.push('军人/骑士应可 travel');
if (mobilityOf('整合运动').kind !== 'special') problems.push('整合运动应为 special');
if (mobilityOf('学生').kind !== 'study') problems.push('学生应为 study');
if (problems.length) { console.log('✗ 跨国流动性底表'); for (const p of problems) console.log(' · ' + p); process.exit(1); }
console.log('✓ 跨国流动性底表通过：' + Object.keys(CAREER_MOBILITY).length + ' 个职业');
