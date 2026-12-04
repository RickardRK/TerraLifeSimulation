/* 生成 U/V 行为基线：事件结构 + 固定种子/固定选择序列的最终状态哈希。
   用于架构迁移时证明“只搬结构、不改行为”。 */
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
const h=(s)=>createHash('sha256').update(s).digest('hex').slice(0,16);
const runs={};
for(const country of ['乌萨斯','维多利亚']){
 const out=[];
 for(let i=0;i<40;i++){
  const s=createLife({country,seed:'baseline-'+country+'-'+i,birthYear:1060});
  const picks=[];let g=0;
  while(s.alive&&g++<1500){
   const r=tick(s);
   if(r.kind==='event'){
    const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}
    picks.push(r.ev.id+':'+list[0].t);
    choose(s,0,list);
   } else if(!s.alive) break;
  }
  const e=makeEnding(s);
  out.push({seed:s.seed,h:h([s.country,s.career,s.place,s.alive?'1':'0',s.deathCause,e.title,picks.join('|')].join('~')),picks:picks.length});
 }
 runs[country]=out;
}
const payload={version:1,events:h(EVENTS.map(e=>e.id).sort().join('|')),eventCount:EVENTS.length,campaigns:h(Object.keys(CAMPAIGNS).sort().join('|')),campaignCount:Object.keys(CAMPAIGNS).length,runs};
const outFixture=join(dirname(fileURLToPath(import.meta.url)),'..','tests','fixtures','phase0-baseline.json');
writeFileSync(outFixture,JSON.stringify(payload,null,2));
console.log(JSON.stringify({events:payload.eventCount,eventHash:payload.events,campaigns:payload.campaignCount,campaignHash:payload.campaigns}));
