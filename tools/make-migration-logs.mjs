import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
const out='docs/playtest-migration';fs.mkdirSync(out,{recursive:true});
const scenarios=[
 ['u-to-v-miner','乌萨斯',1070,6,18,'乡下','矿工',false],
 ['u-to-v-worker','乌萨斯',1070,6,18,'乡下','工人',false],
 ['v-to-u-worker','维多利亚',1070,6,18,'乡下','工人',false],
 ['v-levy','维多利亚',1053,1,20,'乡下','矿工',false],
 ['u-born-v-move','乌萨斯',1053,6,18,'乡下','矿工',false],
 ['v-to-u-infected','维多利亚',1060,6,18,'乡下','流民',true]
];
function pick(list, forced){if(forced){const i=list.findIndex(c=>c.t.includes(forced));if(i>=0)return i;}let bi=0,bs=-1e9;for(let i=0;i<list.length;i++){const c=list[i];let sc=Math.random()*2;const src=(()=>{try{return c.r.toString()}catch(e){return ''}})();if(/startCampaign/.test(src))sc+=15;if(/setCareer/.test(src))sc+=5;if(/s\.die\(/.test(src))sc-=40;if(sc>bs){bs=sc;bi=i;}}return bi;}
const manifest=[];
for(const [name,country,year,month,age,place,career,infected] of scenarios){
 const s=createLife({country,seed:'migration-'+name,birthYear:year-age});
 s.year=year;s.month=month;s.age=age;s.place=place;s.district=place;s.career=career;s.infected=infected;
 s.stats.vit=60;s.stats.will=60;
 let moved=false;const picks=[];let g=0;
 while(s.alive&&s.year<=1104&&g++<8000){
  const r=tick(s);
  if(r.kind!=='event')continue;
  const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}
  let forced=null;
  if(!moved&&r.ev.id==='ursus_move'&&country==='乌萨斯') forced='出国';
  if(!moved&&r.ev.id==='victoria_move'&&country==='维多利亚') forced='过境';
  const i=pick(list,forced);
  if(forced&&i>=0)moved=true;
  picks.push({id:r.ev.id,choice:list[i].t});
  choose(s,i,list);
 }
 if(s.alive)s.die('审阅样本结束');
 const payload={meta:{name,country,birthYear:year-age,startYear:year,startMonth:month,career:career,race:s.race.n},final:{alive:s.alive,country:s.country,birthCountry:s.birthCountry,career:s.career,place:s.place,army:s.army,ending:makeEnding(s).title,year:s.year,month:s.month},picks,trace:s.trace,log:s.log};
 fs.writeFileSync(out+'/'+name+'.json',JSON.stringify(payload,null,2));
 manifest.push({file:name+'.json',meta:payload.meta,final:payload.final,picks:picks.length});
}
fs.writeFileSync(out+'/manifest.json',JSON.stringify(manifest,null,2));console.log(JSON.stringify(manifest,null,2));
