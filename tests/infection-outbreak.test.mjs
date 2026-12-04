/* 感染阈值爆发：25/40/60 各一次，有概率死亡；60 后每年持续恶化。 */
import { createLife, tick } from '../dist/engine/index.js';
const problems=[];
let checked=false;
for(let i=0;i<300;i++){
  const s=createLife({country:'乌萨斯',seed:'infection-burst-'+i,birthYear:1060});
  s.infected=true; s.infection=24; s.age=40; s.year=1100; s.month=12; s.place='乡下';
  s.stats.vit=70; s.stats.arts=0; s.focus='health';
  tick(s);
  if(!s.has('infection_burst_25'))continue;
  checked=true;
  if(!s.log.some(e=>/体检|结晶沉积|咳出|感染爆发|急性发作/.test(e.text)))problems.push('爆发没有写入日志');
  break;
}
if(!checked)problems.push('感染 25 阈值没有触发');
if(problems.length){console.log('✗ 感染爆发回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 感染爆发阈值回归通过');
