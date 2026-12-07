/* 职业叙事链审计：确认每个职业的入口/主线/余波/终局事件都存在且没有重复归属。 */
import { EVENTS } from '../dist/data/events/index.js';
import { KJ_CAREER_CHAINS } from '../dist/data/packs/kjerag/events/careers/index.js';

const byId = new Map(EVENTS.map(e => [e.id, e]));
const owner = new Map();
const problems = [];
for (const [career, chain] of Object.entries(KJ_CAREER_CHAINS)) {
  const phases = ['entry', 'main', 'aftermath', 'final', 'late'];
  for (const phase of phases) {
    for (const id of chain[phase] || []) {
      if (!byId.has(id)) problems.push(career + '/' + phase + ' 事件不存在：' + id);
      if (owner.has(id)) problems.push('事件重复归属：' + id + ' ← ' + owner.get(id) + ' / ' + career);
      else owner.set(id, career + '/' + phase);
    }
  }
  if (!(chain.entry || []).length) problems.push(career + ' 没有 entry');
  if (!(chain.main || []).length) problems.push(career + ' 没有 main');
  if (!(chain.aftermath || []).length) problems.push(career + ' 没有 aftermath');
  if (!(chain.final || []).length) problems.push(career + ' 没有 final');
}
if (problems.length) {
  console.log('✗ 职业叙事链审计');
  for (const p of problems.slice(0, 40)) console.log(' · ' + p);
  process.exit(1);
}
console.log('✓ 职业叙事链审计通过：' + Object.keys(KJ_CAREER_CHAINS).length + ' 个职业');
