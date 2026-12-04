import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
const out='docs/playtest-targeted';fs.mkdirSync(out,{recursive:true});
const scenarios=[
 ['u-inner-1102','乌萨斯',1102,1,40,'圣骏堡','内卫','', '平民', false, {}],
 ['v-deep-tara','维多利亚',1098,1,26,'小丘郡','深池','', '贫民', false, {'deep_pool':true,'dp_copy2':true}],
 ['v-retired-1099','维多利亚',1098,12,42,'伦蒂尼姆','军人','温德米尔公爵领','平民',false,{}],
 ['u-miner-quota-1066','乌萨斯',1066,6,16,'远北矿区','矿工','', '贫民',false,{}],
 ['u-tulin-1102','乌萨斯',1102,1,24,'泽尔格勒','图林追随者','', '贫民',false,{'tulin':true}],
 ['u-noble-purge','乌萨斯',1102,1,32,'圣骏堡','文官','', '贵族',false,{}],
 ['v-worker-deep','维多利亚',1097,1,24,'小丘郡','工人','', '平民',true,{}],
 ['u-student-1102','乌萨斯',1102,1,20,'圣骏堡','学生','', '平民',false,{}]
];
const force={
 'ursus_quota':'带头把人都叫住',
 'ursus_capital_falls':null,
 'ursus_purge_noble':'烧掉地契，带家人走',
 'deep_pool_nasrsha':'跟着队伍去纳斯尔纱',
 'tara_deep_pool':'去，加入他们',
 'miner_uprising':'跟着罢工',
 'ursus_mine_1101':'跟着罢工的人走',
 'retire':'再干几年'
};
function pick(s,list,eventId){let prefer=force[eventId];if(prefer){const k=list.findIndex(c=>c.t.includes(prefer));if(k>=0)return k;}let bi=0,bs=-1e9;for(let i=0;i<list.length;i++){const c=list[i];let sc=Math.random()*2;const src=(()=>{try{return c.r.toString()}catch(e){return ''}})();if(/startCampaign/.test(src))sc+=20;if(/setCareer/.test(src))sc+=5;if(/s\.die\(/.test(src))sc-=40;if(/risk\(0\.[4-9]/.test(src))sc-=10;if(sc>bs){bs=sc;bi=i;}}return bi;}
const manifest=[];
for(const [name,country,startYear,startMonth,age,place,career,army,estate,infected,flags] of scenarios){
 const s=createLife({country,seed:'targeted-'+name,birthYear:startYear-age});
 s.year=startYear;s.month=startMonth;s.age=startYear-(startYear-age);s.place=place;s.district=place;s.estate=estate;
 if(career){s.setCareer(career,0);s.careerSince=startYear;}
 if(army)s.army=army;
 for(const [f,v] of Object.entries(flags))if(v)s.flag(f);
 if(infected)s.infected=true;
 s.stats.vit=Math.max(s.stats.vit,50);s.stats.will=Math.max(s.stats.will,50);
 const picks=[];let g=0;
 while(s.alive&&s.year<=1104&&g++<12000){const r=tick(s);if(r.kind!=='event')continue;const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}const i=pick(s,list,r.ev.id);picks.push({id:r.ev.id,choice:list[i].t,offered:list.map(c=>c.t)});choose(s,i,list);}
 if(s.alive)s.die('审阅样本结束');
 const ending=makeEnding(s);
 const payload={meta:{name,seed:s.seed,country,race:s.race.n,startYear,startMonth,age,place,career,army,estate,infected,notes:'定向接续样本；preStartEvents=0。'},final:{alive:s.alive,country:s.country,career:s.career,army:s.army,estate:s.estate,race:s.race.n,place:s.place,infection:s.infection,ending:ending.title,year:s.year,month:s.month},picks,trace:s.trace,log:s.log};
 fs.writeFileSync(out+'/'+name+'.json',JSON.stringify(payload,null,2));manifest.push({file:name+'.json',meta:payload.meta,final:payload.final,picks:picks.length,log:s.log.length});
}
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify(manifest,null,2));
