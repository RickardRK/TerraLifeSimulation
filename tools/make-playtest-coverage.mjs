import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
const out='docs/playtest-coverage';fs.mkdirSync(out,{recursive:true});
const scenarios=[
 ['u-miner','乌萨斯',1097,6,24,'远北矿区','矿工','','贫民',[],false],
 ['u-soldier','乌萨斯',1097,9,25,'圣骏堡','军人','第七集团军','平民',[],false],
 ['u-noble','乌萨斯',1101,1,30,'圣骏堡','文官','','贵族',[],false],
 ['u-student','乌萨斯',1101,1,20,'圣骏堡','学生','','平民',[],false],
 ['u-worker','乌萨斯',1101,1,25,'圣骏堡','工人','','平民',[],false],
 ['u-merchant','乌萨斯',1098,1,28,'圣骏堡','商人','','平民',[],false],
 ['u-scholar','乌萨斯',1099,1,26,'圣骏堡','学者','','平民',[],false],
 ['u-infected','乌萨斯',1101,1,24,'圣骏堡','流民','','贫民',[],true],
 ['u-reunion','乌萨斯',1099,1,25,'乌卡边境','整合运动','','贫民',['reunion','talulah'],false],
 ['u-tulin','乌萨斯',1102,1,22,'泽尔格勒','图林追随者','','贫民',['tulin'],false],
 ['u-strike','乌萨斯',1101,7,26,'远北矿区','起义矿工','','贫民',['strike'],false],
 ['u-blade','乌萨斯',1097,1,26,'圣骏堡','内卫','','平民',[],false],
 ['u-guerrilla','乌萨斯',1101,1,26,'远北矿区','游击队员','','贫民',['miners'],false],
 ['u-farmer','乌萨斯',1097,1,24,'乡下','农人','','平民',[],false],
 ['v-noble','维多利亚',1098,1,28,'伦蒂尼姆','文官','','贵族',[],false],
 ['v-soldier','维多利亚',1097,7,25,'伦蒂尼姆','军人','温德米尔公爵领','平民',[],false],
 ['v-worker','维多利亚',1097,1,23,'小丘郡','工人','','平民',[],false],
 ['v-merchant','维多利亚',1098,1,30,'伦蒂尼姆','商人','','平民',[],false],
 ['v-student','维多利亚',1098,1,20,'伦蒂尼姆','学生','','平民',[],false],
 ['v-scholar','维多利亚',1098,1,26,'伦蒂尼姆','学者','','平民',[],false],
 ['v-infected','维多利亚',1098,1,24,'伦蒂尼姆','流民','','贫民',[],true],
 ['v-deep','维多利亚',1098,1,24,'小丘郡','深池','','贫民',['deep_pool'],false],
 ['v-selfsave','维多利亚',1098,1,24,'伦蒂尼姆','自救军','','贫民',[],false],
 ['v-court','维多利亚',1098,1,24,'伦蒂尼姆','王庭军','','平民',[],false],
 ['v-knight','维多利亚',1097,1,25,'伦蒂尼姆','骑士','','平民',[],false],
 ['v-operator','维多利亚',1099,1,27,'伦蒂尼姆','干员','','平民',[],false],
 ['v-council','维多利亚',1099,1,35,'伦蒂尼姆','议员','','平民',[],false],
 ['v-courier','维多利亚',1098,1,24,'伦蒂尼姆','信使','','平民',[],false]
];
function pick(list){let bi=0,bs=-1e9;for(let i=0;i<list.length;i++){const c=list[i];let sc=Math.random()*2;const src=(()=>{try{return c.r.toString()}catch(e){return ''}})();if(/startCampaign/.test(src))sc+=20;if(/setCareer/.test(src))sc+=6;if(/s\.die\(/.test(src))sc-=40;if(/risk\(0\.[4-9]/.test(src))sc-=10;if(/离开|逃走|躲|回家/.test(c.t))sc-=1;if(sc>bs){bs=sc;bi=i;}}return bi;}
const manifest=[];
for(const [name,country,startYear,startMonth,age,place,career,army,estate,flags,infected] of scenarios){
 const s=createLife({country,seed:'coverage-'+name,birthYear:startYear-age});
 s.year=startYear;s.month=startMonth;s.age=startYear-(startYear-age);s.place=place;s.district=place;s.estate=estate;
 if(career){s.setCareer(career,0);s.careerSince=startYear;}
 if(army)s.army=army;
 for(const f of flags)s.flag(f);
 if(infected)s.infected=true;
 s.stats.vit=Math.max(s.stats.vit,45);s.stats.will=Math.max(s.stats.will,45);
 const picks=[];let g=0;
 while(s.alive&&s.year<=1104&&g++<12000){const r=tick(s);if(r.kind!=='event')continue;const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}const i=pick(list);picks.push({id:r.ev.id,choice:list[i].t,offered:list.map(c=>c.t)});choose(s,i,list);}
 if(s.alive)s.die('审阅样本结束');
 const ending=makeEnding(s);
 const payload={meta:{name,seed:s.seed,country,race:s.race.n,startYear,startMonth,age,place,career,army,estate,infected,notes:'定向接续样本；状态在接续点预置。'},final:{alive:s.alive,country:s.country,career:s.career,army:s.army,estate:s.estate,race:s.race.n,place:s.place,infection:s.infection,ending:ending.title,year:s.year,month:s.month},picks,trace:s.trace,log:s.log};
 fs.writeFileSync(out+'/'+name+'.json',JSON.stringify(payload,null,2));manifest.push({file:name+'.json',meta:payload.meta,final:payload.final,picks:picks.length,log:s.log.length});
}
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify(manifest,null,2));
