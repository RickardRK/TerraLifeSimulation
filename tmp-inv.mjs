import { createLife, tick, choose, resolveChoices } from './dist/engine/index.js';
const s=createLife({seed:'inv1736'});
let guard=0;let prev='';
while(guard++<1200){const r=tick(s);
 if(r.kind==='event'){const ch=resolveChoices(r.ev,s);if(!ch.length)break;choose(s,Math.floor(s.rng()*ch.length),ch);continue;}
 if(r.kind==='death'||!s.alive){console.log('DEATH',r.kind,'cause=',JSON.stringify(s.deathCause),'age',s.age,'year',s.year,'career',s.career,'infection',s.infection,'infected',s.infected,'flags',JSON.stringify([...s.flags]));console.log(s.log.slice(-15).map(e=>e.age+':'+e.kind+':'+e.text.slice(0,100)).join('\n'));break;}
 prev=r.kind;
}
console.log('guard',guard,'alive',s.alive,'cause',JSON.stringify(s.deathCause));