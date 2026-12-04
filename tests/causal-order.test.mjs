/* 血峰结束的消息必须排在编年史「血峰战役」之后，不能在 1072.9 提前出现。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, tick } from '../dist/engine/index.js';
const e=EVENTS.find(x=>x.id==='ursus_bloodpeak_news');
const problems=[];
if(!e) problems.push('缺少 ursus_bloodpeak_news');
else {
 const s=createLife({country:'乌萨斯',seed:'bloodpeak-order',birthYear:1052});
 s.year=1072;s.month=9;s.age=20;
 if(e.cond(s)) problems.push('血峰新闻在 1072.9 提前触发');
 s.month=12;
 if(!e.cond(s)) problems.push('血峰新闻在 1072.12 无法触发');
}
/* 维多利亚革命事件必须排在 1072 编年史之后（1073.1），不能同月重复。 */
{
 const e2=EVENTS.find(x=>x.id==='vic_revolution_1072');
 const s2=createLife({country:'维多利亚',seed:'revolution-order',birthYear:1058});
 s2.year=1072;s2.month=12;s2.age=14;
 if(e2.cond(s2))problems.push('vic_revolution_1072 仍在 1072.12 触发');
 s2.year=1073;s2.month=1;
 if(!e2.cond(s2))problems.push('vic_revolution_1072 在 1073.1 不触发');
}
/* 维多利亚军人的战争死亡只在 1098.7-10；1094-1097/1098.1 不应阵亡。 */
{
 const s3=createLife({country:'维多利亚',seed:'war-death',birthYear:1058});
 s3.year=1097;s3.month=12;s3.age=39;s3.place='伦蒂尼姆';s3.career='军人';s3.army='威灵顿公爵领';s3.stats.vit=20;
 s3.chance=()=>false;
 tick(s3);
 if(!s3.alive)problems.push('1098.1 提前阵亡：'+s3.deathCause);
 s3.month=6;s3.chance=()=>true;
 tick(s3);
 if(s3.alive)problems.push('1098.7 战事没有死亡判定');
 else if(!/维多利亚的战事/.test(s3.deathCause))problems.push('维多利亚战事死因错误：'+s3.deathCause);
}
if(problems.length){console.log('✗ 血峰因果顺序回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 血峰因果顺序回归通过：新闻只在 1072.12 之后出现');
