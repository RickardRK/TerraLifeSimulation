/* 乌萨斯/维多利亚迁移事件共用 makeMigrationEvent：随机国内目的地 + 跨国选项。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';
import { settlementForPlace } from '../dist/data/world/migrationEvent.js';
const problems=[];
for(const [id,country,place,abroad] of [['ursus_move','乌萨斯','圣骏堡','维多利亚'],['victoria_move','维多利亚','伦蒂尼姆','乌萨斯']]){
 const e=EVENTS.find(x=>x.id===id);
 if(!e){problems.push('缺少 '+id);continue;}
 const labels=new Set();let cross=null;
 for(let i=0;i<25;i++){
  const s=createLife({country,seed:'mig-'+id+'-'+i,birthYear:1070});s.age=20;s.place=place;
  const list=e.choices(s);if(!Array.isArray(list)){problems.push(id+' choices 不是数组');break;}
  for(const c of list)labels.add(c.t);if(list.some(c=>c.t.includes(abroad)))cross=list.find(c=>c.t.includes(abroad));
  const move=list.find(c=>c.t.startsWith('搬到'));if(move){const before=s.place;move.r(s);if(s.place===before)problems.push(id+' 搬家没有改地点');const want=settlementForPlace(country,s.place);if(s.settlement!==want)problems.push(id+' 搬家后 settlement 没更新：'+s.place+' '+s.settlement+' != '+want);if(s.district)problems.push(id+' 搬家后 district 没清空');}
 }
 if(![...labels].some(x=>x.startsWith('搬到')))problems.push(id+' 没有随机搬家选项');
 if(labels.size<4)problems.push(id+' 选项太少：'+[...labels].join(' / '));
 if(id==='victoria_move'){const y=createLife({country,seed:'mig-year-v',birthYear:1080});y.age=20;y.year=1100;y.place='伦蒂尼姆';const l=e.choices(y).map(c=>c.t).join('｜');if(/纳斯尔纱/.test(l))problems.push('维多利亚 1100 仍可搬到已独立塔拉城市：'+l);}
 if(id==='ursus_move'){const y=createLife({country,seed:'mig-year-u',birthYear:1080});y.age=20;y.year=1103;y.place='圣骏堡';const l=e.choices(y).map(c=>c.t).join('｜');if(/泽尔格勒/.test(l))problems.push('乌萨斯 1103 仍可搬到已废弃泽尔格勒：'+l);}
 if(!cross)problems.push(id+' 没有去'+abroad+'的选项');
 else{const s=createLife({country,seed:'mig-cross-'+id,birthYear:1070});s.age=20;s.place=place;cross.r(s);if(s.country!==abroad)problems.push(id+' 跨国后国家不是'+abroad);}
}
// 谢拉格：国内搬家 + 两条出国路线
{
 const e=EVENTS.find(x=>x.id==='kjerag_move');
 if(!e)problems.push('缺少 kjerag_move');
 else{
  const s=createLife({country:'谢拉格',seed:'mig-kjerag',birthYear:1070});s.age=20;s.place='图里卡姆';
  const list=e.choices(s);const labels=list.map(c=>c.t);
  if(!labels.some(x=>x.startsWith('搬到')))problems.push('kjerag_move 没有国内搬家');
  if(!labels.some(x=>x.includes('乌萨斯')))problems.push('kjerag_move 没有去乌萨斯');
  if(!labels.some(x=>x.includes('维多利亚')))problems.push('kjerag_move 没有去维多利亚');
  if(s.lastMoveYear)problems.push('初始 lastMoveYear 非零');
  if(e.cond(s)){} // 条件成立
  s.lastMoveYear=s.year;
  if(e.cond(s))problems.push('迁移冷却没有阻止同年再迁');
 }
}
// 跨国后 careerCountry 与冷却
{
 const e=EVENTS.find(x=>x.id==='victoria_move');
 const s=createLife({country:'维多利亚',seed:'mig-career',birthYear:1070});s.age=20;s.place='伦蒂尼姆';s.setCareer('工人',0);
 const cross=e.choices(s).find(c=>c.t.includes('乌萨斯'));cross.r(s);
 if(s.careerCountry!=='乌萨斯')problems.push('跨国后 careerCountry 没更新：'+s.careerCountry);
 if(!s.lastMoveYear)problems.push('跨国后没有记录迁移年份');
}
// 大叛乱战役改为 1074 爆发
{
 const {CAMPAIGNS}=await import('../dist/data/campaigns/index.js');
 if(CAMPAIGNS.rebellion.year!==1074)problems.push('rebellion 战役年份不是 1074：'+CAMPAIGNS.rebellion.year);
 const e=EVENTS.find(x=>x.id==='army_rebellion_1074');
 if(!e)problems.push('缺少 army_rebellion_1074');
 else{const s=createLife({country:'乌萨斯',seed:'rb-start',birthYear:1056});s.year=1074;s.month=12;s.age=18;s.career='军人';s.setCareer('军人',0);const c=(typeof e.choices==='function'?e.choices(s):e.choices).find(x=>x.t.includes('随军'));if(!c)problems.push('army_rebellion_1074 没有随军选项');else{c.r(s);if(!s.campaign||s.campaign.id!=='rebellion')problems.push('大叛乱事件没有启动 rebellion 战役');}}
}

if(problems.length){console.log('✗ 迁移事件回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 迁移事件回归通过：乌萨斯/维多利亚共用随机迁移');
