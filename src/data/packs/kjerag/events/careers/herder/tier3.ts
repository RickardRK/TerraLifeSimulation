import type { EventDef } from "../../../../../../types";
import { atPlace, inYears } from "../../../../../cond";

/* 谢拉格职业：herder / tier3 */

export const HERDER_TIER3: EventDef[] = [
{
  id:'kjerag_herder_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='牧民' && s.careerTier>=2 && s.age>=26 && inYears(1092,1103)(s) && atPlace(['佩尔罗契平原','佩尔罗契湖区','佩尔罗契山麓','布朗陶林地','布朗陶湖畔','谷地','银心湖','弗根山','图里卡姆'])(s),
  after:['E:kjerag_herder_tier2'],
  text:s => {
    const note = s.year >= 1098
      ? '布朗陶的牧户递来一封短笺，落款却是休露丝·布朗陶；字迹潦草，像是替谁传话，又像是自己拿的主意。短笺只问草场，没有提借。'
      : '';
    return '你被推成牧场主。佩尔罗契的农户、布朗陶的牧户和图里卡姆的商人要借你的草场过冬，条件是把界牌往你这边挪一截。' + note + '老牧人把界图放在桌上，没有替你说话；今年的雪已经压到坡口了。';
  },
  choices:[
    { t:'借草场，不挪界牌', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:3,will:2,wealth:-2}); return '你把草场借了出去，界牌一块没动。三族的人没有全满意，但那年冬天，坡口没有为草场打过一架。'; } },
    { t:'不借，守住自家的界', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:3,know:2,fame:-1}); if (s.chance(0.3)) { s.setCareerTier(1); return '你守住了界，也守丢了牧场主的木牌。族里把草场收回去重分，你只剩自家的一小片坡。'; } return '你守住了界。开春时，界牌还在，三族的人绕着你家的草场走。'; } },
    { t:'请蔓珠院来协调作证', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,know:2,fame:1}); return '你请了蔓珠院的人来协调。结果两边都不满意，但界牌终于有人作证。'; } }
  ]
}
];
