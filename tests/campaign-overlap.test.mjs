/* 同一月不能开两场战役；图林追随者不会被泽尔格勒新家园线抢走。 */
import { createLife } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';

const problems = [];
const s = createLife({ country: '乌萨斯', seed: 'campaign-overlap', birthYear: 1080 });
s.year = 1102; s.month = 1; s.age = 22; s.career = '图林追随者'; s.careerCountry = '乌萨斯'; s.place = '泽尔格勒';
s.startCampaign('tulin_camp');
const first = s.campaign && s.campaign.id;
s.startCampaign('zerograd_taint');
if (!s.campaign || s.campaign.id !== first) problems.push('同月第二场战役没有被拦下：' + (s.campaign && s.campaign.id));

const offer = EVENTS.find(e => e.id === 'zerograd_offer');
const call = EVENTS.find(e => e.id === 'ursus_1102_call');
const infected = { ...s, infected: true, career: '图林追随者' };
if (offer && offer.cond(infected)) problems.push('图林追随者仍会触发 zerograd_offer');
if (call && call.cond(infected)) problems.push('图林追随者仍会触发 ursus_1102_call');

if (problems.length) {
  console.log('✗ 战役重叠回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 战役重叠回归通过：同月战役只开一场 / 图林不被泽尔格勒线抢走');
