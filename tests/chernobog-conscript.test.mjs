/* 切尔诺伯格征召必须把玩家带到旧城并进入战役，而不是只改职业。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const e=EVENTS.find(x=>x.id==='chernobog_1096');
const s=createLife({country:'乌萨斯',seed:'chernobog-conscript',birthYear:1082});
s.year=1096;s.month=12;s.age=14;s.place='乌卡边境';s.career='';
const list=resolveChoices(e,s);const i=list.findIndex(c=>c.t.includes('去报名'));
const problems=[];
if(i<0)problems.push('缺少报名选项');else{s.pending=e;choose(s,i,list);if(s.career!=='军人')problems.push('报名后不是军人：'+s.career);if(s.place!=='切尔诺伯格')problems.push('报名后地点不是切尔诺伯格：'+s.place);if(!s.campaign||s.campaign.id!=='chernobog')problems.push('报名后没有进入切尔诺伯格战役');}
if(problems.length){console.log('✗ 切尔诺伯格征召回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 切尔诺伯格征召回归通过：军人 / 旧城 / chernobog 战役');
