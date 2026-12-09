/* 《时间啊，向前！》新增整合运动/图林/集团军三类视角。 */
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { campaignPerspective, OPENERS } from '../dist/data/career/perspective.js';

const problems = [];
const c = CAMPAIGNS.forward;
if (!c) problems.push('缺少 forward 战役');
else {
  for (const [career, want] of [['整合运动','reunion'],['图林追随者','tulin'],['军人','army'],['学生','student'],['工人','labor']]) {
    const got = campaignPerspective(c, career);
    if (got !== want) problems.push(career + ' 视角应为 ' + want + '，实际 ' + got);
  }
  const nobleState = { estate: '贵族' };
  if (campaignPerspective(c, '商人', nobleState) !== 'noble') problems.push('贵族商人视角应为 noble，实际 ' + campaignPerspective(c, '商人', nobleState));
  for (const key of ['reunion','tulin','army','student','noble']) {
    if (!OPENERS.forward[key]) problems.push('forward 缺少 ' + key + ' 开场');
    for (let i = 0; i < c.stages.length; i++) {
      const list = c.stages[i].choicesBy && c.stages[i].choicesBy[key];
      if (!list || !list.length) problems.push('forward 第 ' + (i + 1) + ' 段缺少 ' + key + ' 选项');
    }
  }
}
  const all = JSON.stringify(c.stages.map(x => x.choicesBy || {}));
  if (all.includes('泽尔格勒')) problems.push('forward 阵营选项仍把图林队伍引向泽尔格勒');
  const noble = c.stages.flatMap(x => (x.choicesBy && x.choicesBy.noble) || []).map(x => x.t).join(' ');
  if (!noble.includes('特辖局') && !noble.includes('名单')) problems.push('贵族线没有特辖局/名单清算风险');


if (problems.length) {
  console.log('✗ 《时间啊，向前！》视角回归：');
  for (const p of problems) console.log('  · ' + p);
  process.exit(1);
}
console.log('✓ 《时间啊，向前！》视角回归通过：整合运动 / 图林 / 集团军 / 学生 / 贵族 × 6 段');
