/* 议员入口：维多利亚的议员必须真的有入职事件。 */
import { EVENTS } from '../dist/data/events/index.js';
import { createLife, resolveChoices, choose } from '../dist/engine/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
import { campaignPerspective } from '../dist/data/career/perspective.js';
const problems=[];
const e=EVENTS.find(x=>x.id==='vic_mp_entry');
if(!e)problems.push('缺少 vic_mp_entry');
else{
 const s=createLife({country:'维多利亚',seed:'mp-entry',birthYear:1068});s.year=1098;s.month=1;s.age=30;s.place='伦蒂尼姆';s.career='';s.setCareer('学者',0);s.stats.fame=25;
 if(!e.cond(s))problems.push('vic_mp_entry cond 不成立');
 else{const list=resolveChoices(e,s);const i=list.findIndex(c=>c.t.includes('接受提名'));if(i<0)problems.push('缺少接受提名选项');else{s.pending=e;choose(s,i,list);if(s.career!=='议员')problems.push('接受提名后不是议员：'+s.career);}}
}
/* 议员在首都外也必须能回西涅塞德大堂开会，并使用 council 视角。 */
{
 const e2=EVENTS.find(x=>x.id==='vic_parliament_vote');
 const s=createLife({country:'维多利亚',seed:'mp-vote-away',birthYear:1068});
 s.year=1098;s.month=12;s.age=30;s.place='温德米尔';s.career='议员';s.careerTier=2;
 if(!e2)problems.push('缺少 vic_parliament_vote');
 else if(!e2.cond(s))problems.push('议员在温德米尔 1098.12 无法触发议会投票');
 else{const list=resolveChoices(e2,s);const i=list.findIndex(c=>c.t.includes('回伦蒂尼姆'));if(i<0)problems.push('议员在首都外缺少回伦蒂尼姆选项');else{s.pending=e2;choose(s,i,list);if(!s.campaign||s.campaign.id!=='parliament_vote')problems.push('议员没有进入 parliament_vote');else if(campaignPerspective(CAMPAIGNS.parliament_vote,s.career,s)!=='council')problems.push('议员没有 council 战役视角');}}
}
if(problems.length){console.log('✗ 维多利亚议员入口');for(const p of problems)console.log(' · '+p);process.exit(1);}
console.log('✓ 维多利亚议员入口通过：学者 → 议员 / 首都外回大堂');
