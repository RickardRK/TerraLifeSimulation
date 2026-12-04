/* 战役专项审阅日志：直接进入每场战役，逐步走完阶段，检查阶段/视角/选项逻辑。 */
import fs from 'node:fs';
import { createLife, tick, resolveChoices, choose, makeEnding } from '../dist/engine/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';

const SETUP = {
  chernobog: ['乌萨斯','切尔诺伯格','矿工',''],
  zerograd: ['乌萨斯','泽尔格勒','军人','中央集团军'],
  zerograd_mutation: ['乌萨斯','泽尔格勒','军人','中央集团军'],
  chernobog_civil: ['乌萨斯','切尔诺伯格','工人',''],
  tulin_camp: ['乌萨斯','泽尔格勒','图林追随者',''],
  blade_camp: ['乌萨斯','圣骏堡','内卫',''],
  north_mine: ['乌萨斯','远北矿区','矿工',''],
  bloodpeak: ['乌萨斯','乌卡边境','军人','第四集团军'],
  rebellion: ['乌萨斯','圣骏堡','商人',''],
  peterheim: ['乌萨斯','圣骏堡','学生',''],
  katorga_wall: ['乌萨斯','圣骏堡','工人',''],
  uka_farm: ['乌萨斯','乌卡边境','整合运动',''],
  capital_coup: ['乌萨斯','圣骏堡','军人','中央集团军'],
  hilda_march: ['乌萨斯','乡下','希尔达追随者',''],
  coffin_lab: ['乌萨斯','圣骏堡','学者',''],
  small_hill: ['维多利亚','小丘郡','工人',''],
  small_hill_siege: ['维多利亚','小丘郡','军人',''],
  royal_tomb: ['维多利亚','伦蒂尼姆','学生',''],
  ghost_hat: ['维多利亚','伦蒂尼姆','商人',''],
  steam_knight: ['维多利亚','伦蒂尼姆','工人',''],
  parliament_vote: ['维多利亚','伦蒂尼姆','议员',''],
  steam_armor: ['维多利亚','伦蒂尼姆','骑士',''],
  tara_rise: ['维多利亚','小丘郡','流民',''],
  karatown: ['维多利亚','卡拉顿','工人',''],
  tara_home: ['维多利亚','小丘郡','流民',''],
  deep_pool_camp: ['维多利亚','小丘郡','深池',''],
  sarkaz_retreat: ['维多利亚','伦蒂尼姆','王庭军',''],
  tara_coup: ['维多利亚','纳斯尔纱','流民',''],
  zerograd_joint: ['乌萨斯','泽尔格勒','图林追随者',''],
  zerograd_taint: ['乌萨斯','泽尔格勒','军人','中央集团军'],
  katorga: ['乌萨斯','圣骏堡','学生',''],
  reunion_londinium_camp: ['维多利亚','伦蒂尼姆','整合运动',''],
  small_hill_deep: ['维多利亚','小丘郡','深池',''],
  londinium_joint: ['维多利亚','伦蒂尼姆','军人',''],
  londinium_after: ['维多利亚','伦蒂尼姆','流民',''],
  londinium_1099: ['维多利亚','伦蒂尼姆','商人',''],
  forward: ['乌萨斯','圣骏堡','学生',''],
  miner_camp: ['乌萨斯','远北矿区','起义矿工',''],
  new_ursus_order: ['乌萨斯','圣骏堡','文官','']
};
const outDir='docs/review-logs-2/campaigns';fs.mkdirSync(outDir,{recursive:true});
const manifest=[];
for (const [id, def] of Object.entries(CAMPAIGNS)) {
  const setup=SETUP[id]; if(!setup) continue;
  const [country,place,career,army]=setup;
  const s=createLife({country,seed:'campaign-review-'+id,birthYear:def.year-25});
  s.year=def.year;s.month=def.month;s.age=25;s.place=place;s.district=place;s.estate= career==='内卫'?'平民':'平民';
  if(career){s.setCareer(career,0);s.careerSince=def.year;}
  if(army)s.army=army;
  s.careerCountry=country;s.stats.vit=Math.max(s.stats.vit,50);s.stats.will=Math.max(s.stats.will,50);
  s.startCampaign(id);
  const picks=[];let guard=0;
  while(s.alive && s.campaign && guard++<500){
    const r=tick(s);
    if(r.kind!=='event')continue;
    const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}
    let idx=0,best=-1e9;for(let i=0;i<list.length;i++){const src=(()=>{try{return list[i].r.toString()}catch(e){return ''}})();let sc=Math.random()*2;if(/s\.die\(/.test(src))sc-=30;if(/risk\(0\.[4-9]/.test(src))sc-=8;if(sc>best){best=sc;idx=i;}}
    picks.push({id:r.ev.id,choice:list[idx].t,offered:list.map(c=>c.t)});
    choose(s,idx,list);
  }
  const ending=makeEnding(s);
  const payload={meta:{id,country,place,career,army,notes:'直接进入战役的专项样本；不含入口事件。'},year:def.year,month:def.month,campaignDone:!s.campaign,final:{alive:s.alive,career:s.career,place:s.place,ending:ending.title,year:s.year,month:s.month},picks,log:s.log};
  fs.writeFileSync(outDir+'/'+id+'.json',JSON.stringify(payload,null,2));
  manifest.push({id,file:id+'.json',picks:picks.length,log:s.log.length,campaignDone:!s.campaign});
}
fs.writeFileSync(outDir+'/manifest.json',JSON.stringify(manifest,null,2));
console.log(JSON.stringify({count:manifest.length,manifest},null,2));
