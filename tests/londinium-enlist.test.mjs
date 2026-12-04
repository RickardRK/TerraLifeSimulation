/* 战争新闻里选“去当兵”必须把玩家带进城/战役。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const e=EVENTS.find(x=>x.id==='londinium_1098');
const s=createLife({country:'维多利亚',seed:'londinium-enlist',birthYear:1078});
s.year=1098;s.month=7;s.age=20;s.place='乡下';s.career='';
const list=resolveChoices(e,s);const i=list.findIndex(c=>c.t==='去当兵');const problems=[];
if(i<0)problems.push('缺少去当兵选项');else{s.pending=e;choose(s,i,list);if(s.place!=='伦蒂尼姆')problems.push('入伍后不在伦蒂尼姆：'+s.place);if(!s.campaign||s.campaign.id!=='londinium_joint')problems.push('入伍后没有进入伦蒂尼姆战役');}
if(problems.length){console.log('✗ 伦蒂尼姆入伍回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
const late=createLife({country:'维多利亚',seed:'londinium-late',birthYear:1078});late.year=1098;late.month=9;late.age=20;late.place='乡下';late.career='';const ll=resolveChoices(e,late);const li=ll.findIndex(c=>c.t==='去当兵');if(li<0)problems.push('9月缺少去当兵选项');else{late.pending=e;const ret=choose(late,li,ll);if(late.place!=='伦蒂尼姆')problems.push('9月入伍后不在伦蒂尼姆');if(late.campaign)problems.push('9月入伍不应启动已过去的londinium_joint');if(String(ret).includes('四个月'))problems.push('9月入伍仍写守了四个月');}
console.log('✓ 伦蒂尼姆入伍回归通过：7月入战役 / 9月补守城');
