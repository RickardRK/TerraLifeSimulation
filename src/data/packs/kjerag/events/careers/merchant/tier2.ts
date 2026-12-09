import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：merchant / tier2。1090 前替三族商队押货，1090 后挂靠公司的货栈。 */

export const MERCHANT_TIER2: EventDef[] = [
{
  id:'kjerag_merchant_tier2', w:7, once:true,
  after:['E:kjerag_merchant_ledger'],
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.careerTier>=1 && s.age>=22 && s.year<=1103 && atCareerPlace(s),
  text:s => {
    if (s.year < 1090) return s.estate==='贵族' ? '家里把一队分包货交给你押着走山口，说是历练。商队挂在布朗陶货栈名下，你手里只有两辆车。货单上写着毛皮、盐和铁器，车夫却多装了两箱没有写进单子的东西。管事把货单递给你：到了关口，名字写你的。被查出来，货、车和家里的名分都留在关口。' : ('你第一次替三族的商队押一队分包货走山口。商队挂在布朗陶货栈名下，你自己只有两辆车。货单上写着毛皮、盐和铁器，车夫却多装了两箱没有写进单子的东西。管事把货单递给你：到了关口，名字写你的。被查出来，货、车和你在商队里的位置都留在关口。');
    return s.estate==='贵族' ? '家里把一队分包货交给你押着走山口，说是历练。商队挂在公司的货栈名下，你手里只有两辆车。货单上写着毛皮、盐和铁器，车夫却多装了两箱没有报关的东西。管事把货单递给你：到了关口，名字写你的。被查出来，货、车和家里的名分都留在关口。' : ('你第一次替公司押一队分包货走山口。商队挂在公司的货栈名下，你自己只有两辆车。货单上写着毛皮、盐和铁器，车夫却多装了两箱没有报关的东西。管事把货单递给你：到了关口，名字写你的。被查出来，货、车和你在商队里的位置都留在关口。');
  },
  choices:[
    { t:'按货单报，多出的货不认', req:s => s.stats.know>=35, reqText:'你看不懂这页货单的关窍。', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_merchant_clean'); s.add({will:3,know:2,fame:1,wealth:-1}); if (s.chance(0.25)) { s.add({wealth:-2}); return '你按货单报了。多出的两箱被扣在关口，货主没有出面，车夫看你的眼神从此不一样。'; } return '你按货单报了。守关的人看了很久，最后放行；那两箱货留在了关口。'; } },
    { t:'替货主瞒过去', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_merchant_smuggle'); s.add({wealth:3,fars:2,will:-1}); if (s.chance(0.3)) { s.add({fame:-2,wealth:-3}); return '你把货单改了一个字，车队过了关口。第二个月，货主又来找你，这次带了两箱更多的东西。'; } return '你把货单改了一个字，车队过了关口。货主在城里请你喝了一杯，什么也没问。'; } },
    { t:'把多出的货卸在路边', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_merchant_dumped'); s.add({fars:2,will:2,wealth:-1}); return '你让车夫把多出的两箱卸在路边，没写进任何单子。车队轻了，山口也过了；那两箱后来去了哪里，没人知道。'; } },
    { t:'先看车辙和封条，判断那两箱是什么', req:s => s.stats.fars>=35, reqText:'远见不足（需 35）', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_merchant_foresaw'); s.add({fars:3,know:2,wealth:1}); return '你蹲下看了看车辙和封条：两箱货的重量不对，封条也不是货栈的。你没有声张，只把货单带回了关口。'; } }
  ]
},

{
  id:'kjerag_merchant_aftermath', w:6, once:true,
  cond:s => s.country==='谢拉格' && s.career==='商人' && s.careerTier>=1 && s.age>=24 && s.year<=1103 && atCareerPlace(s) && (s.has('kj_merchant_clean') || s.has('kj_merchant_smuggle') || s.has('kj_merchant_dumped') || s.has('kj_merchant_foresaw')),
  text:s => {
    if (s.year < 1090) return s.estate==='贵族' ? (s.has('kj_merchant_foresaw') ? '关口查旧账时，你把那两箱货的编号和抄件一起交了出去。货主没敢再提货，商队也没有赔；族中的账房第一次记住了你的名字，家里却没有让你声张。' : s.has('kj_merchant_smuggle') ? '关口查了一批旧货单。货主把名字推给了你，说那两箱货是你自己接的。管事把商队的账本放在桌上，让你先看最后一页；家里已经听说了，只送来一句话：别把家里的名字写进去。' : s.has('kj_merchant_clean') ? '你按货单报的那批货出了事：货主说少了两箱，要商队赔。管事让你去一趟布朗陶货栈，把账和货单都对一遍；家里没有替你出面。' : '你卸在路边的那两箱货被另一队人捡走了。货主找上门来，手里拿着你当时没签字的那页货单；家里让人来问过一次，就没有再来。') : ((s.has('kj_merchant_foresaw')
      ? '关口查旧账时，你把那两箱货的编号和抄件一起交了出去。货主没敢再提货，商队也没有赔；族中的账房第一次记住了你的名字。'
      : s.has('kj_merchant_smuggle')
        ? '关口查了一批旧货单。货主把名字推给了你，说那两箱货是你自己接的。管事把商队的账本放在桌上，让你先看最后一页。'
        : s.has('kj_merchant_clean')
          ? '你按货单报的那批货出了事：货主说少了两箱，要商队赔。管事让你去一趟布朗陶货栈，把账和货单都对一遍。'
          : '你卸在路边的那两箱货被另一队人捡走了。货主找上门来，手里拿着你当时没签字的那页货单。'));
    return s.estate==='贵族' ? (s.has('kj_merchant_foresaw') ? '关口查旧账时，你把那两箱货的编号和抄件一起交了出去。货主没敢再提货，商队也没有赔；账目课的人第一次记住了你的名字，家里却没有让你声张。' : s.has('kj_merchant_smuggle') ? '关口查了一批旧货单。货主把名字推给了你，说那两箱货是你自己接的。管事把商队的账本放在桌上，让你先看最后一页；家里已经听说了，只送来一句话：别把家里的名字写进去。' : s.has('kj_merchant_clean') ? '你按货单报的那批货出了事：货主说少了两箱，要商队赔。管事让你去一趟布朗陶货栈，把账和货单都对一遍；家里没有替你出面。' : '你卸在路边的那两箱货被另一队人捡走了。货主找上门来，手里拿着你当时没签字的那页货单；家里让人来问过一次，就没有再来。') : ((s.has('kj_merchant_foresaw')
      ? '关口查旧账时，你把那两箱货的编号和抄件一起交了出去。货主没敢再提货，商队也没有赔；账目课的人第一次记住了你的名字。'
      : s.has('kj_merchant_smuggle')
        ? '关口查了一批旧货单。货主把名字推给了你，说那两箱货是你自己接的。管事把商队的账本放在桌上，让你先看最后一页。'
        : s.has('kj_merchant_clean')
          ? '你按货单报的那批货出了事：货主说少了两箱，要商队赔。管事让你去一趟布朗陶货栈，把账和货单都对一遍。'
          : '你卸在路边的那两箱货被另一队人捡走了。货主找上门来，手里拿着你当时没签字的那页货单。'));
  },
  choices:[
    { t:'把货单和实情交出去', r:s => { if (s.has('kj_merchant_foresaw')) { s.add({will:3,know:3,fame:2}); return '你把抄件和编号交了出去。货主没敢再提货，商队这次没有赔钱；账目上补了一条正式记录。'; } s.add({will:3,know:3,fame:2,wealth:-2}); if (s.has('kj_merchant_smuggle') && s.chance(0.4)) { s.leaveToRefugee(); return '你把货单交了出去。货主被查，商队也没留下你；你从货栈侧门走出去，没人送。'; } return '你把货单交了出去。商队赔了钱，但你还在队里，只是不再让你押货。'; } },
    { t:'把账做平，保住商队', r:s => { s.add({know:2,wealth:2,will:-2}); if (s.chance(0.3)) { s.leaveToRefugee(); return '你把账做平了。管事保住了商队，也把你的名字从下一趟的名单上划掉了。'; } return '你把账做平了。管事合上账本，说以后这种事别再让他看见。'; } },
    { t:'离开商队，自己跑单帮（仍是商人）', r:s => { s.flag('kj_merchant_solo'); s.add({fars:3,will:2,wealth:-1}); return '你离开商队，自己接了一趟小货。路还是那条路，只是再没有人替你押后；几辆车、几趟货，慢慢又攒了起来。'; } }
  ]
}
];
