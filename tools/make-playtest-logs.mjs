import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
const out='docs/playtest-debug';fs.mkdirSync(out,{recursive:true});
const scenarios=[
 ['ursus-miner','乌萨斯','菲林',1101,7,20,'远北矿区','矿工','','贫民',[],false],
 ['ursus-noble','乌萨斯','乌萨斯',1101,1,30,'圣骏堡','文官','','贵族',[],false],
 ['ursus-soldier','乌萨斯','乌萨斯',1101,1,25,'圣骏堡','军人','第七集团军','平民',[],false],
 ['vic-noble','维多利亚','菲林',1098,1,28,'伦蒂尼姆','文官','','贵族',[],false],
 ['vic-sarkaz','维多利亚','萨卡兹',1098,1,24,'伦蒂尼姆','佣兵','','贫民',[],false],
 ['vic-worker','维多利亚','菲林',1097,1,23,'小丘郡','工人','','平民',[],false]
];
function pick(list){let bi=0,bs=-1e9;for(let i=0;i<list.length;i++){const c=list[i];let sc=Math.random()*2;const src=(()=>{try{return c.r.toString()}catch(e){return ''}})();if(/startCampaign/.test(src))sc+=15;if(/setCareer/.test(src))sc+=5;if(/s\.die\(/.test(src))sc-=35;if(/risk\(0\.[4-9]/.test(src))sc-=8;if(/离开|逃走|躲|回家/.test(c.t))sc-=1;if(sc>bs){bs=sc;bi=i;}}return bi;}
const manifest=[];
for(const [name,country,race,startYear,startMonth,age,place,career,army,estate,flags,infected] of scenarios){
 const s=createLife({country,seed:'playtest-'+name,birthYear:startYear-age});
 s.race={...s.race,n:race};
 s.year=startYear;s.month=startMonth;s.age=startYear-(startYear-age);
 s.place=place;s.district=place;s.estate=estate;
 if(career){s.setCareer(career,0);s.careerSince=startYear;}
 if(army)s.army=army;
 for(const f of flags)s.flag(f);
 if(infected)s.infected=true;
 s.stats.vit=Math.max(s.stats.vit,45);s.stats.will=Math.max(s.stats.will,45);
 const picks=[];let g=0;
 while(s.alive&&s.year<=1104&&g++<12000){const r=tick(s);if(r.kind!=='event')continue;const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}const i=pick(list);picks.push({id:r.ev.id,choice:list[i].t,offered:list.map(c=>c.t)});choose(s,i,list);}
 if(s.alive)s.die('审阅样本结束');
 const ending=makeEnding(s);
 const payload={meta:{name,seed:s.seed,country,race,startYear,startMonth,age,place,career,army,estate,infected,notes:'定向接续样本；状态在接续点预置。'},final:{alive:s.alive,country:s.country,career:s.career,army:s.army,estate:s.estate,race:s.race.n,place:s.place,infection:s.infection,ending:ending.title,year:s.year,month:s.month},picks,trace:s.trace,log:s.log};
 fs.writeFileSync(out+'/'+name+'.json',JSON.stringify(payload,null,2));manifest.push({file:name+'.json',meta:payload.meta,final:payload.final,picks:picks.length,log:s.log.length});
}
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify(manifest,null,2));
