/* 谢拉格垂直切片：可玩、有事件、能进圣山大典战役。 */
import { PLAYABLE_COUNTRIES } from '../dist/data/core/countries.js';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { createLife, resolveChoices, choose, tick } from '../dist/engine/index.js';
import { logWorld } from '../dist/engine/tick.js';
import { TIMELINE } from '../dist/data/core/timeline.js';
const problems=[];
if(!PLAYABLE_COUNTRIES.includes('谢拉格'))problems.push('谢拉格未开放为可玩国家');
const s=createLife({country:'谢拉格',seed:'kjerag-vertical',birthYear:1072});
let seen=0;for(let i=0;i<3000&&s.alive;i++){const r=tick(s);if(r.kind!=='event')continue;const list=resolveChoices(r.ev,s);if(!list.length){s.pending=null;continue;}choose(s,Math.floor(s.rng()*list.length),list);seen++;}
if(seen<3)problems.push('谢拉格 3000 tick 内事件太少：'+seen);
const noble=createLife({country:'谢拉格',seed:'kjerag-noble-entry',birthYear:1082});noble.estate='贵族';noble.age=15;noble.year=1097;noble.career='';noble.careerTier=0;noble.place='图里卡姆';noble.settlement='town';
const teen=EVENTS.find(x=>x.id==='teen_work');const nobleChoices=teen?resolveChoices(teen,noble):[];const nobleText=nobleChoices.map(c=>c.t).join('|');
if(!nobleText.includes('领民战士')||!nobleText.includes('喀兰贸易')||!nobleText.includes('货栈')||!nobleText.includes('蔓珠院'))problems.push('谢拉格贵族缺少本地职业入口：'+nobleText);
if(nobleText.includes('进军中序列')||nobleText.includes('去学院读书'))problems.push('谢拉格贵族仍走通用军中/学院分支：'+nobleText);
const nobleEarly=createLife({country:'谢拉格',seed:'kjerag-noble-entry-early',birthYear:1070});nobleEarly.estate='贵族';nobleEarly.age=15;nobleEarly.year=1085;nobleEarly.career='';nobleEarly.careerTier=0;nobleEarly.place='图里卡姆';nobleEarly.settlement='town';
const earlyText=(teen?resolveChoices(teen,nobleEarly):[]).map(c=>c.t).join('|');
if(earlyText.includes('喀兰贸易'))problems.push('1090 前贵族仍能进入喀兰贸易：'+earlyText);
if(!earlyText.includes('蔓珠院'))problems.push('1090 前贵族缺少蔓珠院入口：'+earlyText);
const e=EVENTS.find(x=>x.id==='kjerag_assembly_entry');const t=createLife({country:'谢拉格',seed:'kjerag-assembly',birthYear:1072});t.year=1097;t.month=12;t.age=25;t.place='圣山';t.career='牧民';
if(!e||!e.cond(t))problems.push('圣山大典入口条件不成立');
else{const list=resolveChoices(e,t);const i=list.findIndex(c=>c.t.includes('去圣山'));if(i<0)problems.push('入口缺少去圣山选项');else{t.pending=e;choose(t,i,list);if(!t.campaign||t.campaign.id!=='kjerag_assembly')problems.push('未进入圣山大典战役：'+(t.campaign&&t.campaign.id));}}
const c=CAMPAIGNS.kjerag_assembly;if(!c||c.stages.length!==6)problems.push('圣山大典战役阶段不是6段');
const sl=CAMPAIGNS.kjerag_silverlake; if(!sl||sl.stages.length!==7)problems.push('银心湖列车战役阶段不是7段');
const cat=CAMPAIGNS.kjerag_catastrophe; if(!cat||cat.stages.length!==7)problems.push('雪山降临战役阶段不是7段');
if(!EVENTS.find(x=>x.id==='kjerag_silverlake_entry'))problems.push('缺少银心湖列车入口');
if(!EVENTS.find(x=>x.id==='kjerag_catastrophe_entry'))problems.push('缺少雪山降临入口');
const silver=TIMELINE.find(x=>x.t && x.t.includes('银灰家的夫妇'));
if(!silver || silver.y!==1083)problems.push('银灰父母事故年份不是1083：'+(silver&&silver.y));
if(cat && !cat.stages[4].text.includes('茱安娜'))problems.push('雪山降临把恩雅写成独自进洞');
if(c && !c.stages[5].text.includes('戴冠') && !c.stages[5].text.includes('权力正式移交'))problems.push('圣山大典没有写出戴冠/权力移交');
if(sl && !sl.stages[3].text.includes('湖心岛'))problems.push('银心湖没有灰礼帽的湖心岛线');
if(cat && cat.dailyExposure!==2)problems.push('雪山降临天灾暴露量不是2');
if(c && c.dailyExposure!==0)problems.push('圣山大典不应有源石暴露');
if(sl && sl.dailyExposure!==0)problems.push('银心湖列车不应有源石暴露');
if(cat){const z=createLife({country:'谢拉格',seed:'kjerag-mazhu-gate',birthYear:1080});z.year=1101;z.month=12;z.age=21;z.career='修士';z.careerTier=0;z.place='蔓珠院';z.family='佩尔罗契';const opts=cat.stages[0].choices.filter(x=>!x.when||x.when(z)).map(x=>x.t);if(opts.includes('守在蔓珠院'))problems.push('蔓珠院杂役仍能守内院');if(!opts.includes('在蔓珠院前院安置伤员'))problems.push('蔓珠院杂役缺少外院选项');}
const fp=EVENTS.find(x=>x.id==='kjerag_family_politics');const fs1=createLife({country:'谢拉格',seed:'kjerag-fp-gate',birthYear:1070});fs1.year=1096;fs1.month=6;fs1.age=26;fs1.family='希瓦艾什';fs1.estate='平民';fs1.career='工人';fs1.careerTier=1;if(fp&&fp.cond(fs1))problems.push('tier1工人仍能进入三族决策室');fs1.careerTier=2;if(fp&&!fp.cond(fs1))problems.push('tier2工人无法进入三族决策室');
const ws=createLife({country:'谢拉格',seed:'kjerag-info-veil',birthYear:1085});ws.year=1097;ws.month=6;ws.log=[];logWorld(ws);if(ws.log.some(e=>e.kind==='world'&&/市长被暗杀|小丘郡出了事|耀骑士回来/.test(e.text)))problems.push('谢拉格1097仍能看到精确维多利亚事件');
if(problems.length){console.log('✗ 谢拉格垂直切片回归');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 谢拉格垂直切片通过：可玩 / 事件 / 圣山大典入口');
