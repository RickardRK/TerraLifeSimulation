/* C2 战后职业分选项 + 希尔达 1103 收束。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const problems=[];
const rebuild=EVENTS.find(e=>e.id==='vic_after_rebuild');
const hilda=EVENTS.find(e=>e.id==='hilda_end_1103');
if(!rebuild||!hilda)problems.push('缺少事件');
else{
  const s=createLife({country:'维多利亚',seed:'postwar-worker',birthYear:1074});
  s.career='工人';s.year=1099;s.month=12;s.age=25;s.place='伦蒂尼姆';
  const list=resolveChoices(rebuild,s);
  if(!list.some(c=>c.t.includes('回厂里')))problems.push('工人看不到回厂选项');
  const idx=list.findIndex(c=>c.t.includes('回厂里'));s.pending=rebuild;choose(s,idx,list);
  if(!s.has('vic_postwar_worker'))problems.push('战后工人 flag 未设置');
  const h=createLife({country:'乌萨斯',seed:'hilda-1103',birthYear:1070});
  h.career='希尔达追随者';h.year=1103;h.age=33;h.place='乡下';
  if(!hilda.cond(h))problems.push('1103 希尔达收束不可触发');
}
if(problems.length){console.log('✗ C2/希尔达');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ C2 战后职业选项 / 希尔达 1103 通过');
