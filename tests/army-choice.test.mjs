/* 军人番号必须由玩家选择，不能自动分配第七集团军/城防军。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
const byId=new Map(EVENTS.map(e=>[e.id,e]));
const problems=[];
const u=createLife({country:'乌萨斯',seed:'army-choice-u',birthYear:1080});
u.year=1100;u.month=5;u.age=20;u.place='圣骏堡';u.career='';u.setCareer('军人',0);
if(u.army)problems.push('乌萨斯军人自动挂了番号：'+u.army);
const upick=byId.get('ursus_army_pick');
if(!upick||!upick.cond(u))problems.push('乌萨斯择番事件没有接上');
else {const list=resolveChoices(upick,u);const i=list.findIndex(c=>c.t.startsWith('随便')||c.t.startsWith('申请'));if(i<0)problems.push('择番事件没有可选项');else{u.pending=upick;choose(u,i,list);if(!u.army)problems.push('选择后仍无番号');}}
const v=createLife({country:'维多利亚',seed:'army-choice-v',birthYear:1070});
v.year=1098;v.month=5;v.age=28;v.place='伦蒂尼姆';v.career='';v.setCareer('军人',0);
if(v.army)problems.push('维多利亚军人自动挂了番号：'+v.army);
const vpick=byId.get('vic_duke_choice');
if(!vpick||!vpick.cond(v))problems.push('维多利亚择番事件没有接上');
else {const list=resolveChoices(vpick,v);const i=list.findIndex(c=>c.t.includes('城防军'));if(i<0)problems.push('维多利亚择番缺少城防军');else{v.pending=vpick;choose(v,i,list);if(v.army!=='城防军')problems.push('维多利亚择番未生效');}}
/* 1074 年征召入伍的维多利亚军人，18 岁后应能立即选番号，而不是等到 1095。 */
{
 const early=createLife({country:'维多利亚',seed:'army-choice-early',birthYear:1056});
 early.year=1074;early.month=9;early.age=18;early.place='伦蒂尼姆';early.career='';early.setCareer('军人',0);
 if(!vpick.cond(early))problems.push('早期维多利亚军人无法选番号');
}
if(problems.length){console.log('✗ 军人番号选择回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 军人番号选择回归通过：不自动分配，乌萨斯/维多利亚都能玩家选番号');
