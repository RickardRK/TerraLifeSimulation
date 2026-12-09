/* 叙事-状态契约审计：选择正文承诺“上车/参军/进城/出国/退役”，效果就必须改状态。
   这不是全文语义理解，只覆盖最容易出现“只是进了文本、没进状态”的几类承诺。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife } from '../dist/engine/index.js';
const RULES = [
  { id:'enlist', word:/上了车|编进|参军|入伍|应征|征兵|入伍|入伍|入伍/, need:/setCareer|startCampaign|campaign|army\s*=|place\s*=|flag\(['"](served|deserter)/ },
  { id:'chernobog-move', word:/去切尔诺伯格|去切城|回切城/, need:/place\s*=|migrateTo\(|startCampaign|campaign/ },
  { id:'enlist-move', word:/上了车|去前线|上前线/, need:/place\s*=|startCampaign|campaign/ },
  { id:'battle-entry', word:/去当兵|参军|入伍|应征/, need:/startCampaign|place\s*=|fought_/ },
  { id:'recruit-career', word:/报名|入伍|参军|应征|去当兵/, need:/setCareer\(['"]军人|army\s*=|startCampaign/ },
  { id:'border', word:/出国|过境|离开.{0,5}国家/, need:/country\s*=|exile\(|migrateTo\(/ },
  { id:'career-end', word:/退役|退伍|辞职|退队/, need:/leaveCareer|retire|setCareer/ }
];
function choicesOf(e,s){try{const c=typeof e.choices==='function'?e.choices(s):e.choices;return Array.isArray(c)?c:[];}catch{return[];}}
const out=[];
for(const e of EVENTS){for(const country of ['乌萨斯','维多利亚']){const s=createLife({country,seed:'contract-'+e.id,birthYear:1080});s.year=1100;s.month=6;s.age=20;s.place=country==='乌萨斯'?'圣骏堡':'伦蒂尼姆';s.career='';s.district=s.place;
  for(const c of choicesOf(e,s)){const choice=String(c.t||'');const src=String(c.r||'');for(const rule of RULES){const word = rule.id==='enlist'
      ? (/报名|参军|入伍|应征|上了车|编进/.test(choice) && /上了车|编进|参军|入伍|应征|前线|部队|军营|军装/.test(src))
      : rule.word.test(choice);
    const contextOk = rule.id==='battle-entry'
      ? /前线|城墙|战场|战役|参战|仗/.test(src)
      : rule.id==='recruit-career'
        ? /军人|新军|本地一个连|守城|前线|城墙|新兵|部队|入伍|应征|征兵/.test(src)
        : true;
    if(word&&contextOk&&!rule.need.test(src)){out.push({id:e.id,choice:c.t,rule:rule.id,eventText:(()=>{try{return String(typeof e.text==='function'?e.text(s):e.text)}catch{return ''}})().slice(0,40)});break;}}}
}}
const uniq=[...new Map(out.map(x=>[x.id+'|'+x.choice,x])).values()];
if(uniq.length){console.log('✗ 叙事-状态契约风险 '+uniq.length+' 条：');for(const x of uniq.slice(0,20))console.log('  · '+x.id+' / '+x.choice+' / '+x.rule+' / '+x.eventText);process.exit(1);}
console.log('✓ 叙事-状态契约审计通过：上车/参军/进城/出国/退役类选择都落了状态');
