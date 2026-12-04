/* exile 不再静默跨国；军人隔离排除；维多利亚军人 21 岁番号兜底。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, tick } from '../dist/engine/index.js';
const problems=[];
for(let i=0;i<80;i++){const s=createLife({country:i%2?'维多利亚':'乌萨斯',seed:'exile-local-'+i,birthYear:1080});const before=s.country;s.exile();if(s.country!==before)problems.push('exile 静默改国籍：'+before+' -> '+s.country);}
const q=EVENTS.find(e=>e.id==='quarantine');
if(q){const s=createLife({country:'维多利亚',seed:'quarantine-soldier',birthYear:1070});s.year=1090;s.month=6;s.age=20;s.infected=true;s.career='军人';if(q.cond(s))problems.push('军人仍触发 generic quarantine');}
const v=createLife({country:'维多利亚',seed:'vic-army-fallback',birthYear:1070});v.year=1092;v.month=12;v.age=22;v.place='伦蒂尼姆';v.career='军人';v.army='';
tick(v);if(v.army!=='城防军')problems.push('维多利亚军人 21 岁仍无番号：'+(v.army||'无'));
if(problems.length){console.log('✗ 迁移/征兵修复回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 迁移/征兵修复回归通过：exile 本地化 / 军人隔离 / 维多利亚番号兜底');
