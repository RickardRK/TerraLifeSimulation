/* 架构迁移基线：U/V 固定种子 + 固定选择必须保持行为不变。 */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
const base=JSON.parse(readFileSync(new URL('./fixtures/phase0-baseline.json',import.meta.url),'utf8'));
const h=(s)=>createHash('sha256').update(s).digest('hex').slice(0,16);
const problems=[];
if(h(EVENTS.map(e=>e.id).sort().join('|'))!==base.events)problems.push('事件 id 集合变化');
if(EVENTS.length!==base.eventCount)problems.push('事件数量变化 '+base.eventCount+' → '+EVENTS.length);
if(h(Object.keys(CAMPAIGNS).sort().join('|'))!==base.campaigns)problems.push('战役 id 集合变化');
if(Object.keys(CAMPAIGNS).length!==base.campaignCount)problems.push('战役数量变化');
for(const country of ['乌萨斯','维多利亚']){
 for(const row of base.runs[country]){
  const s=createLife({country,seed:row.seed,birthYear:1060});const picks=[];let g=0;
  while(s.alive&&g++<1500){const r=tick(s);if(r.kind==='event'){const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}picks.push(r.ev.id+':'+list[0].t);choose(s,0,list);}else if(!s.alive)break;}
  const e=makeEnding(s);const now=h([s.country,s.career,s.place,s.alive?'1':'0',s.deathCause,e.title,picks.join('|')].join('~'));
  if(now!==row.h)problems.push(country+'/'+row.seed+' 行为哈希变化：'+row.h+' → '+now);
 }
}
if(problems.length){console.log('✗ 架构迁移基线');for(const p of problems.slice(0,12))console.log(' · '+p);process.exit(1);}
console.log('✓ 架构迁移基线通过：U/V 80 局固定轨迹未变');
