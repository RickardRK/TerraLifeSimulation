/* 战役阶段文字跳到十月时，日志标签不能仍停在开局七月。 */
import { createLife, tick } from '../dist/engine/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';

const problems = [];
const def = CAMPAIGNS.londinium_joint;
if (!def) problems.push('缺少 londinium_joint');
else {
  const idx = def.stages.findIndex(st => st.text.includes('十月，战争结束了'));
  if (idx < 0) problems.push('找不到十月战争结束阶段');
  else {
    const s = createLife({ country: '维多利亚', seed: 'stage-month', birthYear: 1068 });
    s.year = 1098; s.month = 7; s.age = 30; s.place = '伦蒂尼姆'; s.career = '商人';
    s.startCampaign('londinium_joint');
    s.campaign.stage = idx; s.campaign.day = 7;
    tick(s);
    const e = s.log.find(x => x.text.includes('十月，战争结束了'));
    if (!e) problems.push('没有写入十月阶段日志');
    else if (e.month !== 10) problems.push('十月阶段日志标签仍是 ' + e.month + ' 月');
  }
}
if (problems.length) {
  console.log('✗ 战役阶段时间回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 战役阶段时间回归通过：十月阶段日志标签为 10 月');
