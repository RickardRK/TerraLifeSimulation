/* 覆盖审计里的身份/状态修复回归。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const byId=new Map(EVENTS.map(e=>[e.id,e]));
const problems=[];
function event(id){const e=byId.get(id);if(!e)throw new Error('missing '+id);return e;}

/* 内卫不能走普通军人「脱下军装」 */
{
 const s=createLife({country:'乌萨斯',seed:'cover-guard',birthYear:1077});
 s.year=1102;s.month=2;s.age=25;s.place='圣骏堡';s.career='内卫';
 const e=event('ursus_capital_falls');const list=resolveChoices(e,s);
 if(list.some(c=>c.t.includes('脱下军装')))problems.push('内卫仍能看到普通脱军装');
 const s2=createLife({country:'乌萨斯',seed:'cover-soldier',birthYear:1077});
 s2.year=1102;s2.month=2;s2.age=25;s2.place='圣骏堡';s2.career='军人';
 if(!resolveChoices(e,s2).some(c=>c.t.includes('脱下军装')))problems.push('普通军人失去脱军装选项');
}
/* 退役 flag 不再触发无业兜底 */
{
 const s=createLife({country:'维多利亚',seed:'cover-retired',birthYear:1065});
 s.age=45;s.year=1110;s.career='';s.flag('retired');
 if(event('no_career_fallback').cond(s))problems.push('退役后仍触发无业兜底');
}
/* 跟着城市走不改国籍 */
{
 const s=createLife({country:'乌萨斯',seed:'cover-freeholder',birthYear:1070});
 s.year=1102;s.month=6;s.age=32;s.place='乡下';s.career='农人';
 const e=event('ursus_freeholder');const list=resolveChoices(e,s);const i=list.findIndex(c=>c.t.includes('跟着城市走'));
 if(i<0)problems.push('缺少跟着城市走');
 else{s.pending=e;choose(s,i,list);if(s.country!=='乌萨斯')problems.push('跟着城市走被改成外国：'+s.country);if(s.place!=='某座移动城市')problems.push('跟着城市走地点错误：'+s.place);}
}
/* 烧地契后不再算贵族 */
{
 const s=createLife({country:'乌萨斯',seed:'cover-noble',birthYear:1072});
 s.year=1102;s.month=5;s.age=30;s.place='圣骏堡';s.career='文官';s.estate='贵族';
 const e=event('ursus_purge_noble');const list=resolveChoices(e,s);const i=list.findIndex(c=>c.t.includes('烧掉地契'));
 if(i<0)problems.push('缺少烧地契');
 else{s.pending=e;choose(s,i,list);if(s.estate!=='平民')problems.push('烧地契后阶层仍是：'+s.estate);}
}
/* 军人在役时不应触发平民隔离/格拉斯哥帮事件。 */
{
 const q=event('victoria_quarantine');const s=createLife({country:'维多利亚',seed:'mil-quarantine',birthYear:1070});
 s.year=1090;s.month=6;s.age=20;s.place='伦蒂尼姆';s.career='军人';s.infected=true;
 if(q.cond(s))problems.push('军人仍触发 victoria_quarantine');
 const g=event('vic_glasgow_join');const s2=createLife({country:'维多利亚',seed:'mil-glasgow',birthYear:1070});
 s2.year=1098;s2.month=6;s2.age=28;s2.place='伦蒂尼姆';s2.career='军人';
 if(g.cond(s2))problems.push('军人仍触发 vic_glasgow_join');
}
if(problems.length){console.log('✗ 覆盖审计修复回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 覆盖审计修复回归通过：内卫选项/退役兜底/随城迁徙/烧地契');
