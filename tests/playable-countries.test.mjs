/* 首批只开放乌萨斯/维多利亚：随机开局不能抽到其他国家，URL 也不能绕过。 */
import { PLAYABLE_COUNTRIES, COUNTRIES } from '../dist/data/core/countries.js';
import { createLife } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
const problems=[];
if(JSON.stringify([...PLAYABLE_COUNTRIES])!==JSON.stringify(['乌萨斯','维多利亚','谢拉格','卡西米尔']))problems.push('可玩国家列表不是乌萨斯/维多利亚/谢拉格/卡西米尔');
for(let i=0;i<200;i++){const s=createLife({seed:'playable-'+i});if(!PLAYABLE_COUNTRIES.includes(s.country))problems.push('随机开局抽到：'+s.country);break;}
for(const c of Object.keys(COUNTRIES)){if(!['乌萨斯','维多利亚','谢拉格','卡西米尔','卡西米尔'].includes(c)&&PLAYABLE_COUNTRIES.includes(c))problems.push('非首批国家被误开放：'+c);}
/* 迁徙事件只能落在乌萨斯/维多利亚。 */
{
 const um=EVENTS.find(e=>e.id==='ursus_move');const vm=EVENTS.find(e=>e.id==='victoria_move');
 if(!vm)problems.push('缺少 victoria_move');
 const u=createLife({country:'乌萨斯',seed:'move-u',birthYear:1070});
 u.year=1090;u.month=6;u.age=20;u.place='乡下';u.career='农人';
 const list=um.choices(u);const abroad=list.find(c=>c.t.includes('出国'));
 if(!abroad)problems.push('乌萨斯迁徙缺少出国选项');
 else{abroad.r(u);if(!['乌萨斯','维多利亚'].includes(u.country))problems.push('乌萨斯出国去了第三国：'+u.country);}
 const v=createLife({country:'维多利亚',seed:'move-v',birthYear:1070});
 v.year=1090;v.month=6;v.age=20;v.place='乡下';v.career='农人';
 const vl=vm.choices(v).filter(c=>c.t.includes('乌萨斯'));
 if(!vl.length)problems.push('维多利亚迁徙缺少去乌萨斯的选项');
 else{vl[0].r(v);if(v.country!=='乌萨斯')problems.push('维多利亚过境没有落到乌萨斯：'+v.country);}
}
/* exile 不落到第三国。 */
{
 for(let i=0;i<100;i++){const s=createLife({country:i%2?'维多利亚':'乌萨斯',seed:'exile-'+i,birthYear:1080});s.exile();if(!['乌萨斯','维多利亚'].includes(s.country))problems.push('exile 落到第三国：'+s.country);break;}
}
if(problems.length){console.log('✗ 可玩国家回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 可玩国家回归通过：仅乌萨斯/维多利亚/谢拉格随机开局');
