/* 战役启动不能把时间往回拨；晚到的入口不再启动战役。 */
import { createLife } from '../dist/engine/index.js';
const problems = [];
function mk(y,m){const s=createLife({country:'乌萨斯', seed:'campaign-guard', birthYear:1075});s.year=y;s.month=m;s.age=y-1075;s.place='圣骏堡';s.career='军人';return s;}
const late=mk(1102,12);
const before=late.year*12+late.month;
late.startCampaign('forward');
if (late.campaign) problems.push('1102.12 仍启动了 1102.3 的 forward');
if (late.year*12+late.month !== before) problems.push('晚到启动把时间回拨了');
const early=mk(1102,2);
early.startCampaign('forward');
if (!early.campaign) problems.push('1102.2 正常入口没有启动 forward');
if (early.year*12+early.month > 1102*12+3) problems.push('forward 启动后时间不合法');
if (problems.length) { console.log('✗ 战役时间守卫：'); for(const p of problems) console.log('  · '+p); process.exit(1); }
console.log('✓ 战役时间守卫通过：不回拨 / 晚到不启动');
