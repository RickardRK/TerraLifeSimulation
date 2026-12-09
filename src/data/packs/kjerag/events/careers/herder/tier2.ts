import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：herder / tier2 */

export const HERDER_TIER2: EventDef[] = [
{
  id:'kjerag_herder_tier2', w:7, once:true,
  after:['E:kjerag_herder_snowline'],
  cond:s => s.country==='谢拉格' && s.career==='牧民' && s.careerTier>=1 && s.age>=20 && s.year<=1103 && atCareerPlace(s),
  text:s => s.estate==='贵族' ? '家里把草场的事交到你手上，让你替家里看着这一摊。第一件事不是分草场，是把三族的旧界册收齐：佩尔罗契的农户、布朗陶林地的牧户、山下的牧人，各抱一本，没有一本写得一样。雪线今年又挪了一点，三本册子却都对不上今年的雪。老牧人把旧界木牌放在你脚边，说雪线本来每年都动，今年也得有人重新钉一遍。钉错一家的界，家里在草场上的名分和这份差事都保不住。' : '你第一次被推去管草场，第一件事不是分草场，是把三族的旧界册收齐：佩尔罗契的农户、布朗陶林地的牧户、山下的牧人，各抱一本，没有一本写得一样。雪线今年又挪了一点，三本册子却都对不上今年的雪。老牧人把旧界木牌放在你脚边，说雪线本来每年都动，今年也得有人重新钉一遍。钉错一家的界，你刚拿到的差事也保不住。',
  choices:[
    { t:'按旧界重新钉，谁也不多占', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_grass_old_boundary'); s.add({will:3,know:2,fame:1}); if (s.chance(0.25)) { s.add({fame:-2}); return '你按旧界钉了木牌。第二天，有一家的牧群还是越过了线；你去说理，对方只回了句：雪线也越过了。'; } return '你按旧界钉了木牌。三家人都不满意，但没人再当面吵。'; } },
    { t:'让出自家的一片草场给最穷的那户', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_grass_gave_land'); s.add({will:2,fame:3,wealth:-2}); return '你把自家最好的一片坡让了出去。家里有人骂你败家，那户人却在雪来之前把牧群赶了过去。'; } },
    { t:'去图里卡姆找三族的人评理', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_grass_city_arbitration'); s.flag('transferred'); const to='图里卡姆'; s.district='图里卡姆'; s.place=to; s.settlement='town'; s.add({know:3,fars:2,wealth:-1}); return '你去了图里卡姆。三族的管事听完，先问你带了多少礼，再问你代表哪一家。你这才明白，草场的事在城里不叫草场。'; } },
    { t:'从雪色判断哪片坡会塌', req:s => s.stats.fars>=30, reqText:'远见不足（需 30）', r:s => { s.setCareerTier(Math.max(s.careerTier,2)); s.flag('kj_grass_foresaw'); s.add({fars:3,know:2,will:1}); return '你看见背阴坡的雪泛着灰蓝，踩上去有空洞声。你把三家的新界都往坡下挪了半步，第二天那里果然塌了一片。'; } }
  ]
},

{
  id:'kjerag_herder_aftermath', w:6, once:true, settlement:['wild','town'],
  cond:s => s.country==='谢拉格' && s.career==='牧民' && s.careerTier>=1 && s.age>=22 && s.year<=1103 && atCareerPlace(s) && (s.has('kj_grass_old_boundary') || s.has('kj_grass_gave_land') || s.has('kj_grass_city_arbitration') || s.has('kj_grass_foresaw')),
  text:s => s.estate==='贵族' ? (s.has('kj_grass_foresaw') ? '你按雪色改过的界，开春时救了三家最靠坡口的牧群。族里重新量了地，没有把界牌拔回去；但另一家坚持要你赔他们去年少走的那段路，话递到家里，家里没有替你应。' : s.has('kj_grass_gave_land') ? '雪来得比往年早。你让出去的那片坡救下了最穷那户的牧群，也让你家的牧群少了一处背风地。族里的老人把空圈指给你看，没有骂，也没有说话。' : s.has('kj_grass_city_arbitration') ? '图里卡姆的评理结果下来了：草场按新界重分，三族各让一步。你带着文书回牧地，老牧人看完只说了一句：城里人连雪线都替我们画好了。' : '你按旧界钉的木牌被雪埋了半截。开春时，有一家的牧群越过了旧界，另一家带着人堵在坡口。有人把这件事捅到了族里，说你连一块界牌都守不住——家里没有表态。') : (s.has('kj_grass_foresaw')
    ? '你按雪色改过的界，开春时救了三家最靠坡口的牧群。族里重新量了地，没有把界牌拔回去；但另一家坚持要你赔他们去年少走的那段路。'
    : s.has('kj_grass_gave_land')
    ? '雪来得比往年早。你让出去的那片坡救下了最穷那户的牧群，也让你自家的牧群少了一处背风地。家里的人把空圈指给你看，没有骂，也没有说话。'
    : s.has('kj_grass_city_arbitration')
      ? '图里卡姆的评理结果下来了：草场按新界重分，三族各让一步。你带着文书回村，村里的人看完只说了一句：城里人连雪线都替我们画好了。'
      : '你按旧界钉的木牌被雪埋了半截。开春时，有一家的牧群越过了旧界，另一家带着人堵在坡口。有人把这件事捅到了族里，说你连一块界牌都守不住。'),
  choices:[
    { t:'按文书/旧界顶住，不让', r:s => { s.add({will:4,know:2,fame:2}); if (s.chance(0.3)) { s.leaveToRefugee(); return '你顶住了。族里撤了你的牧长名分，牧群也归了别人。你站在坡口，看着它们被赶走。'; } return '你顶住了。族里没有撤你的名分，但此后每一块界牌，都得你亲自去钉。'; } },
    { t:'按新界重分，自己退一步', r:s => { if (s.has('kj_grass_foresaw')) { s.add({will:2,know:3,fame:1}); return '你按雪色改过的界重分草场，自家退了一步。族里重新量了地，界牌保住了；那年开春，坡口没有塌。'; } s.add({will:2,know:3,fame:1,wealth:-1}); return '你按新界重分草场，自家退了一步。三家人没有全满意，但那年开春，坡口的界牌没有再被人拔掉。'; } },
    { t:'带自家牧群迁到别处', r:s => { s.flag('transferred'); s.add({fars:3,will:2,wealth:-1}); const to='银心湖'; s.district='希瓦艾什领地'; s.place=to; s.settlement='wild'; return '你带着自家的牧群迁去了'+to+'。新草场不大，但界牌是你自己钉的。'; } }
  ]
}
];
