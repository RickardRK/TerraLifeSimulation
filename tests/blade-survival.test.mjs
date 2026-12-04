/* 内卫转化失败但被抢救回来时，必须仍然成为内卫，不能留在军人后立刻退休。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const e=EVENTS.find(x=>x.id==='blade_trial');
const s=createLife({country:'乌萨斯',seed:'blade-survive',birthYear:1062});
s.year=1102;s.month=10;s.age=40;s.place='圣骏堡';s.career='军人';s.army='第七集团军';
s.flag('blade_candidate');s.stats.vit=100;s.stats.will=100;
const seq=[0,0.1];let n=0;s.rng=()=>seq[n++]??0.5;
const list=resolveChoices(e,s);const i=list.findIndex(c=>c.t.includes('自己走上去'));
const problems=[];
if(i<0)problems.push('缺少自己走上去');
else {s.pending=e;choose(s,i,list);if(!s.alive)problems.push('样本应在死亡检定中被救回');else if(s.career!=='内卫')problems.push('救回后仍不是内卫：'+s.career);}
if(problems.length){console.log('✗ 内卫转化回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 内卫转化回归通过：死亡检定救回后仍成为内卫');
