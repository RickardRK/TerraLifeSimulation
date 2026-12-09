/* 旁听生歧义与扎莫列斯时间窗回归。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const problems=[];
const e=EVENTS.find(x=>x.id==='no_career_fallback');
if(!e)problems.push('缺少 no_career_fallback');
else {
  let found=null;
  for(let i=0;i<120&&!found;i++){
    const s=createLife({country:'乌萨斯',seed:'student-fallback-'+i,birthYear:1079});
    s.year=1101;s.month=6;s.age=22;s.place='圣骏堡';s.career='';s.stats.know=60;
    const list=resolveChoices(e,s);
    const idx=list.findIndex(c=>c.t==='去旁听生');
    if(idx>=0)found={s,list,idx};
  }
  if(!found)problems.push('没有生成“去旁听生”选项');
  else {
    found.s.pending=e;
    choose(found.s,found.idx,found.list);
    if(found.s.career!=='学生')problems.push('旁听生没有进入学生职业：'+found.s.career);
  }
}
const z=EVENTS.find(x=>x.id==='ursus_zamos');
if(!z)problems.push('缺少 ursus_zamos');
else {
  const s=createLife({country:'乌萨斯',seed:'zamos-window',birthYear:1080});
  s.year=1102;s.month=8;s.age=22;s.place='乡下';s.career='流民';s.infected=true;
  if(z.cond(s))problems.push('1102 年 8 月仍能触发扎莫列斯');
  s.month=1;
  if(!z.cond(s))problems.push('1102 年 1 月无法触发扎莫列斯');
}
if(problems.length){console.log('✗ 旁听生/扎莫列斯回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 旁听生归入学生 / 扎莫列斯仅 1102 年初');
