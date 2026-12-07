import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：worker / tier2 */

export const WORKER_TIER2: EventDef[] = [
{
  id:'kjerag_worker_tier2', w:7, once:true,
  after:['E:kjerag_worker_shift'],
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.careerTier>=1 && s.age>=20 && inYears(1090,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区','矿区','谷地','银心湖','三号站台'])(s),
  text:s => '你第一次带班，第一件事就是夜班事故：新铺的轨道在冻土上错了位，一个临时工被压在车皮底下。工头把事故单推到你面前，第一次让你在「工段负责人」那一栏签字。他说照「个人操作失误」写，家属那边由他去谈。',
  choices:[
    { t:'按实情上报', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_reported'); s.add({will:3,know:2,fame:2,wealth:-1}); if (s.chance(0.35)) { s.add({fame:-2}); return '你签了字，照实写了事故经过。报告递上去的第三天，段里换了一个更听话的工段长，但伤者家属拿到了抚恤。'; } return '你签了字，照实写了。报告压了半个月，最后还是有人签了字。那个临时工没有再回来上工。'; } },
    { t:'照工头的意思写', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_coverup'); s.add({know:2,wealth:2,will:-2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你签了字。事故单上只有一行字，家属在门口坐了一整天，没人敢从正门出去。'; } return '你签了字。工头拍了一下你的肩，说这条路以后还得靠你带。'; } },
    { t:'先私下赔伤者家属，事故单先压着', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_paid_family'); s.add({wealth:-2,fame:1,will:2}); if (s.chance(0.2)) { s.add({know:1}); return '你先把钱送过去，事故单压在自己抽屉里。家属没收，只问了一句：以后还会不会出这种事。'; } return '你先把钱送过去，事故单压在自己抽屉里。家属收下了，没有问名字。'; } }
  ]
},

{
  id:'kjerag_worker_aftermath', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.careerTier>=1 && s.age>=22 && inYears(1091,1103)(s) && atPlace(['图里卡姆','图里卡姆工业区','矿区','谷地','银心湖','三号站台'])(s) && (s.has('kj_worker_reported') || s.has('kj_worker_coverup') || s.has('kj_worker_paid_family')),
  text:s => s.has('kj_worker_coverup')
    ? '事故过去了半年，调查组突然进了段里。工头把当年的单子锁进柜子，让你去应付问话。你签过的名字就在第一页。'
    : s.has('kj_worker_reported')
      ? '你照实上报的那份事故报告被人翻了出来。伤者家属拿着抚恤单来找你，身后跟着一个替商队抄货单的人，手里也拿着本子。'
      : '你私下赔过钱的那家又来了。这次不是要钱，是问你愿不愿意在一份联名信上签字。',
  choices:[
    { t:'把原始记录交出去', r:s => { s.add({will:4,know:2,fame:2,wealth:-2}); if (s.has('kj_worker_coverup') && s.chance(0.4)) { s.add({fame:-3}); return '你把原始记录交了出去。工头当天就被带走了，你也从工段长的位置上被撤了下来。'; } return '你把原始记录交了出去。段里的名字换了一轮，但事故单第一次被完整地念了出来。'; } },
    { t:'把责任推回给工头', r:s => { s.add({know:3,wealth:1,will:-2}); if (s.chance(0.3)) { s.add({fame:-2}); return '你把能推的都推了。工头被调走，你留在段里，但没人再让你签第二张单子。'; } return '你把责任推回给工头。调查组走的时候，只带走了他一个人。'; } },
    { t:'离开铁路，换个地方', r:s => { s.flag('transferred'); s.add({will:3,fars:2,wealth:-1}); const to='科林斯镇'; s.district=''; s.place=to; s.settlement='town'; return '你辞了工段长，去了'+to+'。铁路还在往前修，但从那以后，你只肯做不签字的活。'; } }
  ]
}
];
