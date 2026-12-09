/* 工头并入工人：不再有独立职业，转型只升工人并记 flag。 */
import { CAREERS } from '../dist/data/career/careers.js';
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const problems=[];
if(CAREERS['工头'])problems.push('仍存在独立工头职业');
const e=EVENTS.find(x=>x.id==='switch_foreman');
if(!e)problems.push('缺少 switch_foreman');
else{
  const s=createLife({country:'乌萨斯',seed:'foreman-merge',birthYear:1070});
  s.year=1101;s.month=6;s.age=31;s.place='圣骏堡';s.career='工人';s.careerTier=0;
  if(!e.cond(s))problems.push('工人无法触发带班事件');
  const list=resolveChoices(e,s);
  if(!list.length)problems.push('带班事件没有可选项');
  else{
    s.pending=e;
    const before=s.career;
    const idx=list.findIndex(x=>x.t.includes('按上头'));
    const r=choose(s,idx<0?0:idx,list);
    if(s.career!=='工人')problems.push('带班后职业不是工人：'+s.career);
    if(!s.has('foreman'))problems.push('带班后没有 foreman flag');
    if(r&&r.dead)problems.push('带班选择不应直接死亡');
  }
}
if(problems.length){console.log('✗ 工头合并回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 工头并入工人通过');
