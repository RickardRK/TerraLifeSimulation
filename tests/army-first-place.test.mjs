/* 第一集团军中部试爆事件是“被调去外围”，地点必须离开原驻地。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const e=EVENTS.find(x=>x.id==='ursus_army_first');
const s=createLife({country:'乌萨斯',seed:'army-first-place',birthYear:1082});
s.year=1102;s.month=2;s.age=20;s.place='乌卡边境';s.career='';s.setCareer('军人',0);
const list=resolveChoices(e,s);const i=list.findIndex(c=>c.t.includes('记住白光'));
const problems=[];
if(i<0)problems.push('缺少记住白光选项');else{s.pending=e;choose(s,i,list);if(s.place!=='乡下')problems.push('试爆后地点未迁到中部荒野：'+s.place);}
if(problems.length){console.log('✗ 第一集团军试爆地点回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 第一集团军试爆地点回归通过：被调去中部外围');
