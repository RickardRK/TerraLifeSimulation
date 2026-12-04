/* 日志中间插入必须递增 logRev，供 UI 全量重绘。 */
import { createLife } from '../dist/engine/index.js';
const problems=[];
const s=createLife({country:'乌萨斯',seed:'log-rev',birthYear:1070});
s.log=[];s.logRev=0;s.year=1100;s.month=1;s.age=30;
s.logYear('后面的日子','daily');
s.year=1090;s.month=1;s.age=20;
s.logYear('前面的日子','world');
if(s.log[0].text!=='前面的日子')problems.push('logYear 未按年份排序');
if(s.logRev<1)problems.push('中间插入没有递增 logRev');
const before=s.logRev;s.year=1110;s.month=1;s.logYear('末尾','daily');
if(s.logRev!==before)problems.push('末尾追加不应触发全量重绘');
if(problems.length){console.log('✗ 日志版本回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 日志版本回归通过');
