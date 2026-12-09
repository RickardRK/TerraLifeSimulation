import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：worker / tier2。1090 前走货栈线，1090 后走铁路线。 */

export const WORKER_TIER2: EventDef[] = [
{
  id:'kjerag_worker_tier2', w:7, once:true,
  after:['E:kjerag_worker_shift'],
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.careerTier>=1 && s.age>=20 && atCareerPlace(s),
  text:s => {
    if (s.year < 1090) return s.estate==='贵族' ? '家里把货栈这一摊交到你手上，让你看着雪封前最后一批货卸完。班上的长工多是牧民出身，连货单上的记号都还认不全。夜班时，栈桥的木梁断了，一车货和一个人一起翻下去。管事把事故单推到你面前，让你在「带工」那一栏签字——从前这一栏是你家里人的名字。他说照「个人没站稳」写，家属那边由他去谈。' : ('图里卡姆的货栈要赶在雪封前把最后一批货卸完。你手下的牧民出身的新工人，连货单上的记号都还认不全。夜班时，栈桥的木梁断了，一车货和一个人一起翻下去。管事把事故单推到你面前，第一次让你在「带工」那一栏签字。他说照「个人没站稳」写，家属那边由他去谈。');
    return s.estate==='贵族' ? '家里把你放到谷地的工段上，让你以家里的名义看着进度；监工在催，你手下的新工人连扳道岔的口令都还听不懂。夜班时，冻土把新铺的钢轨拱错了位，一节车皮脱轨，一个临时工被压在了下面。工头把事故单推到你面前，让你在「工段负责人」那一栏签字——家里派来的人，名字都签在这一栏。他说照「个人操作失误」写，家属那边由他去谈。' : ('图里卡姆的铁路修到了谷地。监工在催进度，而你手下的牧民出身的新工人，连扳道岔的口令都还听不懂。夜班时，冻土把新铺的钢轨拱错了位，一节车皮脱轨，一个临时工被压在了下面。工头把事故单推到你面前，第一次让你在「工段负责人」那一栏签字。他说照「个人操作失误」写，家属那边由他去谈。');
  },
  choices:s => s.year < 1090 ? [
    { t:'按实情上报', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_reported'); s.add({will:3,know:2,fame:2,wealth:-1}); if (s.chance(0.35)) { s.add({fame:-2}); return '你签了字，照实写了事故经过。报告递到族里，管事被调走了，新来的那个更听上面的话；伤者家属拿到了抚恤，可从那天起，货栈里没人再肯跟你搭班。'; } return '你签了字，照实写了。报告压在族里半个月，最后还是有人签了字。那个临时工没有再回来上工。'; } },
    { t:'照管事的意思写', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_coverup'); s.add({know:2,wealth:2,will:-2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你签了字。家属没有哭闹，只去蔓珠院请了一位修士，在货栈外念了一整夜祷文。第二天，族里来了人；管事在屋子里砸了杯子，让你去把人赶走，也让你把名字签在第二张单子上。'; } return '你签了字。家属没有哭闹，只去蔓珠院请了一位修士，在货栈外念了一整夜祷文。管事在屋子里砸了杯子，让你去把人赶走。'; } },
    { t:'先私下赔伤者家属，事故单先压着', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_paid_family'); s.add({wealth:-2,fame:1,will:2}); if (s.chance(0.2)) { s.add({know:1}); return '你先把钱送过去，事故单压在自己抽屉里。家属没收钱，只是问你：如果族里以后还要把货栈修到圣山脚下，耶拉冈德还会保佑我们吗？你没答上来。'; } return '你先把钱送过去，事故单压在自己抽屉里。家属收下了，把家里晾的肉干塞给你。临出门，家属问：货栈修到圣山脚下以后，耶拉冈德还会保佑我们吗？你答不上来。'; } }
  ] : [
    { t:'按实情上报', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_reported'); s.add({will:3,know:2,fame:2,wealth:-1}); if (s.chance(0.35)) { s.add({fame:-2}); return '你签了字，照实写了事故经过。报告递上去的第三天，工头被调走了，新来的那个更听上面的话；伤者家属拿到了抚恤，可从那天起，段里没人再肯跟你搭班。'; } return '你签了字，照实写了。报告压了半个月，最后还是有人签了字。那个临时工没有再回来上工。'; } },
    { t:'照工头的意思写', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_coverup'); s.add({know:2,wealth:2,will:-2}); if (s.chance(0.3)) { s.add({fame:-3}); return '你签了字。家属没有哭闹，只去蔓珠院请了一位修士，在工段外念了一整夜祷文。第二天，调查组进了段里；监工在办公室里砸了杯子，让你去把人赶走，也让你把名字签在第二张单子上。'; } return '你签了字。家属没有哭闹，只去蔓珠院请了一位修士，在工段外念了一整夜祷文。监工在办公室里砸了杯子，让你去把人赶走。'; } },
    { t:'先私下赔伤者家属，事故单先压着', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_worker_paid_family'); s.add({wealth:-2,fame:1,will:2}); if (s.chance(0.2)) { s.add({know:1}); return '你先把钱送过去，事故单压在自己抽屉里。家属没收钱，只是问你：如果喀兰贸易的铁路修到了圣山脚下，耶拉冈德还会保佑我们吗？你没答上来。'; } return '你先把钱送过去，事故单压在自己抽屉里。家属收下了，把家里晾的肉干塞给你。临出门，家属问：铁路修到圣山脚下以后，耶拉冈德还会保佑我们吗？你答不上来。'; } }
  ]
},
{
  id:'kjerag_worker_aftermath', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.career==='工人' && s.careerTier>=1 && s.age>=22 && atCareerPlace(s) && (s.has('kj_worker_reported') || s.has('kj_worker_coverup') || s.has('kj_worker_paid_family')),
  text:s => {
    if (s.year < 1090) return s.estate==='贵族' ? (s.has('kj_worker_coverup') ? '事故过去了半年，族里的管事突然来查货栈的旧单子。管事把当年的单子锁进柜子，让你去应付问话——家里没有出面，只让人带话：这一页，你自己去说。你签过的名字就在第一页。' : s.has('kj_worker_reported') ? '你照实上报的那份事故单被族里的人翻了出来。伤者家属拿着抚恤单来找你，身后跟着一个替商队抄货单的人，手里也拿着本子。家里已经知道了，没有人来问你。' : '你私下赔过钱的那家又来了。但这次不是要钱，是问你愿不愿意在一份联名信上签字——信上已经有几个名字，不是族里的人。') : ((s.has('kj_worker_coverup')
      ? '事故过去了半年，族里的管事突然来查货栈的旧单子。管事把当年的单子锁进柜子，让你去应付问话。你签过的名字就在第一页。'
      : s.has('kj_worker_reported')
        ? '你照实上报的那份事故单被族里的人翻了出来。伤者家属拿着抚恤单来找你，身后跟着一个替商队抄货单的人，手里也拿着本子。'
        : '你私下赔过钱的那家又来了。但这次不是要钱，是问你愿不愿意在一份联名信上签字。'));
    return s.estate==='贵族' ? (s.has('kj_worker_coverup') ? '事故过去了半年，调查组突然进了段里。工头把当年的单子锁进柜子，让你去应付问话——家里没有出面，只让人带话：这一页，你自己去说。你签过的名字就在第一页。' : s.has('kj_worker_reported') ? '你照实上报的那份事故报告被人翻了出来。伤者家属拿着抚恤单来找你，身后跟着一个替商队抄货单的人，手里也拿着本子。家里已经知道了，没有人来问你。' : '你私下赔过钱的那家又来了。但这次不是要钱，是问你愿不愿意在一份联名信上签字——信上已经有几个名字，不是族里的人。') : ((s.has('kj_worker_coverup')
      ? '事故过去了半年，调查组突然进了段里。工头把当年的单子锁进柜子，让你去应付问话。你签过的名字就在第一页。'
      : s.has('kj_worker_reported')
        ? '你照实上报的那份事故报告被人翻了出来。伤者家属拿着抚恤单来找你，身后跟着一个替商队抄货单的人，手里也拿着本子。'
        : '你私下赔过钱的那家又来了。但这次不是要钱，是问你愿不愿意在一份联名信上签字。'));
  },
  choices:s => s.year < 1090 ? [
    { t:'把原始记录交出去', r:s => { s.add({will:4,know:2,fame:2,wealth:-2}); if (s.has('kj_worker_coverup') && s.chance(0.4)) { s.add({fame:-3}); return s.estate==='贵族' ? '你把原始记录交了出去。管事当天就被带走了，家里也把你从货栈的管事位子上叫了回来。' : '你把原始记录交了出去。管事当天就被带走了，你也从带工的位置上被撤了下来。'; } return '你把原始记录交了出去。货栈里的名字换了一轮，但事故单第一次被完整地念了出来。'; } },
    { t:'把责任推回给管事', r:s => { s.add({know:3,wealth:1,will:-2}); if (s.chance(0.3)) { s.add({fame:-2}); return '你把能推的都推了。管事被调走，你留在货栈，但没人再让你签第二张单子。'; } return '你把责任推回给管事。族里来人走的时候，只带走了他一个人。'; } },
    { t:'离开货栈，换个地方', r:s => { s.flag('transferred'); s.add({will:3,fars:2,wealth:-1}); const to='科林斯镇'; s.district='布朗陶领地'; s.place=to; s.settlement='town'; return (s.estate==='贵族' ? '你辞了家里交待的货栈差事，去了' : '你辞了带工，去了')+to+'。货栈还在往山下运货，但从那以后，你只肯做不签字的活。'; } }
  ] : [
    { t:'把原始记录交出去', r:s => { s.add({will:4,know:2,fame:2,wealth:-2}); if (s.has('kj_worker_coverup') && s.chance(0.4)) { s.add({fame:-3}); return s.estate==='贵族' ? '你把原始记录交了出去。工头当天就被带走了，家里也把你从段上叫了回来。' : '你把原始记录交了出去。工头当天就被带走了，你也从工段长的位置上被撤了下来。'; } return '你把原始记录交了出去。段里的名字换了一轮，但事故单第一次被完整地念了出来。'; } },
    { t:'把责任推回给工头', r:s => { s.add({know:3,wealth:1,will:-2}); if (s.chance(0.3)) { s.add({fame:-2}); return '你把能推的都推了。工头被调走，你留在段里，但没人再让你签第二张单子。'; } return '你把责任推回给工头。调查组走的时候，只带走了他一个人。'; } },
    { t:'离开铁路，换个地方', r:s => { s.flag('transferred'); s.add({will:3,fars:2,wealth:-1}); const to='科林斯镇'; s.district='布朗陶领地'; s.place=to; s.settlement='town'; return (s.estate==='贵族' ? '你辞了家里交待的工段差事，去了' : '你辞了工段长，去了')+to+'。铁路还在往前修，但从那以后，你只肯做不签字的活。'; } }
  ]
}
];