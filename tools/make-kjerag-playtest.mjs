/* 谢拉格当前版本实跑样本：保留完整日志，供人工审阅。 */
import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
const OUT='docs/kjerag-audit/current';fs.mkdirSync(OUT,{recursive:true});
const hash=(s)=>{let h=2166136261;for(let i=0;i<s.length;i++)h=Math.imul(h^s.charCodeAt(i),16777619);return h>>>0};
function pick(ev,list,s){
  let best=0,sc=-1e9;
  for(let i=0;i<list.length;i++){
    const c=list[i];let src='';try{src=c.r.toString()}catch{}
    let v=(hash(s.seed+':'+ev.id+':'+c.t)%1000)/1000;
    if(/startCampaign\('kjerag_/.test(src))v+=60; else if(/startCampaign/.test(src))v-=40;
    if(/s\.die\(/.test(src))v-=80;
    if(/谢拉格|希瓦艾什|佩尔罗契|布朗陶|蔓珠院|圣山|山民/.test(c.t+src))v+=2;
    if(v>sc){sc=v;best=i}
  }
  return best;
}
const runs=[];const seen=new Set();const camps=new Set();
for(let i=0;i<8;i++){
  const s=createLife({country:'谢拉格',seed:'kj-now-'+i,birthYear:1060+(i*3)%15});
  let guard=0;const picks=[];
  while(s.alive&&s.year<1104&&guard++<14000){
    const r=tick(s); if(r.kind!=='event')continue;
    const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}
    const k=pick(r.ev,list,s);picks.push({id:r.ev.id,t:list[k].t});
    choose(s,k,list);
  }
  const ending=makeEnding(s);
  for(const tr of s.trace)if(tr.campaign)camps.add(tr.campaign);
  runs.push({seed:s.seed,family:s.family,place:s.place,birthYear:s.birthYear,final:{year:s.year,month:s.month,age:s.age,alive:s.alive,career:s.career,place:s.place,ending:ending.title},picks,log:s.log,trace:s.trace});
  fs.writeFileSync(OUT+'/life-'+i+'.json',JSON.stringify(runs[i],null,2));
}
const banned=['知客','圣粮','执事','内院','外院','雪山大典','圣山大典','三族会面','圣女的事','香火粮'];
const bad=[];
for(const r of runs)for(const l of r.log)for(const b of banned)if((l.text||'').includes(b))bad.push({seed:r.seed,age:l.age,term:b,text:l.text});
fs.writeFileSync(OUT+'/manifest.json',JSON.stringify({runs:runs.map(r=>({seed:r.seed,family:r.family,final:r.final,picks:r.picks.length,log:r.log.length})),campaigns:[...camps].sort(),bannedHits:bad},null,2));
console.log(JSON.stringify({runs:runs.map(r=>({seed:r.seed,family:r.family,final:r.final,picks:r.picks.length,log:r.log.length})),campaigns:[...camps].sort(),bannedHits:bad.slice(0,20)},null,2));
