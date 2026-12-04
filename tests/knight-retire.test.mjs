/* 退役/告别赛必须真的结束职业，而不是只加属性。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const e=EVENTS.find(x=>x.id==='kazimierz_retire');
const s=createLife({country:'卡西米尔',seed:'knight-retire',birthYear:1060});
s.year=1095;s.month=6;s.age=35;s.place='卡西米尔';s.career='';s.setCareer('骑士',1);
const list=resolveChoices(e,s);const problems=[];
const i=list.findIndex(c=>c.t.includes('直接退役'));if(i<0)problems.push('缺少直接退役');else{s.pending=e;choose(s,i,list);if(s.career)problems.push('退役后仍有职业：'+s.career);if(!s.has('retired'))problems.push('退役后没有 retired');}
if(problems.length){console.log('✗ 骑士退役回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 骑士退役回归通过：告别赛/直接退役真正结束职业');
