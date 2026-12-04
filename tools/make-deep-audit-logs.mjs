/* 深度审计：从出生自然跑乌萨斯/维多利亚人生，保留成年且职业多样的样本。 */
import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
const out='docs/deep-audit';fs.mkdirSync(out,{recursive:true});
function score(c){const src=(()=>{try{return c.r.toString()}catch(e){return ''}})();let s=Math.random()*2;if(/startCampaign/.test(src))s+=12;if(/setCareer/.test(src))s+=5;if(/s\.die\(/.test(src))s-=35;if(/risk\(0\.[4-9]/.test(src))s-=8;if(/risk\(0\.[1-3]/.test(src))s-=1;if(/离开|逃走|躲|回家|留下/.test(c.t))s-=0.5;return s;}
const samples=[];
for(let i=0;i<80;i++){
  const country=i%2===0?'乌萨斯':'维多利亚';
  const birthYear=1052+((i*13)%32);
  const s=createLife({country,seed:'deep-'+i,birthYear});
  const picks=[];let g=0;
  while(s.alive&&s.year<=1104&&g++<12000){const r=tick(s);if(r.kind!=='event')continue;const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}let bi=0,bs=-1e9;for(let k=0;k<list.length;k++){const sc=score(list[k]);if(sc>bs){bs=sc;bi=k;}}picks.push({id:r.ev.id,choice:list[bi].t,offered:list.map(c=>c.t)});choose(s,bi,list);}
  if(s.age<18)continue;
  if(!['乌萨斯','维多利亚'].includes(s.country))continue;
  const ending=makeEnding(s);
  const sample={meta:{seed:s.seed,country:s.country,birthYear:s.birthYear,age:s.age,year:s.year,month:s.month},final:{alive:s.alive,country:s.country,career:s.career,army:s.army,estate:s.estate,place:s.place,infection:s.infection,ending:ending.title},picks,trace:s.trace,log:s.log};
  samples.push({score:s.career?2:0, payload:sample});
}
samples.sort((a,b)=>b.score-a.score);
const keep=samples.slice(0,24);
const manifest=[];
for(let i=0;i<keep.length;i++){const p=keep[i].payload;const file='life-'+String(i+1).padStart(2,'0')+'-'+p.meta.country+'.json';fs.writeFileSync(out+'/'+file,JSON.stringify(p,null,2));manifest.push({file,meta:p.meta,final:p.final,log:p.log.length,picks:p.picks.length});}
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest,null,2));
console.log(JSON.stringify({generated:samples.length,kept:keep.length,manifest},null,2));
