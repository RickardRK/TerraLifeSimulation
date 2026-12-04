/* 学生线不应把已工作的矿工/农人直接变成学生。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';
const e=EVENTS.find(x=>x.id==='student_line');
const problems=[];
const miner=createLife({country:'乌萨斯',seed:'student-miner',birthYear:1081});
miner.year=1101;miner.month=8;miner.age=20;miner.place='远北矿区';miner.career='矿工';miner.stats.know=60;
if (e.cond(miner)) problems.push('矿工仍能触发学生线');
const young=createLife({country:'乌萨斯',seed:'student-young',birthYear:1081});
young.year=1101;young.month=8;young.age=20;young.place='圣骏堡';young.career='';young.stats.know=60;
if (!e.cond(young)) problems.push('无业青年不能触发学生线');
if(problems.length){console.log('✗ 学生线身份回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 学生线身份回归通过：只招学生/无业青年，不把矿工变学生');
