/* A1/A2/A3：稳定文本、eventUses、内卫服役里程碑。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';
import { stablePick } from '../dist/util.js';
const problems=[];
const patrol=EVENTS.find(e=>e.id==='blade_patrol');
const tenure=EVENTS.find(e=>e.id==='blade_tenure');
if(!patrol||!tenure)problems.push('缺少内卫日常/服役事件');
else{
  const a=stablePick(['甲','乙','丙','丁'],'same-key');
  const b=stablePick(['甲','乙','丙','丁'],'same-key');
  if(a!==b)problems.push('stablePick 不稳定');
  const s=createLife({country:'乌萨斯',seed:'blade-daily',birthYear:1080});
  s.career='内卫';s.place='圣骏堡';s.year=1100;s.age=20;s.eventUses={};
  const t1=patrol.text(s);const t2=patrol.text(s);
  if(t1!==t2)problems.push('同 eventUses 文本不稳定');
  s.eventUses['blade_patrol']=1;
  const t3=patrol.text(s);
  if(!t3)problems.push('磨损文本为空');
  s.careerSince=1092;s.year=1100;s.age=28;
  if(!tenure.cond(s))problems.push('服役 8 年不触发 blade_tenure');
  s.year=1099;
  if(tenure.cond(s))problems.push('服役不足 8 年仍触发 blade_tenure');
}
if(problems.length){console.log('✗ 内卫日常');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 内卫日常通过：stablePick / eventUses / blade_tenure');
