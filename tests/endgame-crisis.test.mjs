/* 终局危机：乌萨斯清算、维多利亚战后复仇、学者被处理。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices } from '../dist/engine/index.js';

const problems = [];
const E = id => EVENTS.find(e => e.id === id);
function mk(country, year, month, career, estate='平民', age=30) {
  const s = createLife({ country, seed: 'crisis-' + career + '-' + year, birthYear: year - age });
  s.country = country; s.birthCountry = country;
  s.year = year; s.month = month; s.age = age;
  s.career = career; s.careerCountry = country; s.careerTier = 1;
  s.estate = estate; s.place = country === '乌萨斯' ? '圣骏堡' : '伦蒂尼姆';
  s.stats.wealth = 8; s.stats.fame = 8;
  return s;
}
function check(id, s) {
  const e = E(id);
  if (!e) { problems.push('缺少 ' + id); return; }
  if (!e.cond(s)) { problems.push(id + ' 条件不满足'); return; }
  if (!resolveChoices(e, s).length) problems.push(id + ' 没有选项');
}

check('ursus_purge_merchant', mk('乌萨斯',1102,5,'商人'));
check('ursus_purge_noble', mk('乌萨斯',1102,5,'流民','贵族'));
check('ursus_purge_official', mk('乌萨斯',1102,5,'文官'));
check('vic_noble_purge', mk('维多利亚',1098,12,'流民','贵族'));
check('vic_revenge_list', mk('维多利亚',1099,12,'商人'));
check('scholar_forbidden', mk('乌萨斯',1098,6,'学者'));

const nobleInUrsus = E('ursus_purge_noble');
if (nobleInUrsus && nobleInUrsus.cond(mk('乌萨斯',1102,5,'流民','平民'))) problems.push('平民触发贵族清算');
const scholarMerchant = E('scholar_forbidden');
if (scholarMerchant && scholarMerchant.cond(mk('乌萨斯',1098,6,'商人'))) problems.push('商人触发学者禁档');

if (problems.length) {
  console.log('✗ 终局危机回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 终局危机回归通过：乌萨斯商人/贵族/旧官、维多利亚贵族/复仇名单、学者禁档');
