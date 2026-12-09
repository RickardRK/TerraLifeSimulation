import type { EventDef } from "../../../../../../types";
import { atCareerPlace } from "../../../../../core/cond";

/* 谢拉格职业：herder / tier3。1090 前只有三族草场，1090 后才有铁路与喀兰贸易。 */

export const HERDER_TIER3: EventDef[] = [
{
  id:'kjerag_herder_tier3', w:5, once:true,
  cond:s => s.country==='谢拉格' && s.career==='牧民' && s.careerTier>=2 && (s.has('kj_grass_old_boundary') || s.has('kj_grass_gave_land') || s.has('kj_grass_city_arbitration') || s.has('kj_grass_foresaw')) && s.age>=26 && s.year<=1103 && atCareerPlace(s),
  after:['E:kjerag_herder_tier2','E:kjerag_herder_aftermath'],
  text:s => {
    if (s.year < 1090) return s.estate==='贵族' ? '家里把牧场这一摊交到你手上，让你替家里看着。三族的牧户和农户都来借草场过冬：佩尔罗契的农户、布朗陶林地的牧户、图里卡姆的货栈，各抱一本旧界册，条件是把界牌往你这边挪一截。收牧绒的商队把价压在雪封前，说今年都这个价。老牧人把界图放在桌上，没有替你说话；今年的雪已经压到坡口了。' : ('你被推成牧场主。三族的牧户和农户都来借草场过冬：佩尔罗契的农户、布朗陶林地的牧户、图里卡姆的货栈，各抱一本旧界册，条件是把界牌往你这边挪一截。收牧绒的商队把价压在雪封前，说今年都这个价。老牧人把界图放在桌上，没有替你说话；今年的雪已经压到坡口了。');
    const note = s.year >= 1098
      ? '布朗陶的牧户递来一封短笺，落款却是休露丝·布朗陶；字迹潦草，像是替谁传话，又像是自己拿的主意。短笺只问草场，没有提借。'
      : '';
    return s.estate==='贵族' ? '家里把牧场这一摊交到你手上，让你替家里看着。铁路的测线从谷地那头过来，听说要穿过冬牧场；收牧绒的人把价压在城里定的数上。佩尔罗契的农户、布朗陶的牧户和图里卡姆的商人要借你的草场过冬，条件是把界牌往你这边挪一截。' + note + '老牧人把界图放在桌上，没有替你说话；今年的雪已经压到坡口了。' : ('你被推成牧场主。铁路的测线从谷地那头过来，听说要穿过冬牧场；收牧绒的人把价压在城里定的数上。佩尔罗契的农户、布朗陶的牧户和图里卡姆的商人要借你的草场过冬，条件是把界牌往你这边挪一截。' + note + '老牧人把界图放在桌上，没有替你说话；今年的雪已经压到坡口了。');
  },
  choices:[
    { t:'借草场，不挪界牌', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fame:3,will:2,wealth:-2}); return '你把草场借了出去，界牌一块没动。三族的人没有全满意，但那年冬天，坡口没有为草场打过一架。'; } },
    { t:'不借，守住自家的界', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({will:3,know:2,fame:-1}); if (s.chance(0.3)) { s.setCareerTier(1); return '你守住了界，也守丢了牧场主的木牌。族里把草场收回去重分，你只剩自家的一小片坡。'; } return '你守住了界。开春时，界牌还在，三族的人绕着你家的草场走。'; } },
    { t:'请蔓珠院来协调作证', r:s => { s.setCareerTier(Math.max(s.careerTier,3)); s.add({fars:3,know:2,fame:1}); return '你请了蔓珠院的人来协调。结果两边都不满意，但界牌终于有人作证。'; } }
  ]
}

  ,{
    id:'kjerag_herder_late', w:8, once:true, pri:2,
    cond: s => s.country==='谢拉格' && s.career==='牧民' && s.year>=1102 && s.year<=1103 && s.age>=28 && atCareerPlace(s),
    text: s => s.estate==='贵族'
      ? '雪崩之后，家里把最后几片草场重新划了一遍。佃牧的人少了，山路上多了别家的界石；家里让你去认一遍，认完回来在册子上签字。'
      : '雪崩之后，山里的草场换了一片样子。你赶着剩下的牧兽往低处走，路边多出几块不认识的界石，旧路被埋在下面。',
    choices: [
      { t:'按旧界认路，把牧群带回去', r: s => { s.add({will:3,know:1,fame:1}); return '你按旧界走，绕了很远。牧群没少，但你知道明年不能这么走了。'; } },
      { t:'去问新界是谁立的', r: s => { s.add({know:2,fars:2,fame:-1}); return '你去问了。立界的人说，雪崩之后地就换了主人；没有人提耶拉冈德。'; } },
      { t:'带人往更低的山谷找新草场', r: s => { s.migrateTo('谢拉格','谷地','wild','雪崩后迁牧'); s.add({fars:3,will:2,vit:-1}); return '你带着牧群往谷地走。新草场不大，但够过冬。'; } }
    ]
  }
];
