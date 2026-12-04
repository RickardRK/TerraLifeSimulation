import { createLife, resolveChoices } from '../dist/engine/index.js';
import { careerEntryOpen } from '../dist/engine/events.js';
import { EVENTS } from '../dist/data/events/index.js';
import { CAMPAIGNS } from '../dist/data/campaigns/index.js';
const p=[];
const ev=id=>EVENTS.find(e=>e.id===id);
const s=createLife({country:'谢拉格',seed:'p0-gates',birthYear:1053});
// 1) 择业入口门禁
const familyPath=ev('kjerag_family_path');
if(!familyPath) p.push('缺少 kjerag_family_path');
else{
  s.flag('retired');
  if(careerEntryOpen(s,familyPath)) p.push('退休后仍允许择业入口');
  s.flags.delete('retired');
  s.year=1070; s.lastCareerChangeYear=1070;
  if(careerEntryOpen(s,familyPath)) p.push('同年仍允许第二次择业');
  s.lastCareerChangeYear=1067;
  if(!careerEntryOpen(s,familyPath)) p.push('跨年择业入口被误封');
}
// 2) 幼年矿上零活
s.age=6; s.year=1059;
const famine=ev('famine');
if(!famine) p.push('缺少 famine');
else{
  const list=resolveChoices(famine,s).map(c=>c.t);
  if(list.includes('去矿上找零活')) p.push('6 岁仍出现矿上零活');
  if(!list.includes('去矿上捡废石')) p.push('6 岁缺少安全零活');
}
s.age=11; s.year=1064;
{const list=resolveChoices(ev('famine'),s).map(c=>c.t);if(!list.includes('去矿上找零活')) p.push('11 岁缺少矿上零活');}
// 3) 低资历矿工不能带头
s.country='乌萨斯'; s.career='矿工'; s.age=14; s.year=1067; s.careerSince=1067;
{const list=resolveChoices(ev('ursus_quota'),s).map(c=>c.t);if(list.includes('带头把人都叫住')) p.push('14 岁第一年就能带头罢工');if(!list.includes('跟着停，但没出头')) p.push('低资历缺少跟随选项');}
s.age=18; s.year=1071; s.careerSince=1067;
{const list=resolveChoices(ev('ursus_quota'),s).map(c=>c.t);if(!list.includes('带头把人都叫住')) p.push('成年资深矿工不能带头');}
// 4) miner_camp 完成互斥
const last=ev('miner_last'); const mc=CAMPAIGNS.miner_camp;
if(!last||!mc||!mc.onEnd) p.push('缺少 miner_last / miner_camp.onEnd');
else{
  s.flags.add('strike_strict'); s.career='起义矿工'; s.year=1101; s.age=34;
  if(!last.cond(s)) p.push('miner_last 前置条件测试不成立');
  s.flags.delete('miner_camp_done');
  mc.onEnd(s);
  if(!s.has('miner_camp_done')) p.push('miner_camp 收尾未设置完成 flag');
  s.has('miner_camp_done');
  if(last.cond(s)) p.push('miner_camp 完成后仍可触发 miner_last');
}
// 5) 雪山大典选项站位
const kj=CAMPAIGNS.kjerag_assembly;
if(!kj) p.push('缺少 kjerag_assembly');
else{
  const s2=createLife({country:'谢拉格',seed:'p0-kj',birthYear:1053});
  s2.career='公司职员'; s2.family=''; s2.age=44;
  const huntStage=kj.stages.find(st=>st.text.includes('圣猎')) || kj.stages[3];
  const st3=huntStage.choices.filter(c=>!c.when||c.when(s2)).map(c=>c.t);
  if(st3.includes('护在圣女周围')) p.push('普通文员仍可护在圣女周围');
  if(!st3.includes('在人群外维持秩序')) p.push('普通文员缺少人群外选项');
  s2.family='佩尔罗契';
  const st3b=huntStage.choices.filter(c=>!c.when||c.when(s2)).map(c=>c.t);
  if(!st3b.includes('护在圣女周围')) p.push('佩尔罗契角色不能护在圣女周围');
}
if(p.length){console.log('✗ P0 门禁回归');for(const x of p)console.log(' · '+x);process.exit(1);}
console.log('✓ P0 门禁回归通过：退休/同年择业/幼年矿活/罢工资历/战役互斥/大典站位');
